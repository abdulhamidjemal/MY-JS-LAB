// Abdi_J's Stopwatch
// Accurate elapsed-time tracking using performance.now()

const minutesDisplay = document.getElementById("minutes");
const secondsDisplay = document.getElementById("seconds");
const millisecondsDisplay = document.getElementById("milliseconds");

const statusDisplay = document.getElementById("status");
const startButton = document.getElementById("start-btn");
const lapButton = document.getElementById("lap-btn");
const resetButton = document.getElementById("reset-btn");

const lapCount = document.getElementById("lap-count");
const lapsContainer = document.getElementById("laps");

let startTime = 0;
let elapsedTime = 0;
let animationFrame = null;
let isRunning = false;
let previousLapTime = 0;
let lapNumber = 0;

function renderTime(time) {
  const totalHundredths = Math.floor(time / 10);
  const minutes = Math.floor(totalHundredths / 6000);
  const seconds = Math.floor(totalHundredths / 100) % 60;
  const hundredths = totalHundredths % 100;

  minutesDisplay.textContent = String(minutes).padStart(2, "0");
  secondsDisplay.textContent = String(seconds).padStart(2, "0");
  millisecondsDisplay.textContent = String(hundredths).padStart(2, "0");
}

function updateTimer() {
  if (!isRunning) return;

  elapsedTime = performance.now() - startTime;
  renderTime(elapsedTime);

  animationFrame = requestAnimationFrame(updateTimer);
}

function startStopwatch() {
  if (isRunning) {
    isRunning = false;
    cancelAnimationFrame(animationFrame);
    statusDisplay.textContent = "PAUSED";
    startButton.textContent = "Resume";
    lapButton.disabled = true;
    return;
  }

  startTime = performance.now() - elapsedTime;
  isRunning = true;

  statusDisplay.textContent = "RUNNING";
  startButton.textContent = "Pause";
  lapButton.disabled = false;
  resetButton.disabled = false;

  animationFrame = requestAnimationFrame(updateTimer);
}

startButton.addEventListener("click", startStopwatch);

function formatLapTime(time) {
  const totalHundredths = Math.floor(time / 10);
  const minutes = Math.floor(totalHundredths / 6000);
  const seconds = Math.floor(totalHundredths / 100) % 60;
  const hundredths = totalHundredths % 100;

  return (
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0") + "." +
    String(hundredths).padStart(2, "0")
  );
}

function recordLap() {
  if (!isRunning) return;

  const currentLapTime = elapsedTime - previousLapTime;
  previousLapTime = elapsedTime;
  lapNumber++;

  const row = document.createElement("div");
  row.className = "lap-row";

  const number = document.createElement("span");
  number.textContent = "Lap " + lapNumber;

  const split = document.createElement("span");
  split.textContent = formatLapTime(currentLapTime);

  const total = document.createElement("span");
  total.textContent = formatLapTime(elapsedTime);

  row.append(number, split, total);
  lapsContainer.prepend(row);

  lapCount.textContent = lapNumber + (lapNumber === 1 ? " LAP" : " LAPS");
}

lapButton.addEventListener("click", recordLap);


resetButton.addEventListener("click", () => {
  isRunning = false;
  cancelAnimationFrame(animationFrame);

  startTime = 0;
  elapsedTime = 0;
  previousLapTime = 0;
  lapNumber = 0;

  renderTime(0);
  statusDisplay.textContent = "READY";
  startButton.textContent = "Start";
  lapButton.disabled = true;
  resetButton.disabled = true;

  lapCount.textContent = "0 LAPS";
  lapsContainer.innerHTML =
    '<p class="empty-state">Your lap records will appear here.</p>';
});
