Object.assign(Planner, {
  getVisibleTasks() {
    const query = document.getElementById("task-search").value.toLowerCase().trim();
    const status = document.getElementById("status-filter").value;
    const priority = document.getElementById("priority-filter").value;
    const sort = document.getElementById("sort-filter").value;

    const tasks = this.state.tasks.filter(task => {
      const subject = this.state.subjects.find(s => s.id === task.subjectId);
      const matchesText = task.title.toLowerCase().includes(query) ||
        (subject?.name || "").toLowerCase().includes(query);
      const matchesStatus = status === "all" ||
        (status === "completed" ? task.completed : !task.completed);
      const matchesPriority = priority === "all" || task.priority === priority;
      return matchesText && matchesStatus && matchesPriority;
    });

    const ranks = { high: 3, medium: 2, low: 1 };
    tasks.sort((a, b) => {
      if (sort === "priority") return ranks[b.priority] - ranks[a.priority];
      if (sort === "newest") return b.createdAt - a.createdAt;
      return a.date.localeCompare(b.date);
    });
    return tasks;
  }
});
