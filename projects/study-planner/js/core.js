window.Planner = {
  state: { subjects: [], tasks: [], schedule: [] },

  load() {
    try {
      const saved = JSON.parse(localStorage.getItem("abdiStudyPlanner"));
      if (saved && typeof saved === "object") {
        this.state.subjects = Array.isArray(saved.subjects) ? saved.subjects : [];
        this.state.tasks = Array.isArray(saved.tasks) ? saved.tasks : [];
        this.state.schedule = Array.isArray(saved.schedule) ? saved.schedule : [];
      }
    } catch (error) {
      console.warn("Saved planner data could not be loaded.", error);
    }
  },

  save() {
    localStorage.setItem("abdiStudyPlanner", JSON.stringify(this.state));
  },

  id() {
    return crypto.randomUUID ? crypto.randomUUID() :
      Date.now().toString(36) + Math.random().toString(36).slice(2);
  },

  escape(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;",
      '"': "&quot;", "'": "&#39;"
    })[char]);
  },

  refresh() {
    this.renderSubjects();
    this.renderTasks();
    this.renderSchedule();
    this.updateStats();
  }
};
