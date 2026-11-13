// Abdi_J's Guess the Number Game

const difficultySelect = document.getElementById("difficulty");
const guessInput = document.getElementById("guess-input");
const guessButton = document.getElementById("guess-btn");
const startButton = document.getElementById("start-btn");
const restartButton = document.getElementById("restart-btn");

const numberDisplay = document.getElementById("number-display");
const gameStatus = document.getElementById("game-status");
const instruction = document.getElementById("instruction");
const feedback = document.getElementById("feedback");

const attemptsDisplay = document.getElementById("attempts");
const bestScoreDisplay = document.getElementById("best-score");
const rangeDisplay = document.getElementById("range");

const levels = {
  easy: 20,
  medium: 50,
  hard: 100
};

let secretNumber = 0;
let maxNumber = 50;
let attempts = 0;
let gameActive = false;
let bestScores = {
  easy: null,
  medium: null,
  hard: null
};

const STORAGE_KEY = "abdi-guess-number-best-scores";

try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  if (saved && typeof saved === "object" && !Array.isArray(saved)) {
    for (const level of Object.keys(levels)) {
      if (Number.isInteger(saved[level]) && saved[level] > 0) {
        bestScores[level] = saved[level];
      }
    }
  }
} catch (error) {
  console.warn("Saved scores could not be loaded.");
}

function updateBestScore() {
  const score = bestScores[difficultySelect.value];
  bestScoreDisplay.textContent = score === null ? "—" : score;
}

function updateRange() {
  maxNumber = levels[difficultySelect.value];
  rangeDisplay.textContent = `1–${maxNumber}`;
  guessInput.max = maxNumber;
  updateBestScore();
}

function startGame() {
  maxNumber = levels[difficultySelect.value];
  secretNumber = Math.floor(Math.random() * maxNumber) + 1;

  attempts = 0;
  gameActive = true;

  numberDisplay.textContent = "?";
  attemptsDisplay.textContent = "0";
  gameStatus.textContent = "GAME IN PROGRESS";
  instruction.textContent = `Guess a number between 1 and ${maxNumber}.`;

  feedback.textContent = "Your first guess is waiting!";
  feedback.className = "feedback";

  guessInput.value = "";
  guessInput.disabled = false;
  guessButton.disabled = false;
  startButton.disabled = true;
  restartButton.disabled = false;

  updateRange();
  guessInput.focus();
}

function finishGame(won) {
  gameActive = false;
  guessInput.disabled = true;
  guessButton.disabled = true;
  startButton.disabled = false;
  startButton.textContent = "Play Again";

  if (won) {
    gameStatus.textContent = "YOU WON!";
    numberDisplay.textContent = secretNumber;
    feedback.textContent = `Excellent! You found it in ${attempts} attempt(s)!`;
    feedback.className = "feedback success";

    const level = difficultySelect.value;
    if (bestScores[level] === null || attempts < bestScores[level]) {
      bestScores[level] = attempts;
      updateBestScore();

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(bestScores));
      } catch (error) {
        console.warn("Best score could not be saved.");
      }
    }
  } else {
    gameStatus.textContent = "GAME OVER";
    numberDisplay.textContent = secretNumber;
    feedback.textContent = `The secret number was ${secretNumber}. Try again!`;
    feedback.className = "feedback error";
  }

  instruction.textContent = "Start a new game to play again.";
}

function makeGuess() {
  if (!gameActive) return;

  const guess = Number(guessInput.value);

  if (
    guessInput.value.trim() === "" ||
    !Number.isInteger(guess) ||
    guess < 1 ||
    guess > maxNumber
  ) {
    feedback.textContent = `Enter a whole number between 1 and ${maxNumber}.`;
    feedback.className = "feedback error";
    return;
  }

  attempts++;
  attemptsDisplay.textContent = attempts;

  if (guess === secretNumber) {
    finishGame(true);
    return;
  }

  if (guess < secretNumber) {
    feedback.textContent = "Too low! Try a higher number.";
  } else {
    feedback.textContent = "Too high! Try a lower number.";
  }

  feedback.className = "feedback";

  guessInput.value = "";
  guessInput.focus();
}

startButton.addEventListener("click", startGame);
guessButton.addEventListener("click", makeGuess);

guessInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    makeGuess();
  }
});

restartButton.addEventListener("click", startGame);

difficultySelect.addEventListener("change", () => {
  updateRange();

  if (gameActive) {
    startGame();
  }
});

updateRange();
