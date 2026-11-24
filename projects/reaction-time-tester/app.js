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
    showMessage(reaction + " ms", "Press START for another attempt", "result");
    startButton.disabled = false;
  }
});

startButton.addEventListener("click", startTest);
