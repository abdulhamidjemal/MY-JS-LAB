(() => {
  const startButton = document.getElementById("start-btn");
  const lapButton = document.getElementById("lap-btn");
  const resetButton = document.getElementById("reset-btn");
  const status = document.getElementById("status");

  const Controls = {
    update() {
      const watch = window.Stopwatch;

      startButton.textContent = watch.running ? "Pause" : "Start";
      lapButton.disabled = !watch.running;
      resetButton.disabled = watch.elapsed === 0 && !watch.running;

      status.textContent = watch.running
        ? "Stopwatch is running"
        : watch.elapsed > 0
          ? "Stopwatch paused"
          : "Ready to start";
    },

    toggle() {
      const watch = window.Stopwatch;

      if (watch.running) {
        watch.pause();
      } else {
        watch.start();
      }

      this.update();
    }
  };

  startButton.addEventListener("click", () => Controls.toggle());

  window.StopwatchControls = Controls;
})();
