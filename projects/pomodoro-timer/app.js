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
