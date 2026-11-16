# Abdi_J Expense Tracker

A responsive personal finance dashboard built with vanilla HTML, CSS and JavaScript.

## Features
- Record income and expenses
- Monthly income, expense, balance and savings summaries
- Category budgets and spending progress
- Expense breakdown chart
- Search, category/type filtering and sorting
- CSV export and JSON backup/restore
- Persistent browser storage
- Dark and light themes
- Responsive layout

## Run locally
Open `index.html` in a browser, or serve the repository root:

```bash
npx serve .
```

Then visit `/projects/expense-tracker/`.

## Storage and privacy
Transactions and budgets are stored in the browser's localStorage. They are not automatically sent to a server. Export a JSON backup before clearing browser data or changing devices.

## Currency
The initial display currency is USD. Change `currency` in `js/core.js` to a supported ISO 4217 currency code if needed.

## Technology
HTML5, CSS3 and vanilla JavaScript. No external libraries or build step.
