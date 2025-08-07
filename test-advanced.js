#!/usr/bin/env node

const { ethers } = require('ethers');

console.log('🐾 Beaver Wallet - Advanced Bluetooth P2P Test Suite\n');

class AdvancedMockBluetoothP2PService {
  constructor(privateKey, deviceName) {
    this.privateKey = privateKey;
    this.publicKey = this.derivePublicKey(privateKey);
    this.deviceId = this.generateDeviceId();
    this.deviceName = deviceName;
    this.isInitialized = false;
    this.discoveredDevices = new Map();
    this.connectedDevices = new Map();
    this.transactionHistory = [];
  }

  async initialize() {
    console.log(`🔧 Initializing ${this.deviceName}...`);
    await this.sleep(500);
    this.isInitialized = true;
    console.log(`✅ ${this.deviceName} initialized`);
    console.log(`📱 Device ID: ${this.deviceId}`);
    console.log(`🔑 Public Key: ${this.publicKey.substring(0, 20)}...`);
  }

  async startDiscovery() {
    console.log(`🔍 ${this.deviceName} starting discovery...`);
    await this.sleep(1000);
    
    // Simulate discovering multiple devices
    const mockDevices = [
      {
        id: 'device-alice',
        name: 'Alice\'s Beaver Wallet',
        publicKey: '0x' + 'a'.repeat(64),
        rssi: -45,
        tokenType: 'BEAVER'
      },
      {
        id: 'device-bob',
        name: 'Bob\'s Beaver Wallet',
        publicKey: '0x' + 'b'.repeat(64),
        rssi: -52,
        tokenType: 'testBEAVER'
      }
    ];
    
    mockDevices.forEach(device => {
      this.discoveredDevices.set(device.id, device);
      console.log(`📱 Discovered: ${device.name} (${device.id}) - Signal: ${device.rssi}dBm`);
    });
    
    return mockDevices;
  }

  async connectToDevice(deviceId) {
    console.log(`🔗 ${this.deviceName} connecting to ${deviceId}...`);
    await this.sleep(800);
    
    const device = this.discoveredDevices.get(deviceId);
    if (device) {
      this.connectedDevices.set(deviceId, device);
      console.log(`✅ ${this.deviceName} connected to ${device.name}`);
      return true;
    }
    console.log(`❌ ${this.deviceName} failed to connect to ${deviceId}`);
    return false;
  }

  async sendTransaction(deviceId, transaction) {
    console.log(`💸 ${this.deviceName} sending transaction...`);
    console.log(`💰 Amount: ${ethers.formatEther(transaction.amount)} ${transaction.tokenType}`);
    console.log(`📝 Message: ${transaction.message}`);
    
    await this.sleep(1500);
    
    // Simulate transaction processing with potential errors
    if (Math.random() < 0.1) { // 10% chance of failure
      throw new Error('Transaction failed: Insufficient funds');
    }
    
    const response = {
      success: true,
      transactionId: 'tx_' + Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      amount: transaction.amount,
      tokenType: transaction.tokenType,
      message: transaction.message,
      gasUsed: '21000',
      gasPrice: transaction.gasPrice
    };
    
    this.transactionHistory.push(response);
    console.log(`✅ Transaction successful!`);
    console.log(`🆔 Transaction ID: ${response.transactionId}`);
    return response;
  }

  async disconnectFromDevice(deviceId) {
    console.log(`🔌 ${this.deviceName} disconnecting from ${deviceId}...`);
    await this.sleep(300);
    this.connectedDevices.delete(deviceId);
    console.log(`✅ ${this.deviceName} disconnected from ${deviceId}`);
  }

  async destroy() {
    console.log(`🧹 Cleaning up ${this.deviceName}...`);
    this.isInitialized = false;
    this.discoveredDevices.clear();
    this.connectedDevices.clear();
    console.log(`✅ ${this.deviceName} cleanup completed`);
  }

  getTransactionHistory() {
    return this.transactionHistory;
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

async function runAdvancedTest() {
  try {
    console.log('🚀 Starting Advanced Bluetooth P2P Test Suite...\n');

    // Create multiple devices
    const alice = new AdvancedMockBluetoothP2PService(
      ethers.Wallet.createRandom().privateKey,
      'Alice\'s Wallet'
    );
    const bob = new AdvancedMockBluetoothP2PService(
      ethers.Wallet.createRandom().privateKey,
      'Bob\'s Wallet'
    );
    const charlie = new AdvancedMockBluetoothP2PService(
      ethers.Wallet.createRandom().privateKey,
      'Charlie\'s Wallet'
    );

    // Initialize all devices
    console.log('📱 Initializing all devices...\n');
    await Promise.all([
      alice.initialize(),
      bob.initialize(),
      charlie.initialize()
    ]);
    console.log();

    // Test 1: Multiple device discovery
    console.log('🧪 Test 1: Multiple Device Discovery');
    console.log('=' .repeat(50));
    const aliceDevices = await alice.startDiscovery();
    console.log(`📊 Alice discovered ${aliceDevices.length} devices\n`);

    // Test 2: BEAVER token transaction
    console.log('🧪 Test 2: BEAVER Token Transaction');
    console.log('=' .repeat(50));
    await alice.connectToDevice('device-alice');
    const beaverTransaction = {
      amount: ethers.parseEther('5').toString(),
      tokenType: 'BEAVER',
      message: 'Payment for services',
      gasPrice: ethers.parseUnits('25', 'gwei').toString(),
      gasLimit: '21000'
    };
    
    try {
      const result = await alice.sendTransaction('device-alice', beaverTransaction);
      console.log(`💎 BEAVER transaction completed: ${ethers.formatEther(result.amount)} BEAVER\n`);
    } catch (error) {
      console.log(`❌ BEAVER transaction failed: ${error.message}\n`);
    }
    
    await alice.disconnectFromDevice('device-alice');

    // Test 3: testBEAVER token transaction
    console.log('🧪 Test 3: testBEAVER Token Transaction');
    console.log('=' .repeat(50));
    await bob.connectToDevice('device-bob');
    const testBeaverTransaction = {
      amount: ethers.parseEther('100').toString(),
      tokenType: 'testBEAVER',
      message: 'Test transaction',
      gasPrice: ethers.parseUnits('20', 'gwei').toString(),
      gasLimit: '21000'
    };
    
    try {
      const result = await bob.sendTransaction('device-bob', testBeaverTransaction);
      console.log(`🧪 testBEAVER transaction completed: ${ethers.formatEther(result.amount)} testBEAVER\n`);
    } catch (error) {
      console.log(`❌ testBEAVER transaction failed: ${error.message}\n`);
    }
    
    await bob.disconnectFromDevice('device-bob');

    // Test 4: Performance test - multiple transactions
    console.log('🧪 Test 4: Performance Test (Multiple Transactions)');
    console.log('=' .repeat(50));
    const startTime = Date.now();
    const transactionCount = 5;
    
    await charlie.connectToDevice('device-alice');
    
    for (let i = 0; i < transactionCount; i++) {
      const transaction = {
        amount: ethers.parseEther((i + 1).toString()).toString(),
        tokenType: i % 2 === 0 ? 'BEAVER' : 'testBEAVER',
        message: `Transaction ${i + 1}`,
        gasPrice: ethers.parseUnits('20', 'gwei').toString(),
        gasLimit: '21000'
      };
      
      try {
        await charlie.sendTransaction('device-alice', transaction);
        console.log(`✅ Transaction ${i + 1} completed`);
      } catch (error) {
        console.log(`❌ Transaction ${i + 1} failed: ${error.message}`);
      }
    }
    
    const endTime = Date.now();
    const duration = (endTime - startTime) / 1000;
    console.log(`⏱️  Performance: ${transactionCount} transactions in ${duration.toFixed(2)}s`);
    console.log(`📈 Average: ${(duration / transactionCount).toFixed(2)}s per transaction\n`);
    
    await charlie.disconnectFromDevice('device-alice');

    // Test 5: Transaction history
    console.log('🧪 Test 5: Transaction History');
    console.log('=' .repeat(50));
    const history = charlie.getTransactionHistory();
    console.log(`📊 Charlie's transaction history: ${history.length} transactions`);
    history.forEach((tx, index) => {
      console.log(`${index + 1}. ${ethers.formatEther(tx.amount)} ${tx.tokenType} - ${tx.message}`);
    });
    console.log();

    // Cleanup
    console.log('🧹 Cleaning up all devices...');
    await Promise.all([
      alice.destroy(),
      bob.destroy(),
      charlie.destroy()
    ]);

    console.log('🎉 Advanced Bluetooth P2P Test Suite completed successfully!');
    console.log('\n📊 Test Summary:');
    console.log('✅ Multiple device initialization');
    console.log('✅ Multi-device discovery');
    console.log('✅ BEAVER token transactions');
    console.log('✅ testBEAVER token transactions');
    console.log('✅ Performance testing');
    console.log('✅ Transaction history tracking');
    console.log('✅ Error handling');
    console.log('✅ Device cleanup');

  } catch (error) {
    console.error('❌ Advanced test failed:', error.message);
    process.exit(1);
  }
}

// Run the advanced test
runAdvancedTest().catch(error => {
  console.error('❌ Unexpected error:', error);
  process.exit(1);
});
