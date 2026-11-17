# Abdi_J Habit Tracker

A responsive habit tracking application built with HTML, CSS and vanilla
JavaScript.

## Features

- Create, edit and delete habits.
- Choose daily, weekday or weekend schedules.
- Track daily completion.
- Calculate current and best streaks.
- View daily and weekly analytics.
- Search and filter habits.
- Switch between dark and light themes.
- Export and import JSON backups.
- Save data in browser local storage.

## Project structure

```text
habit-tracker/
├── assets/
├── css/
├── docs/
├── js/
├── tests/
├── favicon.svg
├── index.html
└── README.md
```

## Run locally

Open `index.html` in a modern browser.

Alternatively, from this directory run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Run tests

Requires Node.js:

```bash
node --test tests/*.test.js
```

## Data and privacy

Habit data is stored locally in the browser.
Use the JSON export feature to keep a separate backup.

## Technologies

- HTML5
- CSS3
- JavaScript
- Browser Local Storage
- Node.js built-in test runner

## Author

**Abdi_J**

Built as a JavaScript practice project.
