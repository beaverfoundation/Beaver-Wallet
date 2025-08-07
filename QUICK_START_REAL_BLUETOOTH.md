# 🚀 Quick Start: Real Bluetooth Testing

This guide will get you testing real Bluetooth P2P functionality in under 30 minutes!

## ✅ What's Already Done

- ✅ Node.js v21.4.0 installed
- ✅ npm 10.2.4 installed
- ✅ React Native CLI installed
- ✅ Dependencies installed (react-native-ble-plx, ethers, etc.)
- ✅ React Native project structure created
- ✅ Bluetooth P2P service implemented
- ✅ Test components created

## 🔧 What You Need to Do

### 1. Install Android Studio (Required)

**Download and Install:**
1. Go to [Android Studio Download](https://developer.android.com/studio)
2. Download Android Studio for Windows
3. Run the installer and follow the setup wizard
4. During installation, make sure to install:
   - Android SDK
   - Android SDK Platform
   - Android Virtual Device
   - Performance (Intel HAXM)

### 2. Set Up Environment Variables

**Add to Windows System Environment Variables:**

1. Open **System Properties** > **Environment Variables**
2. Add new **System Variable**:
   - Variable name: `ANDROID_HOME`
   - Variable value: `C:\Users\Admin\AppData\Local\Android\Sdk`
3. Edit **Path** variable and add:
   - `%ANDROID_HOME%\platform-tools`
   - `%ANDROID_HOME%\tools`

**Or use PowerShell (run as Administrator):**
```powershell
[Environment]::SetEnvironmentVariable("ANDROID_HOME", "C:\Users\Admin\AppData\Local\Android\Sdk", "Machine")
$env:Path += ";$env:ANDROID_HOME\platform-tools;$env:ANDROID_HOME\tools"
```

### 3. Prepare Your Android Device

**Enable Developer Options:**
1. Go to **Settings** > **About phone**
2. Tap **Build number** 7 times
3. Go back to **Settings** > **Developer options**
4. Enable **USB debugging**
5. Enable **Bluetooth debugging** (if available)

**Connect Device:**
1. Connect your Android device via USB
2. Allow USB debugging when prompted
3. Verify connection: `adb devices`

### 4. Test the Setup

**Run the setup verification:**
```bash
node setup-real-bluetooth.js
```

**Start Metro bundler:**
```bash
npm start
```

**Build and install on device:**
```bash
npm run android
```

## 🧪 Real Bluetooth Testing

### Test with 2 Android Devices

1. **Install on both devices:**
   ```bash
   npm run android
   ```

2. **Open the app on both devices:**
   - Launch "Beaver Wallet" app
   - Navigate to "Test Bluetooth P2P"

3. **Initialize Bluetooth:**
   - Tap "Initialize Bluetooth Service" on both devices
   - Grant Bluetooth permissions when prompted

4. **Test Device Discovery:**
   - On Device 1, tap "Start Discovery"
   - Device 1 should discover Device 2
   - Verify Device 2 appears in the list

5. **Test Connection:**
   - On Device 1, tap on Device 2 in the list
   - Tap "Connect to Device"
   - Both devices should show "Connected"

6. **Test Transaction:**
   - On Device 1, enter transaction details:
     - Amount: 10
     - Token Type: testBEAVER
     - Message: "Real Bluetooth Test"
   - Tap "Send Test Transaction"
   - Verify transaction completes successfully

## 🔍 Troubleshooting

### Common Issues

**"ANDROID_HOME not set":**
- Install Android Studio
- Set environment variables as shown above
- Restart your terminal

**"adb not found":**
- Install Android SDK Platform Tools
- Add to PATH environment variable
- Restart your terminal

**"No devices connected":**
- Enable USB debugging on your device
- Connect via USB cable
- Allow USB debugging when prompted

**"Bluetooth permissions denied":**
- Go to Settings > Apps > Beaver Wallet > Permissions
- Enable Bluetooth permissions

**"Device not discovered":**
- Ensure both devices have Bluetooth enabled
- Check that both devices are in discovery mode
- Verify Bluetooth permissions are granted

### Debug Commands

**Check connected devices:**
```bash
adb devices
```

**View app logs:**
```bash
adb logcat | grep -i beaver
```

**Check Bluetooth status:**
```bash
adb shell dumpsys bluetooth
```

## 📱 Expected Results

### Successful Test Output
- ✅ Both devices initialize Bluetooth service
- ✅ Device 1 discovers Device 2
- ✅ Devices connect successfully
- ✅ Transaction sends and receives
- ✅ Transaction ID generated
- ✅ Transaction history updated

### Performance Expectations
- **Device Discovery**: < 5 seconds
- **Connection**: < 3 seconds
- **Transaction**: < 2 seconds
- **Range**: 10+ meters

## 🎯 Next Steps After Success

1. **Test Multiple Scenarios:**
   - Multiple transactions
   - Connection stability
   - Range testing
   - Error handling

2. **Deploy Smart Contracts:**
   - Deploy BEAVER token
   - Deploy testBEAVER token
   - Test with real blockchain

3. **Security Testing:**
   - Test encryption
   - Verify key exchange
   - Test against attacks

## 📞 Need Help?

If you encounter issues:

1. **Check the troubleshooting section above**
2. **Run the setup verification script:**
   ```bash
   node setup-real-bluetooth.js
   ```
3. **Check device logs:**
   ```bash
   adb logcat | grep -i beaver
   ```
4. **Review the detailed guide:**
   - See `REAL_BLUETOOTH_TESTING.md`

## 🚀 Ready to Test?

Once you have Android Studio installed and your device connected:

```bash
# 1. Verify setup
node setup-real-bluetooth.js

# 2. Start Metro bundler
npm start

# 3. Build and install on device
npm run android

# 4. Test Bluetooth P2P!
```

**Happy Real Bluetooth Testing! 🐾**
