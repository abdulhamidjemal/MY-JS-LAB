(() => {
  const KEY = "abdi-typing-best";

  const Storage = {
    getBest() {
      try {
        const value = Number(localStorage.getItem(KEY));
        return Number.isFinite(value) && value > 0 ? value : 0;
      } catch {
        return 0;
      }
    },

    saveBest(score) {
      const value = Number(score);
      if (!Number.isFinite(value) || value < 0) return this.getBest();

      const current = this.getBest();

      if (value > current) {
        try {
          localStorage.setItem(KEY, String(value));
          return value;
        } catch {
          return current;
        }
      }

      return current;
    }
  };

  window.TypingStorage = Storage;
})();
