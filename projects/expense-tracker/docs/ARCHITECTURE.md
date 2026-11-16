# Architecture

- `core.js`: shared state, formatting, date and safe text helpers.
- `storage.js`: localStorage loading and saving.
- `transactions.js`: transaction validation, filtering and rendering.
- `budgets.js`: category budgets and monthly spending progress.
- `analytics.js`: monthly totals and category chart.
- `export.js`: CSV export and JSON backup/restore.
- `app.js`: DOM events and application startup.
- `css/`: design tokens, layout, components and responsive rules.

Scripts load in dependency order using deferred script tags.
