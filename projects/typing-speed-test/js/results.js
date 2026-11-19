(() => {
  const Results = {
    show(metrics) {
      document.getElementById("result").hidden = false;
      document.getElementById("result-wpm").textContent =
        `${metrics.wpm} WPM`;
      document.getElementById("result-accuracy").textContent =
        `${metrics.accuracy}%`;
      document.getElementById("result-errors").textContent =
        metrics.errors;
    },

    hide() {
      document.getElementById("result").hidden = true;
    }
  };

  window.TypingResults = Results;
})();
