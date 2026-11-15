Object.assign(Planner, {
  addSchedule(data) {
    this.state.schedule.push({
      id: this.id(), day: data.day,
      time: data.time, subject: data.subject.trim()
    });
    this.state.schedule.sort((a, b) =>
      ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].indexOf(a.day) -
      ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].indexOf(b.day) ||
      a.time.localeCompare(b.time));
    this.save();
    this.renderSchedule();
  },

  deleteSchedule(id) {
    this.state.schedule = this.state.schedule.filter(s => s.id !== id);
    this.save();
    this.renderSchedule();
  },

  renderSchedule() {
    const list = document.getElementById("schedule-list");
    list.innerHTML = this.state.schedule.length
      ? this.state.schedule.map(s => `
        <div class="schedule-item">
          <div class="schedule-info">
            <strong>${this.escape(s.day)} · ${this.escape(s.time)}</strong>
            <p>${this.escape(s.subject)}</p>
          </div>
          <button class="small-btn danger" data-delete-session="${s.id}">Remove</button>
        </div>`).join("")
      : '<p class="empty-state">Your weekly schedule is empty.</p>';
  }
});
