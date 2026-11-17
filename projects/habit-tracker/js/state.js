window.HabitTracker = window.HabitTracker || {};

Object.assign(window.HabitTracker, {
  habits: [],

  load() {
    const saved = this.loadFromStorage();

    this.habits = saved
      .filter(habit => habit && typeof habit === "object")
      .map(habit => ({
        id: String(habit.id || this.createId()),
        name: String(habit.name || "Untitled habit"),
        category: String(habit.category || "Other"),
        frequency: ["daily", "weekdays", "weekends"].includes(habit.frequency)
          ? habit.frequency
          : "daily",
        createdAt: habit.createdAt || new Date().toISOString(),
        completedDates: Array.isArray(habit.completedDates)
          ? [...new Set(habit.completedDates.filter(date =>
              typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)
            ))]
          : []
      }));

    this.save();
    return this.habits;
  },

  getHabits() {
    return this.habits;
  },

  findHabit(id) {
    return this.habits.find(habit => habit.id === id);
  },

  save() {
    return this.saveToStorage(this.habits);
  },

  setHabits(habits) {
    this.habits = Array.isArray(habits) ? habits : [];
    this.save();
  }
});
