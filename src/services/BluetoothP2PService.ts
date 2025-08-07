import { BleManager, Device, State, Characteristic } from 'react-native-ble-plx';
import { Buffer } from 'buffer';
import { ethers } from 'ethers';
import { EventEmitter } from 'events';

// Bluetooth Service UUIDs (as defined in our protocol)
export const BEAVER_WALLET_SERVICE_UUID = "12345678-1234-1234-1234-123456789abc";
export const TRANSACTION_CHARACTERISTIC_UUID = "87654321-4321-4321-4321-cba987654321";
export const DISCOVERY_CHARACTERISTIC_UUID = "11111111-2222-3333-4444-555555555555";
export const SECURITY_CHARACTERISTIC_UUID = "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee";

// Message Types
export enum MessageType {
  DISCOVERY_REQUEST = 0x01,
  DISCOVERY_RESPONSE = 0x02,
  CONNECTION_REQUEST = 0x03,
  CONNECTION_RESPONSE = 0x04,
  TRANSACTION_REQUEST = 0x05,
  TRANSACTION_RESPONSE = 0x06,
  SECURITY_CHALLENGE = 0x07,
  SECURITY_RESPONSE = 0x08,
  ERROR = 0xFF
}

// Message Structure
export interface BluetoothMessage {
  header: MessageHeader;
  payload: Uint8Array;
  signature: Uint8Array;
  checksum: Uint8Array;
}

export interface MessageHeader {
  messageType: MessageType;
  messageId: string;
  timestamp: number;
  deviceId: string;
  version: string;
}

export interface TransactionRequest {
  fromAddress: string;
  toAddress: string;
  amount: string;
  tokenType: 'BEAVER' | 'testBEAVER';
  nonce: number;
  gasPrice: string;
  gasLimit: number;
}

export interface TransactionResponse {
  success: boolean;
  transactionHash?: string;
  error?: string;
  messageId: string;
}

export interface DeviceInfo {
  id: string;
  name: string;
  address: string;
  publicKey: string;
  isConnected: boolean;
  lastSeen: number;
}

export class BluetoothP2PService extends EventEmitter {
  private bleManager: BleManager;
  private isScanning: boolean = false;
  private discoveredDevices: Map<string, DeviceInfo> = new Map();
  private connectedDevices: Map<string, Device> = new Map();
  private privateKey: string;
  private publicKey: string;
  private deviceId: string;
  private messageHandlers: Map<MessageType, Function> = new Map();

  constructor(privateKey: string) {
    super();
    this.bleManager = new BleManager();
    this.privateKey = privateKey;
    this.publicKey = this.derivePublicKey(privateKey);
    this.deviceId = this.generateDeviceId();
    this.setupMessageHandlers();
  }

  /**
   * Initialize the Bluetooth service
   */
  async initialize(): Promise<void> {
    try {
      // Check if Bluetooth is enabled
      const state = await this.bleManager.state();
      if (state !== State.PoweredOn) {
        throw new Error(`Bluetooth is not ready. Current state: ${state}`);
      }

      // Start advertising our service
      await this.startAdvertising();
      
      console.log('Bluetooth P2P Service initialized successfully');
      this.emit('initialized');
    } catch (error) {
      console.error('Failed to initialize Bluetooth P2P Service:', error);
      throw error;
    }
  }

  /**
   * Start scanning for nearby Beaver Wallet devices
   */
  async startDiscovery(): Promise<void> {
    if (this.isScanning) {
      console.log('Discovery already in progress');
      return;
    }

    try {
      this.isScanning = true;
      console.log('Starting device discovery...');

      await this.bleManager.startDeviceScan(
        [BEAVER_WALLET_SERVICE_UUID],
        null,
        (error, device) => {
          if (error) {
            console.error('Discovery error:', error);
            this.emit('discoveryError', error);
            return;
          }

          if (device) {
            this.handleDiscoveredDevice(device);
          }
        }
      );

      this.emit('discoveryStarted');
    } catch (error) {
      console.error('Failed to start discovery:', error);
      this.isScanning = false;
      throw error;
    }
  }

  /**
   * Stop scanning for devices
   */
  async stopDiscovery(): Promise<void> {
    if (!this.isScanning) {
      return;
    }

    try {
      this.bleManager.stopDeviceScan();
      this.isScanning = false;
      console.log('Device discovery stopped');
      this.emit('discoveryStopped');
    } catch (error) {
      console.error('Failed to stop discovery:', error);
      throw error;
    }
  }

  /**
   * Connect to a specific device
   */
  async connectToDevice(deviceId: string): Promise<boolean> {
    try {
      const deviceInfo = this.discoveredDevices.get(deviceId);
      if (!deviceInfo) {
        throw new Error(`Device ${deviceId} not found`);
      }

      console.log(`Connecting to device: ${deviceInfo.name}`);

      // Connect to the device
      const device = await this.bleManager.connectToDevice(deviceId);
      await device.discoverAllServicesAndCharacteristics();

      // Store the connected device
      this.connectedDevices.set(deviceId, device);
      deviceInfo.isConnected = true;
      deviceInfo.lastSeen = Date.now();

      // Send connection request
      await this.sendConnectionRequest(device);

      console.log(`Successfully connected to ${deviceInfo.name}`);
      this.emit('deviceConnected', deviceInfo);
      return true;
    } catch (error) {
      console.error(`Failed to connect to device ${deviceId}:`, error);
      this.emit('connectionError', { deviceId, error });
      return false;
    }
  }

  /**
   * Send a transaction to a connected device
   */
  async sendTransaction(
    deviceId: string, 
    transaction: TransactionRequest
  ): Promise<TransactionResponse> {
    try {
      const device = this.connectedDevices.get(deviceId);
      if (!device) {
        throw new Error(`Device ${deviceId} is not connected`);
      }

      console.log(`Sending transaction to ${deviceId}:`, transaction);

      // Create transaction message
      const message = this.createTransactionMessage(transaction);
      
      // Send the message
      const response = await this.sendMessage(device, message);
      
      // Parse the response
      const transactionResponse = this.parseTransactionResponse(response);
      
      console.log('Transaction response:', transactionResponse);
      this.emit('transactionSent', { deviceId, transaction, response: transactionResponse });
      
      return transactionResponse;
    } catch (error) {
      console.error(`Failed to send transaction to ${deviceId}:`, error);
      this.emit('transactionError', { deviceId, transaction, error });
      throw error;
    }
  }

  /**
   * Get list of discovered devices
   */
  getDiscoveredDevices(): DeviceInfo[] {
    return Array.from(this.discoveredDevices.values());
  }

  /**
   * Get list of connected devices
   */
  getConnectedDevices(): DeviceInfo[] {
    return Array.from(this.discoveredDevices.values()).filter(device => device.isConnected);
  }

  /**
   * Disconnect from a device
   */
  async disconnectFromDevice(deviceId: string): Promise<void> {
    try {
      const device = this.connectedDevices.get(deviceId);
      if (device) {
        await device.cancelConnection();
        this.connectedDevices.delete(deviceId);
        
        const deviceInfo = this.discoveredDevices.get(deviceId);
        if (deviceInfo) {
          deviceInfo.isConnected = false;
        }
        
        console.log(`Disconnected from device ${deviceId}`);
        this.emit('deviceDisconnected', deviceId);
      }
    } catch (error) {
      console.error(`Failed to disconnect from device ${deviceId}:`, error);
      throw error;
    }
  }

  /**
   * Cleanup resources
   */
  async destroy(): Promise<void> {
    try {
      // Stop discovery if running
      if (this.isScanning) {
        await this.stopDiscovery();
      }

      // Disconnect from all devices
      for (const deviceId of this.connectedDevices.keys()) {
        await this.disconnectFromDevice(deviceId);
      }

      // Destroy BLE manager
      this.bleManager.destroy();
      
      console.log('Bluetooth P2P Service destroyed');
    } catch (error) {
      console.error('Error during cleanup:', error);
      throw error;
    }
  }

  // Private methods

  private setupMessageHandlers(): void {
    this.messageHandlers.set(MessageType.DISCOVERY_REQUEST, this.handleDiscoveryRequest.bind(this));
    this.messageHandlers.set(MessageType.DISCOVERY_RESPONSE, this.handleDiscoveryResponse.bind(this));
    this.messageHandlers.set(MessageType.CONNECTION_REQUEST, this.handleConnectionRequest.bind(this));
    this.messageHandlers.set(MessageType.CONNECTION_RESPONSE, this.handleConnectionResponse.bind(this));
    this.messageHandlers.set(MessageType.TRANSACTION_REQUEST, this.handleTransactionRequest.bind(this));
    this.messageHandlers.set(MessageType.TRANSACTION_RESPONSE, this.handleTransactionResponse.bind(this));
    this.messageHandlers.set(MessageType.SECURITY_CHALLENGE, this.handleSecurityChallenge.bind(this));
    this.messageHandlers.set(MessageType.SECURITY_RESPONSE, this.handleSecurityResponse.bind(this));
    this.messageHandlers.set(MessageType.ERROR, this.handleErrorMessage.bind(this));
  }

  private async startAdvertising(): Promise<void> {
    // Note: React Native BLE PLX doesn't support advertising directly
    // This would need to be implemented using platform-specific code
    console.log('Advertising started (platform-specific implementation required)');
  }

  private handleDiscoveredDevice(device: Device): void {
    const deviceInfo: DeviceInfo = {
      id: device.id,
      name: device.name || 'Unknown Device',
      address: device.localName || device.id,
      publicKey: '', // Will be retrieved during connection
      isConnected: false,
      lastSeen: Date.now()
    };

    this.discoveredDevices.set(device.id, deviceInfo);
    console.log('Discovered device:', deviceInfo);
    this.emit('deviceDiscovered', deviceInfo);
  }

  private async sendConnectionRequest(device: Device): Promise<void> {
    const message = this.createConnectionMessage();
    await this.sendMessage(device, message);
  }

  private createConnectionMessage(): BluetoothMessage {
    const header: MessageHeader = {
      messageType: MessageType.CONNECTION_REQUEST,
      messageId: this.generateMessageId(),
      timestamp: Date.now(),
      deviceId: this.deviceId,
      version: '1.0.0'
    };

    const payload = Buffer.from(JSON.stringify({
      publicKey: this.publicKey,
      deviceName: 'Beaver Wallet'
    }));

    return this.createMessage(header, payload);
  }

  private createTransactionMessage(transaction: TransactionRequest): BluetoothMessage {
    const header: MessageHeader = {
      messageType: MessageType.TRANSACTION_REQUEST,
      messageId: this.generateMessageId(),
      timestamp: Date.now(),
      deviceId: this.deviceId,
      version: '1.0.0'
    };

    const payload = Buffer.from(JSON.stringify(transaction));
    return this.createMessage(header, payload);
  }

  private createMessage(header: MessageHeader, payload: Buffer): BluetoothMessage {
    const headerBuffer = Buffer.from(JSON.stringify(header));
    const signature = this.signMessage(headerBuffer, payload);
    const checksum = this.calculateChecksum(headerBuffer, payload, signature);

    return {
      header,
      payload: new Uint8Array(payload),
      signature: new Uint8Array(signature),
      checksum: new Uint8Array(checksum)
    };
  }

  private async sendMessage(device: Device, message: BluetoothMessage): Promise<Uint8Array> {
    try {
      const service = await device.services();
      const beaverService = service.find(s => s.uuid === BEAVER_WALLET_SERVICE_UUID);
      
      if (!beaverService) {
        throw new Error('Beaver Wallet service not found');
      }

      const characteristics = await beaverService.characteristics();
      const transactionChar = characteristics.find(c => c.uuid === TRANSACTION_CHARACTERISTIC_UUID);
      
      if (!transactionChar) {
        throw new Error('Transaction characteristic not found');
      }

      // Convert message to buffer
      const messageBuffer = this.serializeMessage(message);
      
      // Write the message
      await transactionChar.writeWithResponse(messageBuffer.toString('base64'));
      
      // Read the response
      const response = await transactionChar.read();
      return new Uint8Array(Buffer.from(response.value, 'base64'));
    } catch (error) {
      console.error('Failed to send message:', error);
      throw error;
    }
  }

  private serializeMessage(message: BluetoothMessage): Buffer {
    const headerBuffer = Buffer.from(JSON.stringify(message.header));
    const totalLength = 4 + headerBuffer.length + message.payload.length + message.signature.length + message.checksum.length;
    
    const buffer = Buffer.alloc(totalLength);
    let offset = 0;
    
    // Write total length
    buffer.writeUInt32LE(totalLength, offset);
    offset += 4;
    
    // Write header length and header
    buffer.writeUInt16LE(headerBuffer.length, offset);
    offset += 2;
    headerBuffer.copy(buffer, offset);
    offset += headerBuffer.length;
    
    // Write payload length and payload
    buffer.writeUInt16LE(message.payload.length, offset);
    offset += 2;
    Buffer.from(message.payload).copy(buffer, offset);
    offset += message.payload.length;
    
    // Write signature length and signature
    buffer.writeUInt16LE(message.signature.length, offset);
    offset += 2;
    Buffer.from(message.signature).copy(buffer, offset);
    offset += message.signature.length;
    
    // Write checksum
    Buffer.from(message.checksum).copy(buffer, offset);
    
    return buffer;
  }

  private parseTransactionResponse(response: Uint8Array): TransactionResponse {
    try {
      const responseStr = Buffer.from(response).toString('utf8');
      const parsed = JSON.parse(responseStr);
      return parsed as TransactionResponse;
    } catch (error) {
      console.error('Failed to parse transaction response:', error);
      throw new Error('Invalid transaction response format');
    }
  }

  private derivePublicKey(privateKey: string): string {
    try {
      const wallet = new ethers.Wallet(privateKey);
      return wallet.publicKey;
    } catch (error) {
      console.error('Failed to derive public key:', error);
      throw error;
    }
  }

  private generateDeviceId(): string {
    return `beaver_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private generateMessageId(): string {
    return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private signMessage(header: Buffer, payload: Buffer): Buffer {
    try {
      const wallet = new ethers.Wallet(this.privateKey);
      const messageToSign = Buffer.concat([header, payload]);
      const signature = wallet.signMessage(messageToSign);
      return Buffer.from(signature.slice(2), 'hex'); // Remove '0x' prefix
    } catch (error) {
      console.error('Failed to sign message:', error);
      throw error;
    }
  }

  private calculateChecksum(header: Buffer, payload: Buffer, signature: Buffer): Buffer {
    const data = Buffer.concat([header, payload, signature]);
    const hash = ethers.utils.keccak256(data);
    return Buffer.from(hash.slice(2), 'hex'); // Remove '0x' prefix
  }

  // Message handlers
  private async handleDiscoveryRequest(message: BluetoothMessage): Promise<void> {
    // Send discovery response
    console.log('Handling discovery request');
  }

  private async handleDiscoveryResponse(message: BluetoothMessage): Promise<void> {
    console.log('Handling discovery response');
  }

  private async handleConnectionRequest(message: BluetoothMessage): Promise<void> {
    console.log('Handling connection request');
  }

  private async handleConnectionResponse(message: BluetoothMessage): Promise<void> {
    console.log('Handling connection response');
  }

  private async handleTransactionRequest(message: BluetoothMessage): Promise<void> {
    console.log('Handling transaction request');
    // This would trigger the transaction processing logic
    this.emit('transactionReceived', message);
  }

  private async handleTransactionResponse(message: BluetoothMessage): Promise<void> {
    console.log('Handling transaction response');
  }

  private async handleSecurityChallenge(message: BluetoothMessage): Promise<void> {
    console.log('Handling security challenge');
  }

  private async handleSecurityResponse(message: BluetoothMessage): Promise<void> {
    console.log('Handling security response');
  }

  private async handleErrorMessage(message: BluetoothMessage): Promise<void> {
    console.log('Handling error message');
  }
}
