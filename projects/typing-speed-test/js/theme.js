(() => {
  const KEY = "abdi-typing-theme";
  const button = document.getElementById("theme-toggle");

  const Theme = {
    apply(theme) {
      document.documentElement.dataset.theme = theme;

      if (button) {
        button.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
      }
    },

    toggle() {
      const current = document.documentElement.dataset.theme || "dark";
      const next = current === "dark" ? "light" : "dark";

      this.apply(next);

      try {
        localStorage.setItem(KEY, next);
      } catch {
        // Theme still works for this page session.
      }
    },

    init() {
      let saved = "dark";

      try {
        saved = localStorage.getItem(KEY) || "dark";
      } catch {
        // Use the default theme.
      }

      this.apply(saved);

      if (button) {
        button.addEventListener("click", () => this.toggle());
      }
    }
  };

  window.TypingTheme = Theme;
})();
