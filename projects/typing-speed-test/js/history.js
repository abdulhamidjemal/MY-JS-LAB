(() => {
  const KEY = "abdi-typing-history";

  const History = {
    getAll() {
      try {
        return JSON.parse(localStorage.getItem(KEY) || "[]");
      } catch {
        return [];
      }
    },

    add(metrics) {
      const records = this.getAll();

      records.push({
        wpm: metrics.wpm,
        accuracy: metrics.accuracy,
        errors: metrics.errors,
        date: new Date().toISOString()
      });

      try {
        localStorage.setItem(KEY, JSON.stringify(records.slice(-20)));
      } catch {
        // History is optional when browser storage is unavailable.
      }

      return this.getAll();
    }
  };

  window.TypingHistory = History;
})();
