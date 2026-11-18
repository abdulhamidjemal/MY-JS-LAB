const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function createWatch() {
  let now = 1000;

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

test("stopwatch starts successfully", () => {
  const { watch } = createWatch();

  assert.equal(watch.start(), true);
  assert.equal(watch.running, true);
});

test("stopwatch does not start twice", () => {
  const { watch } = createWatch();

  watch.start();

  assert.equal(watch.start(), false);
});

test("stopwatch measures elapsed time", () => {
  const { watch, advance } = createWatch();

  watch.start();
  advance(5000);

  assert.equal(watch.getElapsed(), 5000);
});

test("pause preserves elapsed time", () => {
  const { watch, advance } = createWatch();

  watch.start();
  advance(2500);
  watch.pause();

  assert.equal(watch.running, false);
  assert.equal(watch.getElapsed(), 2500);
});

test("resume continues from previous elapsed time", () => {
  const { watch, advance } = createWatch();

  watch.start();
  advance(2000);
  watch.pause();

  advance(1000);
  watch.start();
  advance(3000);

  assert.equal(watch.getElapsed(), 5000);
});
