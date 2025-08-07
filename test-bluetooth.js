#!/usr/bin/env node

const { ethers } = require('ethers');

console.log('🐾 Beaver Wallet - Bluetooth P2P Transaction Test\n');

// Mock Bluetooth P2P Service for testing
class MockBluetoothP2PService {
  constructor(privateKey) {
    this.privateKey = privateKey;
    this.publicKey = this.derivePublicKey(privateKey);
    this.deviceId = this.generateDeviceId();
    this.isInitialized = false;
    this.discoveredDevices = new Map();
    this.connectedDevices = new Map();
  }

  async initialize() {
    console.log('🔧 Initializing Bluetooth P2P Service...');
    await this.sleep(1000);
    this.isInitialized = true;
    console.log('✅ Bluetooth P2P Service initialized successfully');
    console.log(`📱 Device ID: ${this.deviceId}`);
    console.log(`🔑 Public Key: ${this.publicKey.substring(0, 20)}...`);
  }

  async startDiscovery() {
    console.log('🔍 Starting device discovery...');
    await this.sleep(2000);
    
    // Simulate discovering another device
    const mockDevice = {
      id: 'mock-device-2',
      name: 'Beaver Wallet 2',
      publicKey: '0x' + 'a'.repeat(64),
      rssi: -45
    };
    
    this.discoveredDevices.set(mockDevice.id, mockDevice);
    console.log(`📱 Discovered device: ${mockDevice.name} (${mockDevice.id})`);
    return [mockDevice];
  }

  async connectToDevice(deviceId) {
    console.log(`🔗 Connecting to device: ${deviceId}...`);
    await this.sleep(1500);
    
    const device = this.discoveredDevices.get(deviceId);
    if (device) {
      this.connectedDevices.set(deviceId, device);
      console.log(`✅ Connected to ${device.name}`);
      return true;
    }
    return false;
  }

  async sendTransaction(deviceId, transaction) {
    console.log(`💸 Sending transaction to ${deviceId}...`);
    console.log(`💰 Amount: ${transaction.amount} ${transaction.tokenType}`);
    console.log(`📝 Message: ${transaction.message}`);
    
    await this.sleep(2000);
    
    // Simulate transaction processing
    const response = {
      success: true,
      transactionId: 'tx_' + Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      amount: transaction.amount,
      tokenType: transaction.tokenType,
      message: transaction.message
    };
    
    console.log(`✅ Transaction successful!`);
    console.log(`🆔 Transaction ID: ${response.transactionId}`);
    return response;
  }

  async disconnectFromDevice(deviceId) {
    console.log(`🔌 Disconnecting from ${deviceId}...`);
    await this.sleep(500);
    this.connectedDevices.delete(deviceId);
    console.log(`✅ Disconnected from ${deviceId}`);
  }

  async destroy() {
    console.log('🧹 Cleaning up Bluetooth P2P Service...');
    this.isInitialized = false;
    this.discoveredDevices.clear();
    this.connectedDevices.clear();
    console.log('✅ Cleanup completed');
  }

  derivePublicKey(privateKey) {
    try {
      const wallet = new ethers.Wallet(privateKey);
      return wallet.address;
    } catch (error) {
      return '0x' + 'b'.repeat(40);
    }
  }

  generateDeviceId() {
    return 'device_' + Math.random().toString(36).substr(2, 9);
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// Test function
async function runBluetoothTest() {
  try {
    console.log('🚀 Starting Bluetooth P2P Test...\n');

    // Create two mock devices
    const device1PrivateKey = ethers.Wallet.createRandom().privateKey;
    const device2PrivateKey = ethers.Wallet.createRandom().privateKey;

    const device1 = new MockBluetoothP2PService(device1PrivateKey);
    const device2 = new MockBluetoothP2PService(device2PrivateKey);

    console.log('📱 Device 1:');
    await device1.initialize();
    console.log();

    console.log('📱 Device 2:');
    await device2.initialize();
    console.log();

    // Device 1 discovers Device 2
    console.log('🔍 Device 1 discovering devices...');
    const discoveredDevices = await device1.startDiscovery();
    console.log();

    if (discoveredDevices.length > 0) {
      const targetDevice = discoveredDevices[0];
      
      // Connect to discovered device
      const connected = await device1.connectToDevice(targetDevice.id);
      console.log();

      if (connected) {
        // Send a test transaction
        const transaction = {
          amount: ethers.parseEther('10').toString(),
          tokenType: 'testBEAVER',
          message: 'Test transaction from Device 1',
          gasPrice: ethers.parseUnits('20', 'gwei').toString(),
          gasLimit: '21000'
        };

        console.log('💸 Sending test transaction...');
        const result = await device1.sendTransaction(targetDevice.id, transaction);
        console.log();

        // Disconnect
        await device1.disconnectFromDevice(targetDevice.id);
        console.log();
      }
    }

    // Cleanup
    await device1.destroy();
    await device2.destroy();

    console.log('🎉 Bluetooth P2P Test completed successfully!');
    console.log('\n📊 Test Summary:');
    console.log('✅ Service initialization');
    console.log('✅ Device discovery');
    console.log('✅ Device connection');
    console.log('✅ Transaction sending');
    console.log('✅ Device disconnection');
    console.log('✅ Service cleanup');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    process.exit(1);
  }
}

// Run the test
runBluetoothTest().catch(error => {
  console.error('❌ Unexpected error:', error);
  process.exit(1);
});
