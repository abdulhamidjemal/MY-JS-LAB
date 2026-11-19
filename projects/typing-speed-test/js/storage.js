(() => {
  const KEY = "abdi-typing-best";

  const Storage = {
    getBest() {
      try {
        return Number(localStorage.getItem(KEY)) || 0;
      } catch {
        return 0;
      }
    },

    saveBest(score) {
      const current = this.getBest();

      if (score > current) {
        try {
          localStorage.setItem(KEY, String(score));
        } catch {
          return current;
        }

        return score;
      }

      return current;
    }
  };

  window.TypingStorage = Storage;
})();
