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

for (const file of ["logic.js", "streaks.js"]) {
  const source = fs.readFileSync(
    path.join(__dirname, "../js", file),
    "utf8"
  );
  vm.runInContext(source, context);
}

const app = context.window.HabitTracker;

test("formatDate returns local YYYY-MM-DD", () => {
  assert.equal(app.formatDate(new Date(2026, 0, 5)), "2026-01-05");
});

test("addDays handles month boundaries", () => {
  assert.equal(app.addDays("2026-01-31", 1), "2026-02-01");
});

test("weekday schedule excludes weekends", () => {
  assert.equal(app.isScheduled("weekdays", "2026-11-16"), true);
  assert.equal(app.isScheduled("weekdays", "2026-11-15"), false);
});

test("weekend schedule includes Saturday and Sunday", () => {
  assert.equal(app.isScheduled("weekends", "2026-11-14"), true);
  assert.equal(app.isScheduled("weekends", "2026-11-16"), false);
});

test("daily schedule includes every day", () => {
  assert.equal(app.isScheduled("daily", "2026-11-15"), true);
});

test("escapeHTML protects special characters", () => {
  assert.equal(
    app.escapeHTML('<script>"test"</script>'),
    "&lt;script&gt;&quot;test&quot;&lt;/script&gt;"
  );
});

test("best streak counts consecutive completion dates", () => {
  const habit = {
    completedDates: [
      "2026-11-10",
      "2026-11-11",
      "2026-11-12",
      "2026-11-15"
    ]
  };

  assert.equal(app.calculateBestStreak(habit), 3);
});
