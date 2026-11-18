(() => {
  const resetButton = document.getElementById("reset-btn");

  resetButton.addEventListener("click", () => {
    const watch = window.Stopwatch;

    watch.reset();
    window.StopwatchDisplay.render(0);
    window.StopwatchLaps.render();
    window.StopwatchControls.update();

    document.getElementById("status").textContent = "Stopwatch reset";
  });
})();
