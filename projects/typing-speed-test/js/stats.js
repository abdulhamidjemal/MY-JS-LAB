(() => {
  const Stats = {
    update(metrics) {
      document.getElementById("wpm").textContent = metrics.wpm;
      document.getElementById("accuracy").textContent =
        `${metrics.accuracy}%`;
      document.getElementById("errors").textContent = metrics.errors;
      document.getElementById("progress").textContent =
        `${metrics.characters} characters`;
    },

    reset() {
      this.update({
        wpm: 0,
        accuracy: 100,
        errors: 0,
        characters: 0
      });
    }
  };

  window.TypingStats = Stats;
})();
