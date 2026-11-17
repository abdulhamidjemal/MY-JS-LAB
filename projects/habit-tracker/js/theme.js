window.HabitTracker = window.HabitTracker || {};

Object.assign(window.HabitTracker, {
  applyTheme(theme) {
    const selected = theme === "light" ? "light" : "dark";

    document.documentElement.dataset.theme = selected;

    const button = document.getElementById("theme-toggle");
    if (button) {
      button.textContent = selected === "dark" ? "☀️" : "🌙";
      button.setAttribute(
        "aria-label",
        `Switch to ${selected === "dark" ? "light" : "dark"} theme`
      );
    }

    try {
      localStorage.setItem("abdi-j-habit-theme", selected);
    } catch (error) {
      console.warn("Theme preference could not be saved.", error);
    }
  },

  toggleTheme() {
    const current =
      document.documentElement.dataset.theme || "dark";

    this.applyTheme(current === "dark" ? "light" : "dark");
  },

  initializeTheme() {
    let saved = "dark";

    try {
      saved = localStorage.getItem("abdi-j-habit-theme") || "dark";
    } catch (error) {
      console.warn("Theme preference could not be loaded.", error);
    }

    this.applyTheme(saved);
  }
});
