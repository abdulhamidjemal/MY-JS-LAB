# Testing

This project uses Node.js's built-in test runner.

## Requirements

- Node.js installed
- No third-party test package is required

## Run all tests

Open a terminal in the `projects/habit-tracker` directory and run:

```bash
node --test tests/*.test.js
```

## Test coverage

- Local date formatting and date arithmetic
- Daily, weekday and weekend schedules
- HTML escaping
- Best streak calculation
- Daily habit analytics
- Weekly analytics
- Empty schedule handling

A successful run reports the number of passing and failing tests.
