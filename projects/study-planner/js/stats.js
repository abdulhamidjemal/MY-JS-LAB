Object.assign(Planner, {
  updateStats() {
    const total = this.state.tasks.length;
    const completed = this.state.tasks.filter(t => t.completed).length;
    const percent = total ? Math.round(completed / total * 100) : 0;

    document.getElementById("total-tasks").textContent = total;
    document.getElementById("completed-tasks").textContent = completed;
    document.getElementById("pending-tasks").textContent = total - completed;
    document.getElementById("total-subjects").textContent = this.state.subjects.length;
    document.getElementById("progress-label").textContent = percent + "%";
    document.getElementById("progress-bar").style.width = percent + "%";
  }
});
