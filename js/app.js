const projects = [
  {
    name: "Habit Tracker",
    icon: "✅",
    description: "Build better routines, track daily completion and review habit streaks.",
    level: "intermediate",
    path: "projects/habit-tracker/"
  },  { name: "Guess the Number", icon: "🎯", description: "Find the hidden number using clues and logic.", level: "beginner", path: "projects/guess-number/" },

  { name: "Stopwatch", icon: "⏱️", description: "Measure elapsed time and record lap times.", level: "beginner", path: "projects/stopwatch/" },

  { name: "Weather App", icon: "🌤️", description: "Explore weather information and practice working with APIs.", level: "intermediate" },
  { name: "Temperature Converter", icon: "🌡️", description: "Convert temperatures between Celsius and Fahrenheit.", level: "beginner", path: "projects/temperature-converter/" },
  { name: "Calculator", icon: "🧮", description: "Perform mathematical operations using JavaScript.", level: "beginner", path: "projects/calculator/" },
  { name: "Digital Clock", icon: "🕒", description: "Display live time using the JavaScript Date object.", level: "beginner", path: "projects/digital-clock/" },
  { name: "Todo App", icon: "📝", description: "Create and manage daily tasks interactively.", level: "intermediate" },
  { name: "Random Quote Generator", icon: "💬", description: "Generate and display random inspirational quotes.", level: "beginner" },
  { name: "BMI Calculator", icon: "📊", description: "Practice input handling and mathematical calculations.", level: "beginner" },
  { name: "Quiz App", icon: "❓", description: "Build an interactive multiple-choice quiz.", level: "intermediate" },
  { name: "Student Management", icon: "🎓", description: "Manage student records using arrays and objects.", level: "intermediate" },
  { name: "Expense Tracker", icon: "💰", description: "Manage income, expenses, budgets and financial insights.", level: "intermediate", path: "projects/expense-tracker/" },
  { name: "Memory Card Game", icon: "🃏", description: "Practice events, arrays, and game logic.", level: "intermediate" },
  { name: "GitHub Profile Finder", icon: "🐙", description: "Explore profile data using the GitHub API.", level: "advanced" },
  {
    name: "Random Quote Generator",
    icon: "💬",
    description: "Discover, save and share inspiring quotes.",
    level: "beginner",
    path: "projects/random-quote-generator/"
  },
  {
    name: "Student Study Planner",
    icon: "📚",
    description: "Organize subjects, assignments, deadlines and study progress.",
    level: "intermediate",
    path: "projects/study-planner/"
  },
  {
    name: "Pomodoro Focus Timer",
    icon: "⏳",
    description: "Manage focus sessions, breaks and productivity.",
    level: "beginner",
    path: "projects/pomodoro-timer/"
  }
];

const projectGrid = document.getElementById("project-grid");
const projectCount = document.getElementById("project-count");
const currentYear = document.getElementById("current-year");
const searchInput = document.getElementById("project-search");
const filterButtons = document.querySelectorAll(".filter-btn");

let activeCategory = "all";

function renderProjects(projectList) {
  projectGrid.innerHTML = "";

  projectList.forEach(project => {
    const card = document.createElement("article");
    card.className = "project-card";

    const icon = document.createElement("div");
    icon.className = "project-icon";
    icon.textContent = project.icon;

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

    if (project.path) {
      const link = document.createElement("a");
      link.className = "project-link";
      link.href = project.path;
      link.textContent = "Open Project ↗";
      card.appendChild(link);
    }

    projectGrid.appendChild(card);
  });

  projectCount.textContent = projects.length;
  document.querySelector(".project-total").textContent =
    `${projectList.length} PROJECTS`;
  document.getElementById("empty-message").hidden = projectList.length !== 0;
}

function filterProjects() {
  const searchTerm = searchInput.value.trim().toLowerCase();

  const filteredProjects = projects.filter(project => {
    const matchesCategory =
      activeCategory === "all" || project.level === activeCategory;

    const matchesSearch =
      project.name.toLowerCase().includes(searchTerm) ||
      project.description.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  renderProjects(filteredProjects);
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;

    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    filterProjects();
  });
});

searchInput.addEventListener("input", filterProjects);

renderProjects(projects);

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

