(() => {
  const button = document.getElementById("theme-toggle");
  const root = document.documentElement;

  const Theme = {
    apply(theme) {
      root.dataset.theme = theme;
      button.textContent = theme === "dark" ? "☀️" : "🌙";
      button.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    },

    init() {
      let saved = "dark";

      try {
        saved = localStorage.getItem("stopwatch-theme") || "dark";
      } catch {
        saved = "dark";
      }

      this.apply(saved === "light" ? "light" : "dark");
    },

    toggle() {
      const next = root.dataset.theme === "dark" ? "light" : "dark";

      this.apply(next);

      try {
        localStorage.setItem("stopwatch-theme", next);
      } catch {
        // Theme still works for this session.
      }
    }
  };

  button.addEventListener("click", () => Theme.toggle());
  Theme.init();

  window.StopwatchTheme = Theme;
})();
