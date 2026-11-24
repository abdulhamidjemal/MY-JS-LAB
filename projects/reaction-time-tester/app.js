const target = document.querySelector("#target");
const message = document.querySelector("#message");
const hint = document.querySelector("#hint");
const status = document.querySelector("#status");
const startButton = document.querySelector("#start-button");

let gameState = "ready";
let startTime = 0;
let waitTimer = null;

function showMessage(text, helper, state) {
  message.textContent = text;
  hint.textContent = helper;
  target.className = "target " + state;
  status.textContent = state.toUpperCase() || "READY";
}

function startTest() {
  clearTimeout(waitTimer);
  gameState = "waiting";
  startButton.disabled = true;
  showMessage("Wait for green...", "Do not click yet!", "waiting");

  const delay = 1500 + Math.random() * 3000;
  waitTimer = setTimeout(() => {
    gameState = "go";
    startTime = performance.now();
    showMessage("CLICK NOW!", "React as quickly as possible", "go");
  }, delay);
}

target.addEventListener("click", () => {
  if (gameState === "waiting") {
    clearTimeout(waitTimer);
    gameState = "ready";
    showMessage("Too early!", "Press START to try again", "");
    startButton.disabled = false;
    return;
  }

  if (gameState === "go") {
    const reaction = Math.round(performance.now() - startTime);
    gameState = "result";
    scores.push(reaction);
    scores = scores.slice(-100);
    saveScores();
    renderStats();
    showMessage(reaction + " ms", "Press START for another attempt", "result");
    startButton.disabled = false;
  }
});

startButton.addEventListener("click", startTest);

const bestTime = document.querySelector("#best-time");
const averageTime = document.querySelector("#average-time");
const attemptCount = document.querySelector("#attempt-count");
const historyList = document.querySelector("#history-list");

let scores = [];

function renderStats() {
  attemptCount.textContent = scores.length;

  if (scores.length === 0) {
    bestTime.textContent = "--";
    averageTime.textContent = "--";
    historyList.innerHTML = "<li class=\"empty-history\">Your results will appear here.</li>";
    return;
  }

  bestTime.textContent = Math.min(...scores) + " ms";
  const average = Math.round(scores.reduce((total, value) => total + value, 0) / scores.length);
  averageTime.textContent = average + " ms";

  historyList.replaceChildren();
  scores.slice(-8).reverse().forEach((score, index) => {
    const item = document.createElement("li");
    const label = document.createElement("span");
    const value = document.createElement("strong");
    label.textContent = "Attempt " + (scores.length - index);
    value.textContent = score + " ms";
    item.append(label, value);
    historyList.append(item);
  });
}

const STORAGE_KEY = "abdi-reaction-tester-scores";

function loadScores() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved)
      ? saved.filter(value => Number.isFinite(value) && value > 0).slice(-100)
      : [];
  } catch {
    return [];
  }
}

function saveScores() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
  } catch {
    showMessage("Storage unavailable", "Your current game still works", "result");
  }
}

scores = loadScores();
renderStats();

const resetButton = document.querySelector("#reset-button");

resetButton.addEventListener("click", () => {
  clearTimeout(waitTimer);
  gameState = "ready";
  startButton.disabled = false;
  scores = [];

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // The game remains usable when browser storage is unavailable.
  }

  renderStats();
  showMessage("Ready for a new challenge?", "Press START when you are ready", "");
});

target.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    target.click();
  }
});

startButton.addEventListener("click", () => {
  if (gameState === "result") {
    showMessage("Get ready...", "Wait for the green signal", "");
  }
});
