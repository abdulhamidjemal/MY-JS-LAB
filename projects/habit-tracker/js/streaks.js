window.HabitTracker = window.HabitTracker || {};

Object.assign(window.HabitTracker, {
  calculateCurrentStreak(habit) {
    const completed = new Set(habit.completedDates || []);
    const today = this.today();

    let cursor = completed.has(today)
      ? today
      : this.addDays(today, -1);

    if (!completed.has(cursor)) return 0;

    let streak = 0;

    while (completed.has(cursor)) {
      streak++;
      cursor = this.addDays(cursor, -1);
    }

    return streak;
  },

  calculateBestStreak(habit) {
    const dates = [...new Set(habit.completedDates || [])].sort();

    let best = 0;
    let current = 0;
    let previous = null;

    for (const date of dates) {
      if (previous && this.addDays(previous, 1) === date) {
        current++;
      } else {
        current = 1;
      }

      best = Math.max(best, current);
      previous = date;
    }

    return best;
  }
});
