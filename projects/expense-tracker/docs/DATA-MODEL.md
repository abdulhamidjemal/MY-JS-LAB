# Data Model

## Transaction
- id: unique string
- type: income or expense
- amount: positive number
- category: category name
- date: YYYY-MM-DD
- description: optional text
- createdAt: ISO timestamp

## Budget
- id: unique string
- category: category name
- limit: positive monthly amount

## Persistence
The application stores `{ version, transactions, budgets }` in localStorage under `abdi-expense-tracker-v1`.
