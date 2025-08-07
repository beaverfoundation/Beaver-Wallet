# 🧪 Beaver Wallet Testing Guide

This guide explains how to test the Bluetooth P2P functionality of the Beaver Wallet.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Dependencies installed: `npm install`

### Available Tests

#### 1. Basic Bluetooth P2P Test
Tests the core Bluetooth P2P functionality with a simple two-device scenario.

```bash
# Using npm script
npm run test:bluetooth

# Or directly
node test-bluetooth.js
```

**What it tests:**
- ✅ Service initialization
- ✅ Device discovery
- ✅ Device connection
- ✅ Transaction sending (testBEAVER)
- ✅ Device disconnection
- ✅ Service cleanup

#### 2. Advanced Test Suite
Comprehensive test suite with multiple scenarios and edge cases.

```bash
# Using npm script
npm run test:advanced

# Or directly
node test-advanced.js
```

**What it tests:**
- ✅ Multiple device initialization
- ✅ Multi-device discovery
- ✅ BEAVER token transactions
- ✅ testBEAVER token transactions
- ✅ Performance testing
- ✅ Transaction history tracking
- ✅ Error handling
- ✅ Device cleanup

#### 3. Test Runner
Interactive test runner that allows you to choose which test to run.

```bash
# Show help
npm run test:runner -- --help

# Run specific test
npm run test:runner -- basic
npm run test:runner -- advanced

# Run all tests
npm run test:all
```

## 📊 Test Results Interpretation

### Successful Test Output
```
🎉 Bluetooth P2P Test completed successfully!

📊 Test Summary:
✅ Service initialization
✅ Device discovery
✅ Device connection
✅ Transaction sending
✅ Device disconnection
✅ Service cleanup
```

### Performance Metrics
```
⏱️  Performance: 5 transactions in 8.36s
📈 Average: 1.67s per transaction
```

### Error Handling
The tests include simulated error scenarios:
- Connection failures
- Transaction failures (10% random chance)
- Insufficient funds errors

## 🔧 Test Configuration

### Mock Bluetooth Service
The tests use a `MockBluetoothP2PService` that simulates:
- Device discovery with realistic timing
- Connection establishment
- Transaction processing
- Error scenarios
- Performance characteristics

### Test Scenarios

#### Basic Test Scenario
1. **Device Initialization**: Two devices initialize with unique keys
2. **Discovery**: Device 1 discovers Device 2
3. **Connection**: Device 1 connects to Device 2
4. **Transaction**: Send 10 testBEAVER with a message
5. **Cleanup**: Disconnect and cleanup resources

#### Advanced Test Scenarios
1. **Multi-Device Discovery**: Discover multiple devices simultaneously
2. **Token Testing**: Test both BEAVER and testBEAVER tokens
3. **Performance Testing**: Multiple rapid transactions
4. **Error Handling**: Simulated failures and recovery
5. **Transaction History**: Track and display transaction history

## 🛠️ Customizing Tests

### Modifying Test Parameters
You can modify the test files to change:
- Transaction amounts
- Token types
- Number of devices
- Timing delays
- Error probabilities

### Adding New Test Scenarios
1. Create a new test file (e.g., `test-custom.js`)
2. Extend the `MockBluetoothP2PService` class
3. Add your test scenarios
4. Update `run-tests.js` to include your new test

## 🔍 Debugging Tests

### Common Issues
1. **Module not found**: Ensure dependencies are installed
2. **Permission errors**: Check file permissions
3. **Timeout issues**: Adjust sleep timings in mock service

### Verbose Logging
The tests include detailed logging to help debug issues:
- Device initialization steps
- Discovery process
- Connection attempts
- Transaction details
- Error messages

## 📱 Real Device Testing

### Prerequisites for Real Bluetooth Testing
- React Native development environment
- Physical devices with Bluetooth
- Bluetooth permissions configured
- `react-native-ble-plx` properly set up

### Running on Real Devices
1. Set up React Native development environment
2. Install the app on physical devices
3. Grant Bluetooth permissions
4. Use the `BluetoothTransactionTest` component
5. Test P2P transfers between devices

## 🎯 Test Coverage

### Current Coverage
- ✅ Core Bluetooth P2P functionality
- ✅ Device discovery and connection
- ✅ Transaction sending and receiving
- ✅ Error handling and recovery
- ✅ Performance testing
- ✅ Multi-device scenarios

### Planned Coverage
- 🔄 Real Bluetooth hardware testing
- 🔄 Network connectivity scenarios
- 🔄 Security testing
- 🔄 Load testing
- 🔄 Integration testing with smart contracts

## 📈 Performance Benchmarks

### Expected Performance
- **Device Discovery**: < 3 seconds
- **Connection Establishment**: < 2 seconds
- **Transaction Processing**: < 2 seconds per transaction
- **Cleanup**: < 1 second

### Performance Testing
The advanced test suite includes performance metrics:
- Transaction throughput
- Average transaction time
- Memory usage patterns
- Error rates

## 🚨 Troubleshooting

### Test Failures
1. **Check Node.js version**: Ensure you're using v16+
2. **Verify dependencies**: Run `npm install`
3. **Check file permissions**: Ensure test files are executable
4. **Review error messages**: Look for specific failure reasons

### Common Error Messages
- `Cannot find module 'ethers'`: Run `npm install`
- `Permission denied`: Check file permissions
- `Timeout`: Adjust timing in mock service

## 📞 Support

If you encounter issues with testing:
1. Check the troubleshooting section above
2. Review the test logs for specific error messages
3. Ensure all prerequisites are met
4. Try running tests individually to isolate issues

## 🔄 Continuous Integration

### Automated Testing
The test suite is designed to run in CI/CD environments:
- No external dependencies (uses mocks)
- Deterministic results
- Clear pass/fail criteria
- Performance benchmarks

### Integration with CI/CD
Add these commands to your CI pipeline:
```yaml
- npm install
- npm run test:all
- npm run test:coverage
```

---

**Happy Testing! 🐾**

For more information, see the main [README.md](README.md) and [docs/](docs/) directory.
