window.HabitTracker = window.HabitTracker || {};

Object.assign(window.HabitTracker, {
  createId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }

    return `habit-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  },

  today() {
    const date = new Date();
    return this.formatDate(date);
  },

  formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  },

  addDays(dateString, amount) {
    const [year, month, day] = dateString.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    date.setDate(date.getDate() + amount);
    return this.formatDate(date);
  },

  isScheduled(frequency, dateString) {
    const [year, month, day] = dateString.split("-").map(Number);
    const dayOfWeek = new Date(year, month - 1, day).getDay();

    if (frequency === "weekdays") {
      return dayOfWeek >= 1 && dayOfWeek <= 5;
    }

    if (frequency === "weekends") {
      return dayOfWeek === 0 || dayOfWeek === 6;
    }

    return true;
  },

  escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }
});
