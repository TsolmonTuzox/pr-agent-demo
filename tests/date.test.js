const assert = require('assert');
const { addDays, formatDate } = require('../utils/date');

/**
 * Test suite for date utilities
 */
function testAddDays() {
  console.log('Testing addDays...');
  
  // Test 1: Add 5 days to 2024-01-01
  const startDate1 = new Date('2024-01-01');
  const result1 = addDays(startDate1, 5);
  const expected1 = new Date('2024-01-06');
  
  assert.strictEqual(
    result1.getTime(),
    expected1.getTime(),
    `Expected ${expected1.toISOString()} but got ${result1.toISOString()}`
  );
  console.log('  ✓ Should add 5 days correctly');
  
  // Test 2: Add 0 days to 2024-01-15
  const startDate2 = new Date('2024-01-15');
  const result2 = addDays(startDate2, 0);
  
  assert.strictEqual(
    result2.getTime(),
    startDate2.getTime(),
    `Expected ${startDate2.toISOString()} but got ${result2.toISOString()}`
  );
  console.log('  ✓ Should handle adding zero days');
}

function testFormatDate() {
  console.log('Testing formatDate...');
  
  const date = new Date('2024-01-05');
  const result = formatDate(date);
  
  assert.strictEqual(
    result,
    '2024-01-05',
    `Expected '2024-01-05' but got '${result}'`
  );
  console.log('  ✓ Should check date YYYY-MM-DD structure');
}

module.exports = {
  testAddDays,
  testFormatDate
};
