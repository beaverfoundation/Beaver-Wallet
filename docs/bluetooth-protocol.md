# Bluetooth Protocol Specification

## Overview

The Beaver Wallet Bluetooth protocol enables secure peer-to-peer cryptocurrency transactions without requiring internet connectivity. This protocol is designed to be efficient, secure, and compatible across different platforms and devices.

## 🎯 Protocol Goals

- **Reliability**: Ensure transaction delivery even in challenging environments
- **Security**: Protect against eavesdropping, tampering, and replay attacks
- **Efficiency**: Minimize power consumption and transfer time
- **Compatibility**: Work across iOS, Android, and desktop platforms
- **Scalability**: Support multiple concurrent connections

## 📡 Protocol Stack

```
┌─────────────────────────────────────────────────────────────┐
│                    Application Layer                        │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │ Transaction │  │   Device    │  │   Security  │         │
│  │   Manager   │  │  Discovery  │  │   Manager   │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
├─────────────────────────────────────────────────────────────┤
│                    Transport Layer                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │   Message   │  │   Packet    │  │   Error     │         │
│  │   Router    │  │  Assembly   │  │  Handling   │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
├─────────────────────────────────────────────────────────────┤
│                    Link Layer                               │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │   BLE       │  │   GATT      │  │   Security  │         │
│  │   Manager   │  │   Services  │  │   Manager   │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
└─────────────────────────────────────────────────────────────┘
```

## 🔧 Technical Specifications

### Bluetooth Low Energy (BLE) Configuration

#### Service UUIDs
```typescript
const BEAVER_WALLET_SERVICE_UUID = "12345678-1234-1234-1234-123456789abc";
const TRANSACTION_CHARACTERISTIC_UUID = "87654321-4321-4321-4321-cba987654321";
const DISCOVERY_CHARACTERISTIC_UUID = "11111111-2222-3333-4444-555555555555";
const SECURITY_CHARACTERISTIC_UUID = "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee";
```

#### GATT Service Structure
```typescript
interface GATTService {
    service: BluetoothRemoteGATTService;
    characteristics: {
        transaction: BluetoothRemoteGATTCharacteristic;
        discovery: BluetoothRemoteGATTCharacteristic;
        security: BluetoothRemoteGATTCharacteristic;
    };
}
```

### Message Format

#### Base Message Structure
```typescript
interface BaseMessage {
    header: MessageHeader;
    payload: Uint8Array;
    signature: Uint8Array;
    checksum: Uint8Array;
}

interface MessageHeader {
    version: number;           // Protocol version (1 byte)
    type: MessageType;         // Message type (1 byte)
    sequence: number;          // Sequence number (4 bytes)
    timestamp: number;         // Unix timestamp (8 bytes)
    payloadLength: number;     // Payload length (4 bytes)
    flags: number;             // Message flags (2 bytes)
}
```

#### Message Types
```typescript
enum MessageType {
    // Discovery Messages
    DISCOVERY_REQUEST = 0x01,
    DISCOVERY_RESPONSE = 0x02,
    
    // Connection Messages
    CONNECTION_REQUEST = 0x03,
    CONNECTION_RESPONSE = 0x04,
    CONNECTION_CLOSE = 0x05,
    
    // Transaction Messages
    TRANSACTION_REQUEST = 0x10,
    TRANSACTION_RESPONSE = 0x11,
    TRANSACTION_CONFIRMATION = 0x12,
    TRANSACTION_REJECTION = 0x13,
    
    // Security Messages
    KEY_EXCHANGE_REQUEST = 0x20,
    KEY_EXCHANGE_RESPONSE = 0x21,
    AUTHENTICATION_REQUEST = 0x22,
    AUTHENTICATION_RESPONSE = 0x23,
    
    // Error Messages
    ERROR = 0xFF
}
```

### Message Payloads

#### Discovery Request
```typescript
interface DiscoveryRequestPayload {
    deviceName: string;        // Device name (max 32 bytes)
    walletAddress: string;     // Wallet address (42 bytes)
    publicKey: Uint8Array;     // Public key (65 bytes)
    capabilities: number;      // Supported features (4 bytes)
    version: string;           // App version (16 bytes)
}
```

#### Transaction Request
```typescript
interface TransactionRequestPayload {
    transactionId: string;     // Unique transaction ID (32 bytes)
    senderAddress: string;     // Sender wallet address (42 bytes)
    recipientAddress: string;  // Recipient wallet address (42 bytes)
    amount: string;            // Amount in wei (32 bytes)
    tokenType: TokenType;      // BEAVER or testBEAVER (1 byte)
    gasPrice: string;          // Gas price in wei (32 bytes)
    nonce: number;             // Transaction nonce (8 bytes)
    signature: Uint8Array;     // Transaction signature (65 bytes)
}
```

#### Transaction Response
```typescript
interface TransactionResponsePayload {
    transactionId: string;     // Original transaction ID (32 bytes)
    status: TransactionStatus; // ACCEPTED, REJECTED, PENDING (1 byte)
    reason?: string;           // Rejection reason (optional, max 64 bytes)
    blockchainTxHash?: string; // Blockchain transaction hash (66 bytes)
    confirmationTime?: number; // Expected confirmation time (8 bytes)
}
```

## 🔄 Protocol Flow

### 1. Device Discovery Phase

```
┌─────────────┐                    ┌─────────────┐
│   Device A  │                    │   Device B  │
└─────────────┘                    └─────────────┘
       │                                 │
       │ 1. Start Discovery              │
       │─────────────────────────────────│
       │                                 │
       │ 2. Broadcast Discovery Request  │
       │─────────────────────────────────│
       │                                 │
       │ 3. Discovery Response           │
       │◄────────────────────────────────│
       │                                 │
       │ 4. Store Device Info            │
       │                                 │
```

#### Discovery Implementation
```typescript
class DiscoveryManager {
    private discoveredDevices: Map<string, DiscoveredDevice> = new Map();
    
    async startDiscovery(): Promise<void> {
        // Start advertising as discoverable
        await this.startAdvertising();
        
        // Start scanning for other devices
        await this.startScanning();
    }
    
    private async startAdvertising(): Promise<void> {
        const advertisementData = {
            serviceData: {
                [BEAVER_WALLET_SERVICE_UUID]: this.createAdvertisementPayload()
            },
            manufacturerData: this.createManufacturerData()
        };
        
        await this.bleManager.startAdvertising(
            BEAVER_WALLET_SERVICE_UUID,
            advertisementData
        );
    }
    
    private async startScanning(): Promise<void> {
        this.bleManager.startDeviceScan(
            [BEAVER_WALLET_SERVICE_UUID],
            { allowDuplicates: false },
            (error, device) => {
                if (device && this.isBeaverWallet(device)) {
                    this.handleDiscoveredDevice(device);
                }
            }
        );
    }
}
```

### 2. Connection Establishment

```
┌─────────────┐                    ┌─────────────┐
│   Device A  │                    │   Device B  │
└─────────────┘                    └─────────────┘
       │                                 │
       │ 1. Connection Request           │
       │─────────────────────────────────│
       │                                 │
       │ 2. Key Exchange Request         │
       │─────────────────────────────────│
       │                                 │
       │ 3. Key Exchange Response        │
       │◄────────────────────────────────│
       │                                 │
       │ 4. Authentication Request       │
       │─────────────────────────────────│
       │                                 │
       │ 5. Authentication Response      │
       │◄────────────────────────────────│
       │                                 │
       │ 6. Connection Established       │
       │                                 │
```

#### Connection Implementation
```typescript
class ConnectionManager {
    private connections: Map<string, SecureConnection> = new Map();
    
    async establishConnection(deviceId: string): Promise<SecureConnection> {
        const device = await this.connectToDevice(deviceId);
        const connection = new SecureConnection(device);
        
        // Perform key exchange
        await connection.performKeyExchange();
        
        // Authenticate connection
        await connection.authenticate();
        
        this.connections.set(deviceId, connection);
        return connection;
    }
    
    private async performKeyExchange(connection: SecureConnection): Promise<void> {
        const ephemeralKey = await this.generateEphemeralKey();
        const keyExchangeRequest = this.createKeyExchangeRequest(ephemeralKey);
        
        const response = await connection.sendMessage(keyExchangeRequest);
        const sharedSecret = await this.computeSharedSecret(
            ephemeralKey,
            response.publicKey
        );
        
        connection.setSharedSecret(sharedSecret);
    }
}
```

### 3. Transaction Flow

```
┌─────────────┐                    ┌─────────────┐
│   Sender    │                    │  Recipient  │
└─────────────┘                    └─────────────┘
       │                                 │
       │ 1. Transaction Request          │
       │─────────────────────────────────│
       │                                 │
       │ 2. Validate Transaction         │
       │                                 │
       │ 3. Transaction Response         │
       │◄────────────────────────────────│
       │                                 │
       │ 4. Broadcast to Blockchain      │
       │                                 │
       │ 5. Transaction Confirmation     │
       │─────────────────────────────────│
       │                                 │
```

#### Transaction Implementation
```typescript
class TransactionManager {
    async sendTransaction(
        recipientDeviceId: string,
        transaction: Transaction
    ): Promise<TransactionResult> {
        const connection = await this.getConnection(recipientDeviceId);
        
        // Create and sign transaction
        const signedTransaction = await this.createSignedTransaction(transaction);
        
        // Send transaction request
        const request = this.createTransactionRequest(signedTransaction);
        const response = await connection.sendMessage(request);
        
        if (response.status === TransactionStatus.ACCEPTED) {
            // Broadcast to blockchain
            const blockchainResult = await this.broadcastToBlockchain(signedTransaction);
            
            // Send confirmation
            const confirmation = this.createTransactionConfirmation(blockchainResult);
            await connection.sendMessage(confirmation);
            
            return { success: true, txHash: blockchainResult.hash };
        } else {
            return { success: false, reason: response.reason };
        }
    }
}
```

## 🔐 Security Protocol

### Encryption and Authentication

#### Key Exchange (ECDH)
```typescript
class SecurityManager {
    private static readonly CURVE = 'secp256k1';
    
    async generateKeyPair(): Promise<KeyPair> {
        const privateKey = await crypto.subtle.generateKey(
            {
                name: 'ECDH',
                namedCurve: SecurityManager.CURVE
            },
            true,
            ['deriveKey']
        );
        
        return {
            privateKey,
            publicKey: await crypto.subtle.exportKey('raw', privateKey.publicKey)
        };
    }
    
    async deriveSharedSecret(
        privateKey: CryptoKey,
        publicKey: ArrayBuffer
    ): Promise<CryptoKey> {
        const importedPublicKey = await crypto.subtle.importKey(
            'raw',
            publicKey,
            {
                name: 'ECDH',
                namedCurve: SecurityManager.CURVE
            },
            false,
            []
        );
        
        return await crypto.subtle.deriveKey(
            {
                name: 'ECDH',
                public: importedPublicKey
            },
            privateKey,
            {
                name: 'AES-GCM',
                length: 256
            },
            false,
            ['encrypt', 'decrypt']
        );
    }
}
```

#### Message Encryption (AES-GCM)
```typescript
class MessageEncryption {
    async encryptMessage(
        message: Uint8Array,
        key: CryptoKey,
        iv: Uint8Array
    ): Promise<EncryptedMessage> {
        const encrypted = await crypto.subtle.encrypt(
            {
                name: 'AES-GCM',
                iv: iv
            },
            key,
            message
        );
        
        return {
            ciphertext: new Uint8Array(encrypted),
            iv: iv,
            tag: new Uint8Array(encrypted.slice(-16))
        };
    }
    
    async decryptMessage(
        encryptedMessage: EncryptedMessage,
        key: CryptoKey
    ): Promise<Uint8Array> {
        const combined = new Uint8Array(
            encryptedMessage.ciphertext.length + encryptedMessage.tag.length
        );
        combined.set(encryptedMessage.ciphertext);
        combined.set(encryptedMessage.tag, encryptedMessage.ciphertext.length);
        
        const decrypted = await crypto.subtle.decrypt(
            {
                name: 'AES-GCM',
                iv: encryptedMessage.iv
            },
            key,
            combined
        );
        
        return new Uint8Array(decrypted);
    }
}
```

### Authentication Protocol

#### Challenge-Response Authentication
```typescript
class AuthenticationManager {
    async createAuthenticationChallenge(): Promise<AuthChallenge> {
        const challenge = crypto.getRandomValues(new Uint8Array(32));
        const timestamp = Date.now();
        
        return {
            challenge,
            timestamp,
            signature: await this.signChallenge(challenge, timestamp)
        };
    }
    
    async verifyAuthenticationResponse(
        challenge: AuthChallenge,
        response: AuthResponse
    ): Promise<boolean> {
        // Verify timestamp is recent
        if (Date.now() - challenge.timestamp > 30000) { // 30 seconds
            return false;
        }
        
        // Verify signature
        const expectedSignature = await this.signChallenge(
            challenge.challenge,
            challenge.timestamp
        );
        
        return this.constantTimeCompare(
            expectedSignature,
            response.signature
        );
    }
}
```

## 📊 Performance Optimization

### Message Compression
```typescript
class MessageCompression {
    private static readonly COMPRESSION_THRESHOLD = 1024; // 1KB
    
    async compressMessage(message: Uint8Array): Promise<CompressedMessage> {
        if (message.length < MessageCompression.COMPRESSION_THRESHOLD) {
            return { compressed: false, data: message };
        }
        
        const compressed = await this.compressData(message);
        
        return {
            compressed: true,
            data: compressed,
            originalSize: message.length
        };
    }
    
    private async compressData(data: Uint8Array): Promise<Uint8Array> {
        // Use Web Compression Streams API
        const stream = new CompressionStream('gzip');
        const writer = stream.writable.getWriter();
        const reader = stream.readable.getReader();
        
        await writer.write(data);
        await writer.close();
        
        const chunks: Uint8Array[] = [];
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            chunks.push(value);
        }
        
        return this.concatenateChunks(chunks);
    }
}
```

### Connection Pooling
```typescript
class ConnectionPool {
    private pool: Map<string, ConnectionPoolEntry> = new Map();
    private maxConnections = 5;
    private connectionTimeout = 300000; // 5 minutes
    
    async getConnection(deviceId: string): Promise<SecureConnection> {
        const entry = this.pool.get(deviceId);
        
        if (entry && !this.isConnectionExpired(entry)) {
            entry.lastUsed = Date.now();
            return entry.connection;
        }
        
        // Create new connection
        const connection = await this.createConnection(deviceId);
        
        // Manage pool size
        if (this.pool.size >= this.maxConnections) {
            this.evictOldestConnection();
        }
        
        this.pool.set(deviceId, {
            connection,
            created: Date.now(),
            lastUsed: Date.now()
        });
        
        return connection;
    }
    
    private evictOldestConnection(): void {
        let oldestKey: string | null = null;
        let oldestTime = Date.now();
        
        for (const [key, entry] of this.pool.entries()) {
            if (entry.lastUsed < oldestTime) {
                oldestTime = entry.lastUsed;
                oldestKey = key;
            }
        }
        
        if (oldestKey) {
            const entry = this.pool.get(oldestKey);
            entry?.connection.close();
            this.pool.delete(oldestKey);
        }
    }
}
```

## 🚨 Error Handling

### Error Types and Recovery
```typescript
enum ProtocolError {
    CONNECTION_TIMEOUT = 0x01,
    AUTHENTICATION_FAILED = 0x02,
    INVALID_MESSAGE_FORMAT = 0x03,
    INSUFFICIENT_BALANCE = 0x04,
    TRANSACTION_REJECTED = 0x05,
    NETWORK_ERROR = 0x06,
    SECURITY_VIOLATION = 0x07
}

class ErrorHandler {
    async handleError(error: ProtocolError, context: ErrorContext): Promise<void> {
        switch (error) {
            case ProtocolError.CONNECTION_TIMEOUT:
                await this.handleConnectionTimeout(context);
                break;
            case ProtocolError.AUTHENTICATION_FAILED:
                await this.handleAuthenticationFailure(context);
                break;
            case ProtocolError.INSUFFICIENT_BALANCE:
                await this.handleInsufficientBalance(context);
                break;
            default:
                await this.handleGenericError(error, context);
        }
    }
    
    private async handleConnectionTimeout(context: ErrorContext): Promise<void> {
        // Attempt to reconnect with exponential backoff
        const backoffTime = this.calculateBackoff(context.retryCount);
        await this.delay(backoffTime);
        
        if (context.retryCount < 3) {
            await this.retryConnection(context);
        } else {
            throw new Error('Connection failed after maximum retries');
        }
    }
}
```

## 🧪 Testing Protocol

### Unit Tests
```typescript
describe('Bluetooth Protocol', () => {
    describe('Message Encoding/Decoding', () => {
        it('should correctly encode and decode transaction messages', async () => {
            const transaction = createMockTransaction();
            const encoded = await messageEncoder.encode(transaction);
            const decoded = await messageEncoder.decode(encoded);
            
            expect(decoded).toEqual(transaction);
        });
    });
    
    describe('Security', () => {
        it('should prevent replay attacks', async () => {
            const message = createMockMessage();
            const encrypted = await securityManager.encrypt(message);
            
            // First decryption should succeed
            const decrypted1 = await securityManager.decrypt(encrypted);
            expect(decrypted1).toEqual(message);
            
            // Second decryption should fail (replay attack)
            await expect(
                securityManager.decrypt(encrypted)
            ).rejects.toThrow('Replay attack detected');
        });
    });
});
```

### Integration Tests
```typescript
describe('End-to-End Transaction Flow', () => {
    it('should complete a full transaction via Bluetooth', async () => {
        const sender = new MockBeaverWallet();
        const recipient = new MockBeaverWallet();
        
        // Establish connection
        await sender.connectToDevice(recipient.deviceId);
        
        // Send transaction
        const result = await sender.sendTransaction(
            recipient.deviceId,
            { amount: '1000000000000000000', tokenType: 'BEAVER' }
        );
        
        expect(result.success).toBe(true);
        expect(recipient.balance).toBe('1000000000000000000');
    });
});
```

---

*This protocol specification provides a robust foundation for secure P2P cryptocurrency transactions via Bluetooth.*
