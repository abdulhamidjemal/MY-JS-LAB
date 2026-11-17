# Application Architecture

The application uses vanilla HTML, CSS and JavaScript.

## Main files

- `index.html` — page structure and script loading order.
- `css/tokens.css` — theme variables and base styles.
- `css/layout.css` — dashboard layout.
- `css/components.css` — buttons, inputs, cards and components.
- `css/responsive.css` — responsive screen adjustments.

## JavaScript modules

- `logic.js` — IDs, dates, schedules and HTML escaping.
- `storage.js` — browser local storage operations.
- `state.js` — application data and habit lookup.
- `actions.js` — create, edit, delete and completion actions.
- `streaks.js` — current and best streak calculations.
- `analytics.js` — daily and weekly statistics.
- `filters.js` — search and category filtering.
- `render.js` — dashboard and habit-list rendering.
- `theme.js` — dark and light theme handling.
- `export.js` — JSON backup generation.
- `import.js` — JSON backup validation and importing.
- `app.js` — browser event handling and initialization.

## Data flow

1. The browser loads the HTML and JavaScript modules.
2. The application loads saved habits from local storage.
3. State functions provide access to habit data.
4. User actions update the application state.
5. Updated data is saved to local storage.
6. Rendering functions refresh the dashboard.

## Storage model

Each habit contains:

- `id`
- `name`
- `category`
- `frequency`
- `createdAt`
- `completedDates`

Completion dates use the `YYYY-MM-DD` format.

## Design principles

- No frontend framework is required.
- Modules are separated by responsibility.
- Browser storage keeps the project self-contained.
- Imported data is validated before replacing existing data.
