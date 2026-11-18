const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function createWatch() {
  let now = 0;

  const context = {
    window: {},
    performance: {
      now: () => now
    }
  };

  vm.runInNewContext(
    fs.readFileSync("js/stopwatch.js", "utf8"),
    context
  );

  return {
    watch: context.window.Stopwatch,
    advance: milliseconds => {
      now += milliseconds;
    }
  };
}

test("formats zero time correctly", () => {
  const { watch } = createWatch();

  assert.equal(watch.formatTime(0), "00:00:00.00");
});

test("formats hours, minutes and seconds", () => {
  const { watch } = createWatch();

  assert.equal(watch.formatTime(3661123), "01:01:01.12");
});

test("formats negative values safely", () => {
  const { watch } = createWatch();

  assert.equal(watch.formatTime(-500), "00:00:00.00");
});

test("records lap durations and total times", () => {
  const { watch, advance } = createWatch();

  watch.start();
  advance(3000);

  const first = watch.addLap();

  advance(2000);
  const second = watch.addLap();

  assert.equal(first.duration, 3000);
  assert.equal(second.duration, 2000);
  assert.equal(second.total, 5000);
});

test("does not record laps when paused", () => {
  const { watch } = createWatch();

  assert.equal(watch.addLap(), null);
});

test("reset clears elapsed time and laps", () => {
  const { watch, advance } = createWatch();

  watch.start();
  advance(4000);
  watch.addLap();
  watch.reset();

  assert.equal(watch.getElapsed(), 0);
  assert.equal(watch.laps.length, 0);
  assert.equal(watch.running, false);
});
