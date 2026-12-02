const projects = [
  {
    name: "Calculator",
    icon: "🧮",
    description: "Perform mathematical operations with an interactive calculator.",
    level: "beginner",
    path: "projects/calculator/"
  },
  {
    name: "Digital Clock",
    icon: "🕒",
    description: "Display live time using the JavaScript Date object.",
    level: "beginner",
    path: "projects/digital-clock/"
  },
  {
    name: "Guess the Number",
    icon: "🎯",
    description: "Find the hidden number using clues and logical thinking.",
    level: "beginner",
    path: "projects/guess-number/"
  },
  {
    name: "Temperature Converter",
    icon: "🌡️",
    description: "Convert temperatures between Celsius and Fahrenheit.",
    level: "beginner",
    path: "projects/temperature-converter/"
  },
  {
    name: "Stopwatch",
    icon: "⏱️",
    description: "Measure elapsed time and record lap times.",
    level: "beginner",
    path: "projects/stopwatch/"
  },
  {
    name: "Random Quote Generator",
    icon: "💬",
    description: "Discover and display inspirational quotes.",
    level: "beginner",
    path: "projects/random-quote-generator/"
  },
  {
    name: "Pomodoro Focus Timer",
    icon: "⏳",
    description: "Manage focus sessions, breaks and productivity.",
    level: "beginner",
    path: "projects/pomodoro-timer/"
  },
  {
    name: "Habit Tracker",
    icon: "✅",
    description: "Build better routines and track daily habit progress.",
    level: "intermediate",
    path: "projects/habit-tracker/"
  },
  {
    name: "Student Study Planner",
    icon: "📚",
    description: "Organize subjects, tasks, deadlines and study progress.",
    level: "intermediate",
    path: "projects/study-planner/"
  },
  {
    name: "Expense Tracker",
    icon: "💰",
    description: "Track income, expenses and personal budgets.",
    level: "intermediate",
    path: "projects/expense-tracker/"
  },
  {
    name: "Typing Speed Test",
    icon: "⌨️",
    description: "Measure typing speed, accuracy and typing performance.",
    level: "intermediate",
    path: "projects/typing-speed-test/"
  },
  {
    name: "Reaction Time Tester",
    icon: "⚡",
    description: "Test reaction speed and review your results.",
    level: "beginner",
    path: "projects/reaction-time-tester/"
  }
];

const projectGrid = document.getElementById("project-grid");
const projectCount = document.getElementById("project-count");
const projectTotal = document.querySelector(".project-total");
const emptyMessage = document.getElementById("empty-message");
const currentYear = document.getElementById("current-year");
const searchInput = document.getElementById("project-search");
const clearSearchButton = document.getElementById("clear-search");
const sortSelect = document.getElementById("project-sort");
const resetProjectsButton = document.getElementById("reset-projects");
const clearSearchButton = document.getElementById("clear-search");
const sortSelect = document.getElementById("project-sort");
const filterButtons = document.querySelectorAll(".filter-btn");

let activeCategory = "all";

function renderProjects(projectList) {
  if (!projectGrid) return;

  projectGrid.innerHTML = "";

  projectList.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const icon = document.createElement("div");
    icon.className = "project-icon";
    icon.textContent = project.icon;
    icon.setAttribute("aria-hidden", "true");

    const title = document.createElement("h3");
    title.textContent = project.name;

    const description = document.createElement("p");
    description.textContent = project.description;

    const meta = document.createElement("div");
    meta.className = "project-meta";

    const category = document.createElement("span");
    category.textContent = "JAVASCRIPT";

    const level = document.createElement("span");
    level.textContent = project.level.toUpperCase();

    meta.append(category, level);
    card.append(icon, title, description, meta);

    const link = document.createElement("a");
    link.className = "project-link";
    link.href = project.path;
    link.textContent = "Open Project ↗";
    link.setAttribute("aria-label", `Open ${project.name}`);

    card.appendChild(link);
    projectGrid.appendChild(card);
  });

  if (projectCount) {
    projectCount.textContent = projects.length;
  }

  if (projectTotal) {
    projectTotal.textContent =
      `${projectList.length} OF ${projects.length} PROJECTS`;
  }

  if (emptyMessage) {
    emptyMessage.hidden = projectList.length !== 0;
  }
}

function updateCategoryCounts() {
  filterButtons.forEach((button) => {
    const category = button.dataset.category || "all";
    const count = category === "all"
      ? projects.length
      : projects.filter((project) => project.level === category).length;

    const label = category === "all"
      ? "All Projects"
      : category.charAt(0).toUpperCase() + category.slice(1);

    button.textContent = `${label} (${count})`;
  });
}

function updateCategoryCounts() {
  filterButtons.forEach((button) => {
    const category = button.dataset.category || "all";
    const count = category === "all"
      ? projects.length
      : projects.filter((project) => project.category === category).length;
    const label = button.dataset.label || button.textContent.replace(/\\s*\\(\\d+\\)$/, "");
    button.dataset.label = label;
    button.textContent = `${label} (${count})`;
  });
}

function filterProjects() {
  const searchTerm = searchInput
    ? searchInput.value.trim().toLowerCase()
    : "";

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      activeCategory === "all" ||
      project.level === activeCategory;

    const searchableText =
      `${project.name} ${project.description} ${project.level}`
        .toLowerCase();

    const matchesSearch = searchableText.includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  const sortMode = sortSelect ? sortSelect.value : "default";

  if (sortMode === "name-asc") {
    filteredProjects.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortMode === "name-desc") {
    filteredProjects.sort((a, b) => b.name.localeCompare(a.name));
  } else if (sortMode === "level") {
    const order = { beginner: 1, intermediate: 2, advanced: 3 };
    filteredProjects.sort((a, b) => order[a.level] - order[b.level]);
  }

  const sortMode = sortSelect ? sortSelect.value : "default";
  const difficultyOrder = { beginner: 1, intermediate: 2, advanced: 3 };

  if (sortMode === "az") {
    filteredProjects.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortMode === "za") {
    filteredProjects.sort((a, b) => b.title.localeCompare(a.title));
  } else if (sortMode === "difficulty") {
    filteredProjects.sort((a, b) =>
      (difficultyOrder[a.category] || 99) - (difficultyOrder[b.category] || 99)
    );
  }

  renderProjects(filteredProjects);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category || "all";

    filterButtons.forEach((item) => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    filterButtons.forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });
    filterProjects();
  });
});

if (searchInput) {
  searchInput.addEventListener("input", filterProjects);
}

if (sortSelect) {
  sortSelect.addEventListener("change", filterProjects);
}

if (resetProjectsButton) {
  resetProjectsButton.addEventListener("click", () => {
    if (searchInput) searchInput.value = "";
    if (sortSelect) sortSelect.value = "default";
    activeCategory = "all";

    filterButtons.forEach((button) => {
      const isAll = (button.dataset.category || "all") === "all";
      button.classList.toggle("active", isAll);
      button.setAttribute("aria-pressed", String(isAll));
    });

    filterProjects();
  });
}

if (clearSearchButton) {
  clearSearchButton.addEventListener("click", () => {
    searchInput.value = "";
    filterProjects();
    searchInput.focus();
  });
}

if (sortSelect) {
  sortSelect.addEventListener("change", filterProjects);
}

if (clearSearchButton) {
  clearSearchButton.addEventListener("click", () => {
    searchInput.value = "";
    filterProjects();
    searchInput.focus();
  });
}

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

updateCategoryCounts();
updateCategoryCounts();
renderProjects(projects);
