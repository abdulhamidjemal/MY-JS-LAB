window.HabitTracker = window.HabitTracker || {};

Object.assign(window.HabitTracker, {
  storageKey: "abdi-j-habit-tracker-v1",

  loadFromStorage() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (!saved) return [];

      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error("Unable to load saved habits:", error);
      return [];
    }
  },

  saveToStorage(habits) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(habits));
      return true;
    } catch (error) {
      console.error("Unable to save habits:", error);
      return false;
    }
  }
});
