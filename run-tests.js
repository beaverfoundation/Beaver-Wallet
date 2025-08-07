#!/usr/bin/env node

const { spawn } = require('child_process');

console.log('🐾 Beaver Wallet - Test Runner\n');

const tests = {
  'basic': 'test-bluetooth.js',
  'advanced': 'test-advanced.js',
  'all': 'run-all-tests'
};

function showHelp() {
  console.log('Available tests:');
  console.log('  basic     - Basic Bluetooth P2P functionality test');
  console.log('  advanced  - Advanced test suite with multiple scenarios');
  console.log('  all       - Run all tests');
  console.log('');
  console.log('Usage:');
  console.log('  node run-tests.js <test-name>');
  console.log('');
  console.log('Examples:');
  console.log('  node run-tests.js basic');
  console.log('  node run-tests.js advanced');
  console.log('  node run-tests.js all');
}

function runTest(testFile) {
  return new Promise((resolve, reject) => {
    console.log(`🚀 Running ${testFile}...\n`);
    
    const child = spawn('node', [testFile], {
      stdio: 'inherit',
      shell: true
    });

    child.on('close', (code) => {
      if (code === 0) {
        console.log(`\n✅ ${testFile} completed successfully!\n`);
        resolve();
      } else {
        console.log(`\n❌ ${testFile} failed with code ${code}\n`);
        reject(new Error(`Test failed with code ${code}`));
      }
    });

    child.on('error', (error) => {
      console.error(`\n❌ Error running ${testFile}:`, error.message);
      reject(error);
    });
  });
}

async function runAllTests() {
  console.log('🧪 Running all tests...\n');
  
  try {
    await runTest('test-bluetooth.js');
    console.log('=' .repeat(60));
    await runTest('test-advanced.js');
    
    console.log('🎉 All tests completed successfully!');
  } catch (error) {
    console.error('❌ Some tests failed:', error.message);
    process.exit(1);
  }
}

async function main() {
  const args = process.argv.slice(2);
  const testName = args[0];

  if (!testName || testName === '--help' || testName === '-h') {
    showHelp();
    return;
  }

  if (!tests[testName]) {
    console.error(`❌ Unknown test: ${testName}`);
    console.log('');
    showHelp();
    process.exit(1);
  }

  try {
    if (testName === 'all') {
      await runAllTests();
    } else {
      await runTest(tests[testName]);
    }
  } catch (error) {
    console.error('❌ Test execution failed:', error.message);
    process.exit(1);
  }
}

// Handle Ctrl+C gracefully
process.on('SIGINT', () => {
  console.log('\n\n⏹️  Test execution interrupted by user');
  process.exit(0);
});

// Run the main function
main().catch(error => {
  console.error('❌ Unexpected error:', error);
  process.exit(1);
});
