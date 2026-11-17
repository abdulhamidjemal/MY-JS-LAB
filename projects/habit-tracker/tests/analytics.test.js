const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const context = {
  window: {},
  console,
  Date,
  Math,
  Set
};

vm.createContext(context);

for (const file of ["logic.js", "streaks.js", "analytics.js"]) {
  const source = fs.readFileSync(
    path.join(__dirname, "../js", file),
    "utf8"
  );
  vm.runInContext(source, context);
}

const app = context.window.HabitTracker;

app.habits = [
  {
    id: "one",
    name: "Read",
    category: "Learning",
    frequency: "daily",
    completedDates: ["2026-11-16", "2026-11-17"]
  },
  {
    id: "two",
    name: "Exercise",
    category: "Health",
    frequency: "weekdays",
    completedDates: ["2026-11-17"]
  },
  {
    id: "three",
    name: "Weekend review",
    category: "Learning",
    frequency: "weekends",
    completedDates: []
  }
];

test("daily analytics counts scheduled habits", () => {
  const result = app.getDailyAnalytics("2026-11-17");

  assert.equal(result.total, 2);
  assert.equal(result.completed, 2);
  assert.equal(result.remaining, 0);
  assert.equal(result.rate, 100);
});

test("daily analytics ignores habits not scheduled that day", () => {
  const result = app.getDailyAnalytics("2026-11-16");

  assert.equal(result.total, 2);
  assert.equal(result.completed, 1);
  assert.equal(result.remaining, 1);
  assert.equal(result.rate, 50);
});

test("daily analytics handles days with no scheduled habits", () => {
  app.habits = [
    {
      id: "weekdays",
      name: "Study",
      frequency: "weekdays",
      completedDates: []
    }
  ];

  const result = app.getDailyAnalytics("2026-11-15");

  assert.equal(result.total, 0);
  assert.equal(result.completed, 0);
  assert.equal(result.rate, 0);
});

test("weekly analytics returns seven calendar days", () => {
  app.habits = [
    {
      id: "daily",
      name: "Read",
      frequency: "daily",
      completedDates: []
    }
  ];

  const result = app.getWeeklyAnalytics();

  assert.equal(result.days.length, 7);
  assert.equal(result.total, 7);
  assert.equal(result.completed, 0);
  assert.equal(result.rate, 0);
});

test("best streak returns the strongest habit streak", () => {
  app.habits = [
    { completedDates: ["2026-11-10", "2026-11-11"] },
    { completedDates: ["2026-11-10", "2026-11-11", "2026-11-12"] }
  ];

  assert.equal(app.getBestStreak(), 3);
});
