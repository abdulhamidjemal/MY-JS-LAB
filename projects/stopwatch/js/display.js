(() => {
  const Display = {
    element: document.getElementById("display"),

    render(milliseconds) {
      this.element.textContent =
        window.Stopwatch.formatTime(milliseconds);
    }
  };

  window.StopwatchDisplay = Display;
})();
