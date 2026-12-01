(() => {
  const KEY = "abdi-typing-history";

  const validRecord = (record) =>
    record &&
    Number.isFinite(record.wpm) && record.wpm >= 0 &&
    Number.isFinite(record.accuracy) &&
    record.accuracy >= 0 && record.accuracy <= 100 &&
    Number.isFinite(record.errors) && record.errors >= 0 &&
    typeof record.date === "string" &&
    !Number.isNaN(Date.parse(record.date));

  const History = {
    getAll() {
      try {
        const records = JSON.parse(localStorage.getItem(KEY) || "[]");

        return Array.isArray(records)
          ? records.filter(validRecord).slice(-20)
          : [];
      } catch {
        return [];
      }
    },

    clear() {
      try {
        localStorage.removeItem(KEY);
        return true;
      } catch {
        return false;
      }
    },

    add(metrics) {
      if (
        !metrics ||
        !Number.isFinite(metrics.wpm) ||
        !Number.isFinite(metrics.accuracy) ||
        !Number.isFinite(metrics.errors)
      ) {
        return this.getAll();
      }

      const records = this.getAll();

      records.push({
        id: globalThis.crypto?.randomUUID?.() ||
          `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        wpm: Math.max(0, metrics.wpm),
        accuracy: Math.min(100, Math.max(0, metrics.accuracy)),
        errors: Math.max(0, metrics.errors),
        date: new Date().toISOString()
      });

      try {
        localStorage.setItem(KEY, JSON.stringify(records.slice(-20)));
      } catch {
        // History remains optional if storage is unavailable.
      }

      return this.getAll();
    }
  };

  window.TypingHistory = History;
})();
