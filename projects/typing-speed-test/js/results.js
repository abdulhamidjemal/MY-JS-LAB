(() => {
  const Results = {
    show(metrics) {
      if (!metrics) return;

      const result = document.getElementById("result");
      if (!result) return;

      result.hidden = false;

      const values = {
        "result-wpm": `${metrics.wpm ?? 0} WPM`,
        "result-accuracy": `${metrics.accuracy ?? 100}%`,
        "result-errors": String(metrics.errors ?? 0)
      };

      Object.entries(values).forEach(([id, value]) => {
        const element = document.getElementById(id);

        if (element) {
          element.textContent = value;
        }
      });
    },

    hide() {
      const result = document.getElementById("result");

      if (result) {
        result.hidden = true;
      }
    }
  };

  window.TypingResults = Results;
})();
