# 🔗 Real Bluetooth Testing Guide

This guide will help you set up and test the Beaver Wallet with real Bluetooth hardware on physical devices.

## 🚀 Prerequisites

### Hardware Requirements
- **2 Android devices** with Bluetooth 4.0+ (BLE) support
- **2 iOS devices** (optional, for iOS testing)
- **USB cables** for device connection
- **Development machine** (Windows, macOS, or Linux)

### Software Requirements
- **Node.js** (v16 or higher)
- **React Native CLI** (`npm install -g @react-native-community/cli`)
- **Android Studio** (for Android development)
- **Xcode** (for iOS development, macOS only)
- **Java Development Kit (JDK)** 11 or higher

## 📱 Setup Instructions

### 1. Install React Native CLI
```bash
npm install -g @react-native-community/cli
```

### 2. Initialize React Native Project
```bash
# Navigate to your project directory
cd Beaver-Wallet

# Install dependencies
npm install

# Link native modules
npx react-native link
```

### 3. Android Setup

#### Install Android Studio
1. Download and install [Android Studio](https://developer.android.com/studio)
2. Install Android SDK (API level 31 or higher)
3. Set up Android Virtual Device (AVD) or use physical device

#### Configure Environment Variables
Add to your system PATH:
```bash
# Windows
ANDROID_HOME=C:\Users\YourUsername\AppData\Local\Android\Sdk
PATH=%PATH%;%ANDROID_HOME%\platform-tools;%ANDROID_HOME%\tools

# macOS/Linux
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/tools
```

#### Enable Developer Options on Android Device
1. Go to **Settings** > **About phone**
2. Tap **Build number** 7 times
3. Go back to **Settings** > **Developer options**
4. Enable **USB debugging**
5. Enable **Bluetooth debugging** (if available)

### 4. iOS Setup (macOS only)

#### Install Xcode
1. Download and install [Xcode](https://developer.apple.com/xcode/)
2. Install iOS Simulator or use physical device
3. Open Xcode and accept license agreements

#### Configure iOS Device
1. Connect iOS device via USB
2. Trust the computer when prompted
3. Enable **Developer Mode** in Settings > Privacy & Security

## 🔧 Bluetooth Permissions Setup

### Android Permissions
The app automatically requests these permissions:
- `BLUETOOTH`
- `BLUETOOTH_ADMIN`
- `BLUETOOTH_SCAN`
- `BLUETOOTH_CONNECT`
- `BLUETOOTH_ADVERTISE`
- `ACCESS_FINE_LOCATION`
- `ACCESS_COARSE_LOCATION`

### iOS Permissions
Add to `ios/BeaverWallet/Info.plist`:
```xml
<key>NSBluetoothAlwaysUsageDescription</key>
<string>Beaver Wallet needs Bluetooth to send and receive cryptocurrency transactions</string>
<key>NSBluetoothPeripheralUsageDescription</key>
<string>Beaver Wallet needs Bluetooth to connect to other devices for P2P transfers</string>
```

## 🧪 Running Real Bluetooth Tests

### 1. Start Metro Bundler
```bash
npm start
# or
npx react-native start
```

### 2. Build and Install on Android
```bash
# Connect your Android device via USB
adb devices  # Verify device is connected

# Build and install the app
npm run android
# or
npx react-native run-android
```

### 3. Build and Install on iOS (macOS only)
```bash
# Connect your iOS device via USB
# Build and install the app
npm run ios
# or
npx react-native run-ios
```

### 4. Test Bluetooth P2P Functionality

#### Step-by-Step Testing Process

1. **Launch the App**
   - Open Beaver Wallet on both devices
   - Navigate to "Test Bluetooth P2P"

2. **Initialize Bluetooth**
   - Tap "Initialize Bluetooth Service" on both devices
   - Grant Bluetooth permissions when prompted
   - Verify both devices show "✅ Bluetooth P2P Service initialized"

3. **Device Discovery**
   - On Device 1, tap "Start Discovery"
   - Device 1 should discover Device 2
   - Verify Device 2 appears in the discovered devices list

4. **Connect Devices**
   - On Device 1, tap on Device 2 in the discovered devices list
   - Tap "Connect to Device"
   - Verify both devices show "✅ Connected"

5. **Send Test Transaction**
   - On Device 1, enter transaction details:
     - Amount: 10
     - Token Type: testBEAVER
     - Message: "Real Bluetooth Test"
   - Tap "Send Test Transaction"
   - Verify transaction completes successfully

6. **Verify Transaction**
   - Check transaction logs on both devices
   - Verify transaction ID is generated
   - Check transaction history

## 📊 Test Scenarios

### Scenario 1: Basic P2P Transfer
- **Objective**: Test basic Bluetooth P2P transaction
- **Steps**: Follow the step-by-step process above
- **Expected Result**: Successful transaction with confirmation

### Scenario 2: Multiple Transactions
- **Objective**: Test multiple rapid transactions
- **Steps**: Send 5-10 transactions in quick succession
- **Expected Result**: All transactions complete successfully

### Scenario 3: Connection Stability
- **Objective**: Test connection stability over time
- **Steps**: Keep devices connected for 10+ minutes
- **Expected Result**: Connection remains stable

### Scenario 4: Range Testing
- **Objective**: Test Bluetooth range limitations
- **Steps**: Gradually increase distance between devices
- **Expected Result**: Connection drops at ~10 meters

### Scenario 5: Interference Testing
- **Objective**: Test Bluetooth interference handling
- **Steps**: Use devices in crowded Bluetooth environment
- **Expected Result**: Connection remains stable or gracefully handles interference

## 🔍 Troubleshooting

### Common Issues

#### 1. Device Not Discovered
**Symptoms**: Device 1 cannot find Device 2
**Solutions**:
- Ensure both devices have Bluetooth enabled
- Check that both devices are in discovery mode
- Verify Bluetooth permissions are granted
- Try restarting the app on both devices

#### 2. Connection Failed
**Symptoms**: Devices discover each other but cannot connect
**Solutions**:
- Check Bluetooth permissions
- Ensure devices are within range (10 meters)
- Try disconnecting and reconnecting
- Restart Bluetooth on both devices

#### 3. Transaction Failed
**Symptoms**: Connection successful but transaction fails
**Solutions**:
- Check device logs for error messages
- Verify both devices are properly initialized
- Try sending a smaller transaction first
- Check for network connectivity issues

#### 4. App Crashes
**Symptoms**: App crashes during Bluetooth operations
**Solutions**:
- Check device logs for crash details
- Ensure all permissions are granted
- Try clearing app data and cache
- Update to latest React Native version

### Debug Commands

#### Android Debug
```bash
# View device logs
adb logcat | grep -i beaver

# Check Bluetooth status
adb shell dumpsys bluetooth

# Check app permissions
adb shell dumpsys package com.beaverwallet
```

#### iOS Debug
```bash
# View device logs (requires Xcode)
xcrun simctl spawn booted log stream --predicate 'process == "BeaverWallet"'

# Check Bluetooth status
xcrun simctl spawn booted log stream --predicate 'subsystem == "com.apple.bluetooth"'
```

## 📈 Performance Testing

### Expected Performance Metrics
- **Device Discovery**: < 5 seconds
- **Connection Establishment**: < 3 seconds
- **Transaction Processing**: < 2 seconds per transaction
- **Connection Range**: 10+ meters
- **Battery Impact**: < 5% per hour of active use

### Performance Monitoring
1. Monitor battery usage during testing
2. Track connection stability over time
3. Measure transaction success rates
4. Monitor memory usage during extended sessions

## 🔒 Security Testing

### Security Checklist
- [ ] Verify end-to-end encryption is working
- [ ] Test private key security
- [ ] Verify transaction signing
- [ ] Test against man-in-the-middle attacks
- [ ] Verify secure key exchange

### Security Test Scenarios
1. **Eavesdropping Test**: Monitor Bluetooth traffic during transaction
2. **Replay Attack Test**: Attempt to replay captured transactions
3. **Authentication Test**: Verify device authentication
4. **Key Exchange Test**: Verify secure key exchange process

## 📝 Test Reporting

### Test Report Template
```
Test Date: [Date]
Devices Used: [Device Models]
Android Version: [Version]
App Version: [Version]

Test Results:
- Device Discovery: ✅/❌
- Connection Establishment: ✅/❌
- Transaction Success Rate: [Percentage]
- Connection Stability: ✅/❌
- Performance: ✅/❌

Issues Found:
- [List any issues encountered]

Recommendations:
- [List any recommendations for improvement]
```

## 🚀 Next Steps

After successful real Bluetooth testing:

1. **Deploy Smart Contracts**: Deploy BEAVER and testBEAVER tokens
2. **Integration Testing**: Test with real blockchain transactions
3. **Security Audit**: Conduct comprehensive security review
4. **Performance Optimization**: Optimize for production use
5. **User Testing**: Conduct user acceptance testing

## 📞 Support

If you encounter issues during real Bluetooth testing:

1. Check the troubleshooting section above
2. Review device logs for specific error messages
3. Ensure all prerequisites are met
4. Try testing with different devices
5. Check React Native and Bluetooth library documentation

---

**Happy Real Bluetooth Testing! 🐾**

For more information, see the main [README.md](README.md) and [TESTING.md](TESTING.md).
