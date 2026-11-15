Object.assign(Planner, {
  addSubject(name) {
    name = name.trim();
    if (!name) return;
    if (this.state.subjects.some(s => s.name.toLowerCase() === name.toLowerCase())) {
      alert("This subject already exists.");
      return;
    }
    this.state.subjects.push({ id: this.id(), name });
    this.save();
    this.refresh();
  },

  deleteSubject(id) {
    const used = this.state.tasks.some(task => task.subjectId === id);
    if (used && !confirm("This subject has tasks. Delete it and its tasks?")) return;
    if (!used && !confirm("Delete this subject?")) return;
    this.state.subjects = this.state.subjects.filter(s => s.id !== id);
    this.state.tasks = this.state.tasks.filter(t => t.subjectId !== id);
    this.save();
    this.refresh();
  },

  renderSubjects() {
    const list = document.getElementById("subject-list");
    const select = document.getElementById("task-subject");
    list.innerHTML = this.state.subjects.length
      ? this.state.subjects.map(s => `
        <div class="subject-item">
          <span>${this.escape(s.name)}</span>
          <button class="small-btn danger" data-delete-subject="${s.id}" aria-label="Delete ${this.escape(s.name)}">Delete</button>
        </div>`).join("")
      : '<p class="empty-state">No subjects yet. Add your first subject.</p>';

    select.innerHTML = '<option value="">Select a subject</option>' +
      this.state.subjects.map(s =>
        `<option value="${s.id}">${this.escape(s.name)}</option>`).join("");
  }
});
