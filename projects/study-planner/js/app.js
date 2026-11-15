document.addEventListener("DOMContentLoaded", () => {
  Planner.load();

  document.getElementById("today-date").textContent =
    new Intl.DateTimeFormat(undefined, {
      weekday: "long", year: "numeric", month: "long", day: "numeric"
    }).format(new Date());

  document.getElementById("subject-form").addEventListener("submit", event => {
    event.preventDefault();
    const input = document.getElementById("subject-name");
    Planner.addSubject(input.value);
    input.value = "";
  });

  document.getElementById("task-form").addEventListener("submit", event => {
    event.preventDefault();
    Planner.addTask({
      title: document.getElementById("task-title").value,
      subjectId: document.getElementById("task-subject").value,
      date: document.getElementById("task-date").value,
      priority: document.getElementById("task-priority").value,
      notes: document.getElementById("task-notes").value
    });
    event.target.reset();
  });

  document.getElementById("schedule-form").addEventListener("submit", event => {
    event.preventDefault();
    Planner.addSchedule({
      day: document.getElementById("schedule-day").value,
      time: document.getElementById("schedule-time").value,
      subject: document.getElementById("schedule-subject").value
    });
    event.target.reset();
  });

  ["task-search", "status-filter", "priority-filter", "sort-filter"].forEach(id => {
    document.getElementById(id).addEventListener(
      id === "task-search" ? "input" : "change",
      () => Planner.renderTasks()
    );
  });

  document.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.deleteSubject) Planner.deleteSubject(button.dataset.deleteSubject);
    if (button.dataset.toggleTask) Planner.toggleTask(button.dataset.toggleTask);
    if (button.dataset.editTask) Planner.editTask(button.dataset.editTask);
    if (button.dataset.deleteTask) Planner.deleteTask(button.dataset.deleteTask);
    if (button.dataset.deleteSession) Planner.deleteSchedule(button.dataset.deleteSession);
  });

  document.getElementById("export-btn").addEventListener("click", () => Planner.exportData());
  document.getElementById("import-btn").addEventListener("click", () =>
    document.getElementById("import-file").click()
  );
  document.getElementById("import-file").addEventListener("change", event =>
    Planner.importData(event.target.files[0])
  );

  document.getElementById("theme-btn").addEventListener("click", () => {
    const light = document.body.classList.toggle("light-theme");
    document.getElementById("theme-btn").textContent = light ? "☾" : "☀";
  });

  Planner.refresh();
});
