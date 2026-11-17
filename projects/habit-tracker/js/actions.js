window.HabitTracker = window.HabitTracker || {};

Object.assign(window.HabitTracker, {
  addHabit(name, category, frequency) {
    const cleanName = String(name).trim();

    if (!cleanName) {
      this.message("Please enter a habit name.");
      return false;
    }

    this.habits.push({
      id: this.createId(),
      name: cleanName,
      category,
      frequency,
      createdAt: new Date().toISOString(),
      completedDates: []
    });

    this.save();
    this.render();
    this.message("Habit added successfully.");
    return true;
  },

  editHabit(id, newName) {
    const habit = this.findHabit(id);
    const cleanName = String(newName).trim();

    if (!habit || !cleanName) return false;

    habit.name = cleanName;
    this.save();
    this.render();
    this.message("Habit updated.");
    return true;
  },

  deleteHabit(id) {
    const previousLength = this.habits.length;
    this.habits = this.habits.filter(habit => habit.id !== id);

    if (this.habits.length === previousLength) return false;

    this.save();
    this.render();
    this.message("Habit deleted.");
    return true;
  },

  toggleHabit(id, date = this.today()) {
    const habit = this.findHabit(id);
    if (!habit) return false;

    const completed = new Set(habit.completedDates);

    if (completed.has(date)) {
      completed.delete(date);
    } else {
      completed.add(date);
    }

    habit.completedDates = [...completed].sort();
    this.save();
    this.render();
    return true;
  },

  message(text) {
    const feedback = document.getElementById("feedback");
    if (feedback) feedback.textContent = text;
  }
});
