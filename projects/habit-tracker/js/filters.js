window.HabitTracker = window.HabitTracker || {};

Object.assign(window.HabitTracker, {
  getFilteredHabits(search = "", category = "all") {
    const query = String(search).trim().toLowerCase();

    return this.habits.filter(habit => {
      const matchesSearch = habit.name.toLowerCase().includes(query);
      const matchesCategory =
        category === "all" || habit.category === category;

      return matchesSearch && matchesCategory;
    });
  }
});
