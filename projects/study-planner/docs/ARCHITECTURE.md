# Architecture

The application uses small JavaScript modules sharing the global Planner object.

- core.js: state, persistence and common utilities
- subjects.js: subject operations
- tasks.js: task operations and rendering
- filters.js: search, filtering and sorting
- schedule.js: weekly schedule
- stats.js: progress calculations
- export.js: JSON backup and restore
- app.js: application initialization and event handling
