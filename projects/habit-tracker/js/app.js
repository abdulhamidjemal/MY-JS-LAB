document.addEventListener("DOMContentLoaded", () => {
  const app = window.HabitTracker;

  app.load();
  app.initializeTheme();
  app.render();

  document.getElementById("habit-form").addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("habit-name");
    const category = document.getElementById("habit-category").value;
    const frequency = document.getElementById("habit-frequency").value;

    if (app.addHabit(name.value, category, frequency)) {
      name.value = "";
      name.focus();
    }
  });

  document.getElementById("habit-search").addEventListener("input", () => {
    app.render();
  });

  document.getElementById("category-filter").addEventListener("change", () => {
    app.render();
  });

  document.getElementById("habit-list").addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const { action, id } = button.dataset;
    const habit = app.findHabit(id);

    if (action === "toggle") {
      app.toggleHabit(id);
    }

    if (action === "edit" && habit) {
      const updatedName = prompt("Enter the new habit name:", habit.name);

      if (updatedName !== null) {
        app.editHabit(id, updatedName);
      }
    }

    if (action === "delete" && habit) {
      if (confirm(`Delete "${habit.name}"?`)) {
        app.deleteHabit(id);
      }
    }
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    app.toggleTheme();
  });

  document.getElementById("export-data").addEventListener("click", () => {
    app.exportData();
  });

  document.getElementById("backup-data").addEventListener("click", () => {
    app.exportData();
  });

  document.getElementById("import-data").addEventListener("change", async event => {
    const file = event.target.files[0];

    if (file) await app.importFile(file);

    event.target.value = "";
  });
});
