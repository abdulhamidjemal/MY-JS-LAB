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

      const feedback = document.getElementById("result-feedback");
      if (feedback) {
        const accuracy = Number(metrics.accuracy ?? 100);

        if (accuracy >= 98) {
          feedback.textContent = "Excellent accuracy! Keep up the consistent work.";
        } else if (accuracy >= 90) {
          feedback.textContent = "Good accuracy! Keep practicing at a comfortable pace.";
        } else {
          feedback.textContent = "Focus on accuracy first. Speed can improve with practice.";
        }
      }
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
