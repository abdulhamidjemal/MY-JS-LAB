Object.assign(Planner, {
  exportData() {
    const file = new Blob(
      [JSON.stringify(this.state, null, 2)],
      { type: "application/json" }
    );
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "abdi-study-planner-backup.json";
    link.click();
    URL.revokeObjectURL(url);
  },

  async importData(file) {
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!data || !Array.isArray(data.subjects) ||
          !Array.isArray(data.tasks) || !Array.isArray(data.schedule)) {
        throw new Error("Invalid backup structure.");
      }
      if (!confirm("Restore this backup? Current planner data will be replaced.")) return;
      this.state.subjects = data.subjects;
      this.state.tasks = data.tasks;
      this.state.schedule = data.schedule;
      this.save();
      this.refresh();
      alert("Backup restored successfully.");
    } catch (error) {
      alert("Could not restore backup: " + error.message);
    }
  }
});
