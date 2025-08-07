#!/usr/bin/env node

const { execSync, spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🔗 Beaver Wallet - Real Bluetooth Testing Setup\n');

class RealBluetoothSetup {
  constructor() {
    this.checks = [];
  }

  async runSetup() {
    console.log('🚀 Starting Real Bluetooth Testing Setup...\n');

    try {
      await this.checkPrerequisites();
      await this.checkReactNativeEnvironment();
      await this.checkAndroidSetup();
      await this.checkBluetoothDependencies();
      await this.generateSetupInstructions();
      
      console.log('\n✅ Setup verification completed!');
      console.log('\n📋 Next Steps:');
      console.log('1. Follow the setup instructions above');
      console.log('2. Connect your Android devices via USB');
      console.log('3. Run: npm run android');
      console.log('4. Test Bluetooth P2P functionality');
      console.log('\n📖 For detailed instructions, see REAL_BLUETOOTH_TESTING.md');
      
    } catch (error) {
      console.error('❌ Setup failed:', error.message);
      process.exit(1);
    }
  }

  async checkPrerequisites() {
    console.log('🔍 Checking Prerequisites...');
    
    // Check Node.js version
    try {
      const nodeVersion = execSync('node --version', { encoding: 'utf8' }).trim();
      const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);
      
      if (majorVersion >= 16) {
        console.log(`✅ Node.js ${nodeVersion} (Required: v16+)`);
        this.checks.push('nodejs');
      } else {
        throw new Error(`Node.js ${nodeVersion} is too old. Required: v16+`);
      }
    } catch (error) {
      throw new Error('Node.js not found. Please install Node.js v16 or higher.');
    }

    // Check npm
    try {
      const npmVersion = execSync('npm --version', { encoding: 'utf8' }).trim();
      console.log(`✅ npm ${npmVersion}`);
      this.checks.push('npm');
    } catch (error) {
      throw new Error('npm not found. Please install npm.');
    }

    // Check React Native CLI
    try {
      const rnVersion = execSync('npx react-native --version', { encoding: 'utf8' }).trim();
      console.log(`✅ React Native CLI ${rnVersion}`);
      this.checks.push('react-native-cli');
    } catch (error) {
      console.log('⚠️  React Native CLI not found. Will install automatically.');
    }

    console.log('');
  }

  async checkReactNativeEnvironment() {
    console.log('🔍 Checking React Native Environment...');
    
    // Check if package.json exists
    if (fs.existsSync('package.json')) {
      console.log('✅ package.json found');
      this.checks.push('package.json');
    } else {
      throw new Error('package.json not found. Are you in the correct directory?');
    }

    // Check if node_modules exists
    if (fs.existsSync('node_modules')) {
      console.log('✅ node_modules found');
      this.checks.push('node_modules');
    } else {
      console.log('⚠️  node_modules not found. Run: npm install');
    }

    // Check if index.js exists
    if (fs.existsSync('index.js')) {
      console.log('✅ index.js found');
      this.checks.push('index.js');
    } else {
      throw new Error('index.js not found. React Native entry point missing.');
    }

    console.log('');
  }

  async checkAndroidSetup() {
    console.log('🔍 Checking Android Setup...');
    
    // Check ANDROID_HOME
    const androidHome = process.env.ANDROID_HOME;
    if (androidHome) {
      console.log(`✅ ANDROID_HOME: ${androidHome}`);
      this.checks.push('android_home');
    } else {
      console.log('⚠️  ANDROID_HOME not set');
      console.log('   Please set ANDROID_HOME environment variable');
    }

    // Check adb
    try {
      const adbVersion = execSync('adb version', { encoding: 'utf8' }).split('\n')[0];
      console.log(`✅ ADB: ${adbVersion}`);
      this.checks.push('adb');
    } catch (error) {
      console.log('⚠️  ADB not found. Please install Android SDK Platform Tools');
    }

    // Check if Android project structure exists
    if (fs.existsSync('android')) {
      console.log('✅ Android project structure found');
      this.checks.push('android_structure');
    } else {
      console.log('⚠️  Android project structure not found');
      console.log('   Run: npx react-native init BeaverWallet');
    }

    console.log('');
  }

  async checkBluetoothDependencies() {
    console.log('🔍 Checking Bluetooth Dependencies...');
    
    // Check if react-native-ble-plx is installed
    const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    const dependencies = { ...packageJson.dependencies, ...packageJson.devDependencies };
    
    if (dependencies['react-native-ble-plx']) {
      console.log('✅ react-native-ble-plx found');
      this.checks.push('ble-plx');
    } else {
      console.log('⚠️  react-native-ble-plx not found');
      console.log('   Run: npm install react-native-ble-plx');
    }

    // Check if ethers is installed
    if (dependencies['ethers']) {
      console.log('✅ ethers found');
      this.checks.push('ethers');
    } else {
      console.log('⚠️  ethers not found');
      console.log('   Run: npm install ethers');
    }

    console.log('');
  }

  async generateSetupInstructions() {
    console.log('📋 Setup Instructions:');
    console.log('=' .repeat(50));
    
    if (!this.checks.includes('react-native-cli')) {
      console.log('\n1. Install React Native CLI:');
      console.log('   npm install -g @react-native-community/cli');
    }

    if (!this.checks.includes('node_modules')) {
      console.log('\n2. Install dependencies:');
      console.log('   npm install');
    }

    if (!this.checks.includes('android_home')) {
      console.log('\n3. Set up Android environment:');
      console.log('   - Install Android Studio');
      console.log('   - Set ANDROID_HOME environment variable');
      console.log('   - Add platform-tools to PATH');
    }

    if (!this.checks.includes('adb')) {
      console.log('\n4. Install Android SDK Platform Tools:');
      console.log('   - Download from Android Studio SDK Manager');
      console.log('   - Add to PATH');
    }

    console.log('\n5. Enable Developer Options on Android device:');
    console.log('   - Settings > About phone > Tap Build number 7 times');
    console.log('   - Settings > Developer options > Enable USB debugging');

    console.log('\n6. Connect Android device via USB and run:');
    console.log('   npm run android');

    console.log('\n7. Test Bluetooth P2P:');
    console.log('   - Open app on both devices');
    console.log('   - Navigate to "Test Bluetooth P2P"');
    console.log('   - Follow the testing guide in REAL_BLUETOOTH_TESTING.md');
  }

  async checkConnectedDevices() {
    console.log('\n🔍 Checking Connected Devices...');
    
    try {
      const devices = execSync('adb devices', { encoding: 'utf8' });
      const lines = devices.split('\n').filter(line => line.trim() && !line.includes('List of devices'));
      
      if (lines.length > 0) {
        console.log('✅ Connected devices:');
        lines.forEach(line => {
          const [deviceId, status] = line.split('\t');
          console.log(`   ${deviceId} (${status})`);
        });
        this.checks.push('connected_devices');
      } else {
        console.log('⚠️  No devices connected');
        console.log('   Please connect Android device via USB and enable USB debugging');
      }
    } catch (error) {
      console.log('⚠️  Could not check connected devices');
      console.log('   Make sure ADB is installed and in PATH');
    }
  }
}

// Run the setup
const setup = new RealBluetoothSetup();
setup.runSetup().catch(error => {
  console.error('❌ Setup failed:', error);
  process.exit(1);
});
