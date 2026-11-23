(() => {
  const Stats = {
    update(metrics) {
      if (!metrics) return;
      const values = {
        wpm: String(metrics.wpm ?? 0),
        accuracy: `${metrics.accuracy ?? 100}%`,
        errors: String(metrics.errors ?? 0),
        progress: `${metrics.characters ?? 0} characters`
      };
      Object.entries(values).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
      });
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
