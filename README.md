# 🐾 Beaver Wallet

A decentralized P2P cryptocurrency wallet that enables users to send **BeaverCoin ($BEAVER)** and **TestBeaverCoin ($testBEAVER)** via Bluetooth for peer-to-peer money transfers.

## 🌟 Key Features

- **🔗 Bluetooth P2P Transfers**: Send cryptocurrency directly to nearby devices without internet
- **🪙 Dual Token Support**: Support for both $BEAVER and $testBEAVER tokens
- **🔒 Security-First**: End-to-end encryption and secure key management
- **📱 Cross-Platform**: Mobile (iOS/Android) and Desktop (Windows/macOS/Linux) support
- **⚡ Offline-First**: Works without internet connectivity
- **🛡️ Multi-Layer Security**: Hardware security modules, biometric authentication, and PIN protection

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm
- React Native development environment (for mobile)
- Bluetooth-enabled device for testing

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/beaver-wallet/beaver-wallet.git
   cd beaver-wallet
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

### Running the Bluetooth P2P Demo

The project includes a comprehensive demo that tests the Bluetooth P2P transaction functionality:

```bash
# Run all tests
node demo.js

# Run P2P simulation
node demo.js --simulation

# Run performance test
node demo.js --performance

# Run performance test with custom transaction count
node demo.js --performance 20

# Show help
node demo.js --help
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

## 📱 Mobile App Development

### React Native Setup

```bash
# Install React Native CLI
npm install -g react-native-cli

# Run on Android
npm run android

# Run on iOS
npm run ios
```

### Bluetooth Permissions

The app requires Bluetooth permissions. Add these to your app configuration:

**Android (`android/app/src/main/AndroidManifest.xml`)**:
```xml
<uses-permission android:name="android.permission.BLUETOOTH" />
<uses-permission android:name="android.permission.BLUETOOTH_ADMIN" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.BLUETOOTH_SCAN" />
<uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />
```

**iOS (`ios/BeaverWallet/Info.plist`)**:
```xml
<key>NSBluetoothAlwaysUsageDescription</key>
<string>Beaver Wallet needs Bluetooth to send and receive cryptocurrency transactions</string>
<key>NSBluetoothPeripheralUsageDescription</key>
<string>Beaver Wallet needs Bluetooth to connect to other devices for P2P transactions</string>
```

## 🏗️ Project Structure

```
beaver-wallet/
├── docs/                          # Project documentation
│   ├── README.md                  # Main documentation
│   ├── technical-architecture.md  # Technical specifications
│   ├── bluetooth-protocol.md      # Bluetooth protocol details
│   ├── security-model.md          # Security architecture
│   ├── user-experience.md         # UI/UX design
│   ├── development-roadmap.md     # Development timeline
│   └── planning.md               # Development planning
├── src/                          # Source code
│   ├── services/                 # Core services
│   │   └── BluetoothP2PService.ts # Bluetooth P2P implementation
│   ├── components/               # React Native components
│   │   └── BluetoothTransactionTest.tsx # Test UI component
│   └── tests/                    # Test files
│       └── BluetoothP2PTest.ts   # Comprehensive test suite
├── package.json                  # Dependencies and scripts
├── demo.js                       # Demo script
└── README.md                     # This file
```

## 🔧 Core Components

### BluetoothP2PService

The core service that handles Bluetooth P2P transactions:

```typescript
import { BluetoothP2PService } from './src/services/BluetoothP2PService';

// Create service with private key
const bluetoothService = new BluetoothP2PService(privateKey);

// Initialize
await bluetoothService.initialize();

// Start device discovery
await bluetoothService.startDiscovery();

// Connect to device
await bluetoothService.connectToDevice(deviceId);

// Send transaction
const response = await bluetoothService.sendTransaction(deviceId, transaction);
```

### BluetoothTransactionTest Component

A React Native component for testing Bluetooth functionality:

```typescript
import { BluetoothTransactionTest } from './src/components/BluetoothTransactionTest';

// Use in your app
<BluetoothTransactionTest 
  onTransactionComplete={(result) => {
    console.log('Transaction completed:', result);
  }}
/>
```

## 🔐 Security Features

- **End-to-End Encryption**: All messages are encrypted using AES-GCM
- **ECDH Key Exchange**: Secure key exchange for device-to-device communication
- **Message Signing**: All messages are cryptographically signed
- **Checksum Validation**: Message integrity verification
- **Private Key Security**: BIP-39 mnemonic phrases with PBKDF2 derivation
- **Hardware Security**: Support for hardware security modules (HSM)

## 📡 Bluetooth Protocol

The app implements a custom Bluetooth Low Energy (BLE) protocol:

- **Service UUID**: `12345678-1234-1234-1234-123456789abc`
- **Message Types**: Discovery, Connection, Transaction, Security, Error
- **Message Format**: Header + Payload + Signature + Checksum
- **Security**: ECDH key exchange + AES-GCM encryption

## 🧪 Testing

### Running the Test Suite

```bash
# Run all tests
npm test

# Run specific test file
npm test -- BluetoothP2PTest.ts

# Run with coverage
npm run test:coverage
```

### Test Coverage

The test suite covers:
- ✅ Service initialization
- ✅ Device discovery
- ✅ Device connection
- ✅ Transaction flow
- ✅ Security features
- ✅ Error handling
- ✅ Cleanup procedures

### Performance Testing

```bash
# Run performance test with 10 transactions
node demo.js --performance

# Run performance test with 50 transactions
node demo.js --performance 50
```

## 🚀 Development Roadmap

### Phase 1: Foundation (Month 1)
- [x] Project setup and architecture
- [x] Bluetooth P2P service implementation
- [x] Basic transaction functionality
- [x] Security layer implementation

### Phase 2: Mobile App (Month 2)
- [ ] React Native app development
- [ ] User interface implementation
- [ ] Wallet creation and management
- [ ] Transaction history

### Phase 3: Desktop App (Month 3)
- [ ] Electron desktop application
- [ ] Cross-platform compatibility
- [ ] Advanced features

### Phase 4: Advanced Features (Month 4)
- [ ] Multi-signature support
- [ ] Hardware wallet integration
- [ ] Advanced security features

### Phase 5: Ecosystem & Launch (Month 5)
- [ ] Smart contract deployment
- [ ] Token distribution
- [ ] Community launch

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### Development Setup

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Run tests: `npm test`
5. Commit your changes: `git commit -m 'Add amazing feature'`
6. Push to the branch: `git push origin feature/amazing-feature`
7. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: Check the [docs/](docs/) directory
- **Issues**: Report bugs on [GitHub Issues](https://github.com/beaver-wallet/beaver-wallet/issues)
- **Discussions**: Join our [GitHub Discussions](https://github.com/beaver-wallet/beaver-wallet/discussions)

## 🔗 Links

- **Website**: [beaverwallet.com](https://beaverwallet.com)
- **Documentation**: [docs.beaverwallet.com](https://docs.beaverwallet.com)
- **Twitter**: [@BeaverWallet](https://twitter.com/BeaverWallet)
- **Discord**: [discord.gg/beaverwallet](https://discord.gg/beaverwallet)

---

**🐾 Built with ❤️ by the Beaver Wallet Team**

*Empowering peer-to-peer cryptocurrency transfers through secure Bluetooth technology.*
