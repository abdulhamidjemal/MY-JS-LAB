(() => {
  document.addEventListener("keydown", event => {
    if (
      event.target.matches("input, textarea, select") ||
      event.ctrlKey || event.altKey || event.metaKey
    ) return;

    const key = event.key.toLowerCase();

    if (event.code === "Space") {
      event.preventDefault();
      window.StopwatchControls.toggle();
    }

    if (key === "l" && window.Stopwatch.running) {
      window.Stopwatch.addLap();
      window.StopwatchLaps.render();
      window.StopwatchLapStats.render();
    }

    if (key === "r") {
      window.Stopwatch.reset();
      window.StopwatchDisplay.render(0);
      window.StopwatchLaps.render();
      window.StopwatchLapStats.render();
      window.StopwatchLapStats.render();
      window.StopwatchControls.update();
    }
  });
})();
