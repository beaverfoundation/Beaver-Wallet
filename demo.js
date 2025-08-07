#!/usr/bin/env node

/**
 * Beaver Wallet - Bluetooth P2P Transaction Demo
 * 
 * This script demonstrates the complete Bluetooth P2P transaction functionality
 * including device discovery, connection, and transaction processing.
 * 
 * Usage:
 *   node demo.js                    # Run all tests
 *   node demo.js --simulation       # Run P2P simulation
 *   node demo.js --performance      # Run performance test
 *   node demo.js --help             # Show help
 */

const { ethers } = require('ethers');
const { BluetoothP2PService } = require('./src/services/BluetoothP2PService');
const { runBluetoothP2PTests, runP2PSimulation, runPerformanceTest } = require('./src/tests/BluetoothP2PTest');

// Parse command line arguments
const args = process.argv.slice(2);
const command = args[0];

console.log('🐾 Beaver Wallet - Bluetooth P2P Transaction Demo\n');

// Show help if requested
if (command === '--help' || command === '-h') {
  console.log('Available commands:');
  console.log('  node demo.js                    # Run all tests');
  console.log('  node demo.js --simulation       # Run P2P simulation');
  console.log('  node demo.js --performance      # Run performance test');
  console.log('  node demo.js --performance 20   # Run performance test with 20 transactions');
  console.log('  node demo.js --help             # Show this help');
  process.exit(0);
}

// Main demo function
async function runDemo() {
  try {
    console.log('🚀 Starting Beaver Wallet Bluetooth P2P Demo...\n');

    // Check command
    if (command === '--simulation') {
      console.log('🔄 Running P2P Transaction Simulation...\n');
      await runP2PSimulation();
    } else if (command === '--performance') {
      const transactionCount = parseInt(args[1]) || 10;
      console.log(`⚡ Running Performance Test (${transactionCount} transactions)...\n`);
      await runPerformanceTest(transactionCount);
    } else {
      // Default: run all tests
      console.log('🧪 Running Complete Test Suite...\n');
      const results = await runBluetoothP2PTests();
      
      // Print final summary
      console.log('\n🎯 Demo Summary:');
      const passedTests = results.filter(r => r.passed).length;
      const totalTests = results.length;
      console.log(`   Tests Passed: ${passedTests}/${totalTests}`);
      console.log(`   Success Rate: ${((passedTests / totalTests) * 100).toFixed(1)}%`);
      
      if (passedTests === totalTests) {
        console.log('\n🎉 All tests passed! The Bluetooth P2P system is working correctly.');
      } else {
        console.log('\n⚠️  Some tests failed. Please check the implementation.');
      }
    }

    console.log('\n✅ Demo completed successfully!\n');
    
  } catch (error) {
    console.error('\n❌ Demo failed:', error.message);
    console.error('\nStack trace:', error.stack);
    process.exit(1);
  }
}

// Simple Bluetooth P2P demonstration
async function simpleDemo() {
  console.log('🔧 Simple Bluetooth P2P Demonstration\n');

  try {
    // Create two test wallets
    const wallet1 = ethers.Wallet.createRandom();
    const wallet2 = ethers.Wallet.createRandom();

    console.log('📱 Creating test devices...');
    console.log(`   Device 1: ${wallet1.address}`);
    console.log(`   Device 2: ${wallet2.address}\n`);

    // Create Bluetooth services
    const device1Service = new BluetoothP2PService(wallet1.privateKey);
    const device2Service = new BluetoothP2PService(wallet2.privateKey);

    // Initialize services
    console.log('🔧 Initializing Bluetooth services...');
    await device1Service.initialize();
    await device2Service.initialize();
    console.log('✅ Services initialized\n');

    // Simulate device discovery
    console.log('🔍 Simulating device discovery...');
    await device1Service.startDiscovery();
    await device2Service.startDiscovery();
    
    // Wait for discovery
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    await device1Service.stopDiscovery();
    await device2Service.stopDiscovery();
    console.log('✅ Device discovery completed\n');

    // Create a test transaction
    console.log('💰 Creating test transaction...');
    const transaction = {
      fromAddress: wallet1.address,
      toAddress: wallet2.address,
      amount: ethers.utils.parseEther('15.75').toString(),
      tokenType: 'BEAVER',
      nonce: Date.now(),
      gasPrice: ethers.utils.parseUnits('25', 'gwei').toString(),
      gasLimit: 21000,
    };

    console.log('📋 Transaction Details:');
    console.log(`   From: ${transaction.fromAddress}`);
    console.log(`   To: ${transaction.toAddress}`);
    console.log(`   Amount: 15.75 BEAVER`);
    console.log(`   Gas Price: 25 Gwei`);
    console.log(`   Nonce: ${transaction.nonce}\n`);

    // Simulate transaction processing
    console.log('🔄 Processing transaction...');
    
    // Create transaction message
    const transactionMessage = device1Service['createTransactionMessage'](transaction);
    console.log(`📦 Transaction message created with ID: ${transactionMessage.header.messageId}`);
    
    // Serialize message
    const serializedMessage = device1Service['serializeMessage'](transactionMessage);
    console.log(`📦 Message serialized: ${serializedMessage.length} bytes`);
    
    // Simulate transmission
    console.log('📡 Simulating Bluetooth transmission...');
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simulate receiving and processing
    console.log('📥 Message received by recipient');
    console.log('🔍 Transaction validated');
    console.log('✅ Transaction processed successfully\n');

    // Generate response
    const response = {
      success: true,
      transactionHash: `0x${ethers.utils.randomBytes(32).toString('hex')}`,
      messageId: transactionMessage.header.messageId,
    };

    console.log('📋 Transaction Response:');
    console.log(`   Success: ${response.success}`);
    console.log(`   Hash: ${response.transactionHash}`);
    console.log(`   Message ID: ${response.messageId}\n`);

    // Cleanup
    console.log('🧹 Cleaning up...');
    await device1Service.destroy();
    await device2Service.destroy();
    console.log('✅ Cleanup completed\n');

    console.log('🎉 Simple demo completed successfully!\n');

  } catch (error) {
    console.error('❌ Simple demo failed:', error.message);
    throw error;
  }
}

// Run the appropriate demo based on command
if (command === '--simple') {
  simpleDemo().catch(error => {
    console.error('Demo failed:', error);
    process.exit(1);
  });
} else {
  runDemo().catch(error => {
    console.error('Demo failed:', error);
    process.exit(1);
  });
}

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n\n👋 Demo interrupted by user. Exiting gracefully...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n\n👋 Demo terminated. Exiting gracefully...');
  process.exit(0);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('\n❌ Unhandled Promise Rejection:');
  console.error('   Reason:', reason);
  console.error('   Promise:', promise);
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('\n❌ Uncaught Exception:');
  console.error('   Error:', error.message);
  console.error('   Stack:', error.stack);
  process.exit(1);
});
