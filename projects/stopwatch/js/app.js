(() => {
  const watch = window.Stopwatch;

  function update() {
    window.StopwatchDisplay.render(watch.getElapsed());
  }

  function refresh() {
    window.StopwatchLaps.render();
    window.StopwatchLapStats.render();
    window.StopwatchControls.update();
  }

  document.getElementById("start-btn").addEventListener("click", () => {
    refresh();
  });

  document.getElementById("reset-btn").addEventListener("click", () => {
    refresh();
  });

  document.getElementById("lap-btn").addEventListener("click", () => {
    refresh();
  });

  document.getElementById("clear-laps-btn").addEventListener("click", () => {
    refresh();
  });

  document.addEventListener("visibilitychange", () => {
    update();
  });

  window.setInterval(update, 10);

  update();
  refresh();
})();
