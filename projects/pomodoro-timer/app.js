const timeDisplay = document.getElementById("timeDisplay");
const modeLabel = document.getElementById("modeLabel");
const timerStatus = document.getElementById("timerStatus");
const progressCircle = document.getElementById("progressCircle");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const skipBtn = document.getElementById("skipBtn");

const durations = {
  focus: 25,
  shortBreak: 5,
  longBreak: 15
};

const labels = {
  focus: "FOCUS TIME",
  shortBreak: "SHORT BREAK",
  longBreak: "LONG BREAK"
};

const circumference = 2 * Math.PI * 96;

let currentMode = "focus";
let remainingSeconds = durations.focus * 60;
let timerInterval = null;
let isRunning = false;

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function renderTimer() {
  const totalSeconds = durations[currentMode] * 60;
  const progress = totalSeconds > 0
    ? remainingSeconds / totalSeconds
    : 0;

  timeDisplay.textContent = formatTime(remainingSeconds);
  modeLabel.textContent = labels[currentMode];

  progressCircle.style.strokeDasharray = circumference;
  progressCircle.style.strokeDashoffset = circumference * (1 - progress);
}

function updateButtons() {
  startBtn.disabled = isRunning;
  pauseBtn.disabled = !isRunning;
  startBtn.textContent = isRunning ? "Running..." : "Start Focus";
}

function updateModeButtons() {
  document.querySelectorAll(".mode-btn").forEach(button => {
    const active = button.dataset.mode === currentMode;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function render() {
  renderTimer();
  updateButtons();
  updateModeButtons();
}

render();

// ==============================
// COUNTDOWN ENGINE
// ==============================

function startTimer() {
  if (isRunning) return;

  isRunning = true;
  timerStatus.textContent = "Stay focused. You've got this!";
  updateButtons();

  timerInterval = setInterval(tick, 1000);
}

function pauseTimer() {
  if (!isRunning) return;

  clearInterval(timerInterval);
  timerInterval = null;
  isRunning = false;

  timerStatus.textContent = "Timer paused.";
  updateButtons();
}

function tick() {
  if (remainingSeconds > 0) {
    remainingSeconds--;
    renderTimer();
    return;
  }

  pauseTimer();
  finishSession();
}

// ==============================
// TIMER CONTROLS
// ==============================

function resetTimer() {
  pauseTimer();
  remainingSeconds = durations[currentMode] * 60;
  timerStatus.textContent = "Timer reset. Ready when you are.";
  render();
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

// ==============================
// POMODORO SESSION CYCLES
// ==============================

let completedFocusSessions = 0;
let longBreakEvery = 4;

function switchMode(mode) {
  if (!Object.hasOwn(durations, mode)) return;

  pauseTimer();
  currentMode = mode;
  remainingSeconds = durations[mode] * 60;

  timerStatus.textContent = mode === "focus"
    ? "Ready to focus?"
    : "Take a moment to recharge.";

  render();
}

function finishSession() {
  if (currentMode === "focus") {
    completedFocusSessions++;

    if (completedFocusSessions % longBreakEvery === 0) {
      switchMode("longBreak");
    } else {
      switchMode("shortBreak");
    }
  } else {
    switchMode("focus");
  }

  timerStatus.textContent = "Session complete! Choose Start when you're ready.";
}

document.querySelectorAll(".mode-btn").forEach(button => {
  button.addEventListener("click", () => {
    switchMode(button.dataset.mode);
  });
});

skipBtn.addEventListener("click", () => {
  finishSession();
  timerStatus.textContent = "Session skipped. Your next session is ready.";
});

// ==============================
// CUSTOM TIMER SETTINGS
// ==============================

const focusInput = document.getElementById("focusInput");
const shortBreakInput = document.getElementById("shortBreakInput");
const longBreakInput = document.getElementById("longBreakInput");
const cycleInput = document.getElementById("cycleInput");
const applySettingsBtn = document.getElementById("applySettingsBtn");
const settingsFeedback = document.getElementById("settingsFeedback");

function applySettings() {
  const focus = Number(focusInput.value);
  const shortBreak = Number(shortBreakInput.value);
  const longBreak = Number(longBreakInput.value);
  const cycle = Number(cycleInput.value);

  const valid =
    Number.isInteger(focus) && focus >= 1 && focus <= 120 &&
    Number.isInteger(shortBreak) && shortBreak >= 1 && shortBreak <= 60 &&
    Number.isInteger(longBreak) && longBreak >= 1 && longBreak <= 60 &&
    Number.isInteger(cycle) && cycle >= 2 && cycle <= 10;

  if (!valid) {
    settingsFeedback.textContent =
      "Enter valid whole numbers within the allowed ranges.";
    return;
  }

  durations.focus = focus;
  durations.shortBreak = shortBreak;
  durations.longBreak = longBreak;
  longBreakEvery = cycle;

  pauseTimer();
  remainingSeconds = durations[currentMode] * 60;

  settingsFeedback.textContent = "Settings updated successfully!";
  timerStatus.textContent = "Your timer is ready.";
  render();
}

applySettingsBtn.addEventListener("click", applySettings);

// ==============================
// LOCAL STORAGE
// ==============================

const STORAGE_KEY = "abdi_j_pomodoro_state";

function saveState() {
  const savedState = {
    durations,
    longBreakEvery,
    completedFocusSessions
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedState));
  } catch {
    settingsFeedback.textContent = "Unable to save settings in this browser.";
  }
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (!saved || typeof saved !== "object") return;

    const savedDurations = saved.durations || {};

    if (Number.isInteger(savedDurations.focus) &&
        savedDurations.focus >= 1 && savedDurations.focus <= 120) {
      durations.focus = savedDurations.focus;
    }

    if (Number.isInteger(savedDurations.shortBreak) &&
        savedDurations.shortBreak >= 1 && savedDurations.shortBreak <= 60) {
      durations.shortBreak = savedDurations.shortBreak;
    }

    if (Number.isInteger(savedDurations.longBreak) &&
        savedDurations.longBreak >= 1 && savedDurations.longBreak <= 60) {
      durations.longBreak = savedDurations.longBreak;
    }

    if (Number.isInteger(saved.longBreakEvery) &&
        saved.longBreakEvery >= 2 && saved.longBreakEvery <= 10) {
      longBreakEvery = saved.longBreakEvery;
    }

    if (Number.isInteger(saved.completedFocusSessions) &&
        saved.completedFocusSessions >= 0) {
      completedFocusSessions = saved.completedFocusSessions;
    }

    focusInput.value = durations.focus;
    shortBreakInput.value = durations.shortBreak;
    longBreakInput.value = durations.longBreak;
    cycleInput.value = longBreakEvery;
  } catch {
    console.warn("Saved Pomodoro settings could not be loaded.");
  }
}

const originalStartTimer = startTimer;
startTimer = function () {
  originalStartTimer();
  saveState();
};

const originalSwitchMode = switchMode;
switchMode = function (mode) {
  originalSwitchMode(mode);
  saveState();
};

const originalApplySettings = applySettings;
applySettings = function () {
  originalApplySettings();

  if (settingsFeedback.textContent === "Settings updated successfully!") {
    saveState();
  }
};

loadState();
remainingSeconds = durations[currentMode] * 60;
render();

// ==============================
// FOCUS STATISTICS AND HISTORY
// ==============================

const todaySessionsElement = document.getElementById("todaySessions");
const todayMinutesElement = document.getElementById("todayMinutes");
const totalSessionsElement = document.getElementById("totalSessions");
const sessionHistoryElement = document.getElementById("sessionHistory");

const HISTORY_KEY = "abdi_j_pomodoro_history";

function loadHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem(HISTORY_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

let sessionHistory = loadHistory();

function saveHistory() {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(sessionHistory));
  } catch {
    console.warn("Unable to save session history.");
  }
}

function recordSession() {
  if (currentMode !== "focus") return;

  const now = new Date();

  sessionHistory.unshift({
    date: now.toISOString(),
    minutes: durations.focus,
    mode: "Focus"
  });

  sessionHistory = sessionHistory.slice(0, 100);
  saveHistory();
  renderStats();
}

function renderStats() {
  const today = new Date().toDateString();

  const todaySessions = sessionHistory.filter(session => {
    return new Date(session.date).toDateString() === today;
  });

  const todayMinutes = todaySessions.reduce(
    (total, session) => total + session.minutes,
    0
  );

  todaySessionsElement.textContent = todaySessions.length;
  todayMinutesElement.textContent = todayMinutes;
  totalSessionsElement.textContent = sessionHistory.length;

  sessionHistoryElement.replaceChildren();

  if (sessionHistory.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-history";
    empty.textContent = "Your completed sessions will appear here.";
    sessionHistoryElement.append(empty);
    return;
  }

  sessionHistory.slice(0, 5).forEach(session => {
    const item = document.createElement("li");
    const date = new Date(session.date);

    item.textContent =
      `${session.mode} · ${session.minutes} minutes · ` +
      date.toLocaleString();

    sessionHistoryElement.append(item);
  });
}

const previousFinishSession = finishSession;

finishSession = function () {
  if (currentMode === "focus") {
    recordSession();
  }

  previousFinishSession();
};

renderStats();

// ==============================
// KEYBOARD SHORTCUTS AND POLISH
// ==============================

document.addEventListener("keydown", event => {
  const tag = event.target.tagName;

  if (
    ["INPUT", "TEXTAREA", "SELECT"].includes(tag) ||
    event.target.isContentEditable
  ) {
    return;
  }

  if (event.code === "Space") {
    event.preventDefault();
    isRunning ? pauseTimer() : startTimer();
  }

  if (event.key.toLowerCase() === "r") {
    resetTimer();
  }

  if (event.key.toLowerCase() === "n") {
    finishSession();
    timerStatus.textContent = "Session skipped. Your next session is ready.";
  }
});

function updateDocumentTitle() {
  document.title = `${formatTime(remainingSeconds)} · ${labels[currentMode]} | Abdi_J`;
}

const originalRenderTimer = renderTimer;

renderTimer = function () {
  originalRenderTimer();
  updateDocumentTitle();
};

renderTimer();

document.addEventListener("visibilitychange", () => {
  if (document.hidden && isRunning) {
    timerStatus.textContent = "Timer is running in the background.";
  }
});
