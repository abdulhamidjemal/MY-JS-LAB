Object.assign(Planner, {
  addTask(data) {
    if (!data.title.trim() || !data.subjectId || !data.date) return;
    this.state.tasks.push({
      id: this.id(), title: data.title.trim(),
      subjectId: data.subjectId, date: data.date,
      priority: data.priority, notes: data.notes.trim(),
      completed: false, createdAt: Date.now()
    });
    this.save();
    this.refresh();
  },

  toggleTask(id) {
    const task = this.state.tasks.find(t => t.id === id);
    if (!task) return;
    task.completed = !task.completed;
    this.save();
    this.refresh();
  },

  editTask(id) {
    const task = this.state.tasks.find(t => t.id === id);
    if (!task) return;
    const title = prompt("Edit task title:", task.title);
    if (title === null) return;
    if (!title.trim()) return alert("Task title cannot be empty.");
    task.title = title.trim();
    this.save();
    this.refresh();
  },

  deleteTask(id) {
    if (!confirm("Delete this task?")) return;
    this.state.tasks = this.state.tasks.filter(t => t.id !== id);
    this.save();
    this.refresh();
  },

  renderTasks() {
    const list = document.getElementById("task-list");
    const tasks = this.getVisibleTasks();
    document.getElementById("task-count").textContent = `${tasks.length} tasks`;

    list.innerHTML = tasks.length ? tasks.map(task => {
      const subject = this.state.subjects.find(s => s.id === task.subjectId);
      return `
        <article class="task-item ${task.completed ? "completed" : ""}">
          <div class="task-info">
            <strong>${this.escape(task.title)}</strong>
            <p>${this.escape(subject?.name || "Unknown subject")} · Due ${this.escape(task.date)}</p>
            ${task.notes ? `<p>${this.escape(task.notes)}</p>` : ""}
            <span class="priority ${task.priority}">${this.escape(task.priority)}</span>
          </div>
          <div class="task-actions">
            <button class="small-btn" data-toggle-task="${task.id}">${task.completed ? "Undo" : "Done"}</button>
            <button class="small-btn" data-edit-task="${task.id}">Edit</button>
            <button class="small-btn danger" data-delete-task="${task.id}">Delete</button>
          </div>
        </article>`;
    }).join("") : '<p class="empty-state">No tasks match your selection.</p>';
  }
});
