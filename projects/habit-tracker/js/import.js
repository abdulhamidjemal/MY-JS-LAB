window.HabitTracker = window.HabitTracker || {};

Object.assign(window.HabitTracker, {
  validateImport(data) {
    if (!data || typeof data !== "object" || !Array.isArray(data.habits)) {
      throw new Error("Invalid backup file.");
    }

    if (data.habits.length > 500) {
      throw new Error("Backup contains too many habits.");
    }

    return data.habits.map(item => {
      if (!item || typeof item !== "object") {
        throw new Error("Invalid habit entry.");
      }

      const name = String(item.name || "").trim();

      if (!name || name.length > 60) {
        throw new Error("A habit has an invalid name.");
      }

      const frequency = ["daily", "weekdays", "weekends"].includes(
        item.frequency
      ) ? item.frequency : "daily";

      const completedDates = Array.isArray(item.completedDates)
        ? item.completedDates.filter(date =>
            typeof date === "string" &&
            /^\d{4}-\d{2}-\d{2}$/.test(date)
          )
        : [];

      return {
        id: this.createId(),
        name,
        category: String(item.category || "Other").slice(0, 40),
        frequency,
        createdAt: new Date().toISOString(),
        completedDates: [...new Set(completedDates)].sort()
      };
    });
  },

  async importFile(file) {
    if (!file) return false;

    if (file.size > 2 * 1024 * 1024) {
      this.message("Backup file must be smaller than 2 MB.");
      return false;
    }

    try {
      const content = await file.text();
      const data = JSON.parse(content);
      const imported = this.validateImport(data);

      this.setHabits(imported);
      this.render();
      this.message(`${imported.length} habits imported.`);
      return true;
    } catch (error) {
      this.message(error.message || "Could not import backup.");
      return false;
    }
  }
});
