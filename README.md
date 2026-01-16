# PR Agent Demo

Demo repository showcasing autonomous PR Agent capabilities.

## Purpose
This repository contains an intentionally failing test to demonstrate how the PR Agent can:
1. Identify the issue
2. Generate a fix
3. Verify the fix
4. Create a pull request automatically

## Structure
- `utils/date.ts` - Date utility functions (contains bug)
- `__tests__/date.test.ts` - Test suite (failing)

## Known Issue
The `addDays` function in `utils/date.ts` has a bug that causes tests to fail.

## Usage
```bash
npm install
npm test  # This will fail
```

## Expected Behavior
The `addDays` function should add the specified number of days to a date, but currently it sets the day of month instead.
