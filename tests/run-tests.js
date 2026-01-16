#!/usr/bin/env node

/**
 * Simple test runner using Node.js built-in assert
 */

const tests = require('./date.test');

let passed = 0;
let failed = 0;

console.log('Running tests...\n');

// Run all tests
const testFunctions = Object.values(tests);

for (const testFn of testFunctions) {
  try {
    testFn();
    passed++;
  } catch (error) {
    failed++;
    console.error(`\n✗ Test failed: ${testFn.name}`);
    console.error(`  ${error.message}\n`);
  }
}

// Summary
console.log('\n' + '='.repeat(50));
console.log(`Tests completed: ${passed + failed}`);
console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);
console.log('='.repeat(50));

// Exit with error code if any tests failed
process.exit(failed > 0 ? 1 : 0);
