window.HabitTracker = window.HabitTracker || {};

Object.assign(window.HabitTracker, {
  exportData() {
    const backup = {
      app: "Abdi_J Habit Tracker",
      version: 1,
      exportedAt: new Date().toISOString(),
      habits: this.habits
    };

    const blob = new Blob(
      [JSON.stringify(backup, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `abdi-habits-${this.today()}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
    this.message("Backup downloaded.");
  }
});
