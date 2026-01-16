# PR Agent Demo

Demo repository showcasing autonomous PR Agent capabilities.

## Purpose
This repository contains an intentionally failing test to demonstrate how the PR Agent can:
1. Identify the issue
2. Generate a fix
3. Verify the fix
4. Create a pull request automatically

## Structure
- `utils/date.js` - Date utility functions (contains bug)
- `tests/date.test.js` - Test suite (failing)
- `tests/run-tests.js` - Simple test runner using Node.js assert

## Known Issue
The `addDays` function in `utils/date.js` has a bug that causes tests to fail.

## Usage
```bash
npm test  # This will fail
```

## Test Output
```
Running tests...

Testing addDays...
Testing formatDate...

✗ Test failed: testAddDays
  Expected 2024-01-06T00:00:00.000Z but got 2023-12-06T00:00:00.000Z

✗ Test failed: testFormatDate
  Expected '2024-01-05' but got '2024-01-04'

==================================================
Tests completed: 2
Passed: 0
Failed: 2
==================================================
```

## Expected Behavior
The `addDays` function should add the specified number of days to a date, but currently it sets the day of month instead.

**Bug**: `result.setDate(days)` should be `result.setDate(result.getDate() + days)`

## Requirements
- Node.js v12+ (no dependencies required)
