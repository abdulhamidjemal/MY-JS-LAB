window.HabitTracker = window.HabitTracker || {};

Object.assign(window.HabitTracker, {
  render() {
    const list = document.getElementById("habit-list");
    if (!list) return;

    const search = document.getElementById("habit-search")?.value || "";
    const category =
      document.getElementById("category-filter")?.value || "all";

    const filtered = this.getFilteredHabits(search, category);
    const today = this.today();
    const daily = this.getDailyAnalytics(today);

    const todayLabel = document.getElementById("today-label");
    if (todayLabel) {
      todayLabel.textContent = new Date().toLocaleDateString(undefined, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      });
    }

    document.getElementById("total-habits").textContent =
      this.habits.length;

    document.getElementById("completed-today").textContent =
      daily.completed;

    document.getElementById("completion-rate").textContent =
      `${daily.rate}%`;

    document.getElementById("best-streak").textContent =
      `${this.getBestStreak()} days`;

    document.getElementById("daily-progress-bar").style.width =
      `${daily.rate}%`;

    document.getElementById("daily-progress-text").textContent =
      `${daily.rate}% completed`;

    document.getElementById("habit-count").textContent =
      `${filtered.length} ${filtered.length === 1 ? "habit" : "habits"}`;

    if (!filtered.length) {
      list.innerHTML = `<p class="empty-state">${
        this.habits.length
          ? "No habits match your search."
          : "Your habits will appear here. Add your first habit above!"
      }</p>`;
      return;
    }

    list.innerHTML = filtered.map(habit => {
      const completed = habit.completedDates.includes(today);
      const streak = this.calculateCurrentStreak(habit);

      return `
        <article class="habit-item" data-id="${this.escapeHTML(habit.id)}">
          <div class="habit-info">
            <h3>${this.escapeHTML(habit.name)}</h3>
            <p class="muted">
              ${this.escapeHTML(habit.category)} ·
              ${this.escapeHTML(habit.frequency)}
            </p>
            <small class="muted">🔥 ${streak} day streak</small>
          </div>
          <div class="habit-actions">
            <button class="button ${completed ? "secondary" : "primary"}"
              data-action="toggle" data-id="${this.escapeHTML(habit.id)}">
              ${completed ? "Completed ✓" : "Mark done"}
            </button>
            <button class="button secondary"
              data-action="edit" data-id="${this.escapeHTML(habit.id)}">
              Edit
            </button>
            <button class="button secondary"
              data-action="delete" data-id="${this.escapeHTML(habit.id)}">
              Delete
            </button>
          </div>
        </article>
      `;
    }).join("");
  }
});
