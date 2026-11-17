window.HabitTracker = window.HabitTracker || {};

Object.assign(window.HabitTracker, {
  getDailyAnalytics(date = this.today()) {
    const scheduled = this.habits.filter(habit =>
      this.isScheduled(habit.frequency, date)
    );

    const completed = scheduled.filter(habit =>
      (habit.completedDates || []).includes(date)
    );

    const total = scheduled.length;
    const done = completed.length;

    return {
      total,
      completed: done,
      remaining: total - done,
      rate: total ? Math.round((done / total) * 100) : 0
    };
  },

  getWeeklyAnalytics() {
    const today = this.today();
    const [year, month, day] = today.split("-").map(Number);
    const current = new Date(year, month - 1, day);
    const dayOfWeek = current.getDay();
    const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const monday = this.addDays(today, mondayOffset);

    const days = [];

    for (let index = 0; index < 7; index++) {
      const date = this.addDays(monday, index);
      const analytics = this.getDailyAnalytics(date);

      days.push({
        date,
        ...analytics
      });
    }

    const total = days.reduce((sum, dayData) => sum + dayData.total, 0);
    const completed = days.reduce(
      (sum, dayData) => sum + dayData.completed,
      0
    );

    return {
      days,
      total,
      completed,
      rate: total ? Math.round((completed / total) * 100) : 0
    };
  },

  getBestStreak() {
    return this.habits.reduce(
      (best, habit) => Math.max(best, this.calculateBestStreak(habit)),
      0
    );
  }
});
