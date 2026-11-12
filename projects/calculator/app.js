const currentDisplay = document.getElementById("current-display");
const previousDisplay = document.getElementById("previous-display");
const message = document.getElementById("calculator-message");

let currentInput = "0";
let previousInput = null;
let selectedOperator = null;
let shouldResetDisplay = false;

function updateDisplay() {
  currentDisplay.value = currentInput;
}

function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle("error", isError);
}

function enterNumber(number) {
  if (shouldResetDisplay) {
    currentInput = number === "." ? "0." : number;
    shouldResetDisplay = false;
  } else if (number === ".") {
    if (currentInput.includes(".")) return;
    currentInput += ".";
  } else {
    currentInput = currentInput === "0" ? number : currentInput + number;
  }

  updateDisplay();
  showMessage("Ready to calculate.");
}

function chooseOperator(operator) {
  if (selectedOperator && !shouldResetDisplay) {
    calculate();
  }

  previousInput = currentInput;
  selectedOperator = operator;
  shouldResetDisplay = true;

  const symbols = { "/": "÷", "*": "×", "-": "−", "+": "+" };
  previousDisplay.textContent = `${previousInput} ${symbols[operator]}`;
  showMessage("Choose another number.");
}

function calculate() {
  if (selectedOperator === null || previousInput === null) return;

  const first = Number(previousInput);
  const second = Number(currentInput);
  let result;

  switch (selectedOperator) {
    case "+":
      result = first + second;
      break;
    case "-":
      result = first - second;
      break;
    case "*":
      result = first * second;
      break;
    case "/":
      if (second === 0) {
        showMessage("Division by zero is not allowed.", true);
        currentInput = "0";
        previousInput = null;
        selectedOperator = null;
        shouldResetDisplay = true;
        previousDisplay.textContent = "";
        updateDisplay();
        return;
      }
      result = first / second;
      break;
    default:
      return;
  }

  if (!Number.isFinite(result)) {
    showMessage("Invalid calculation.", true);
    return;
  }

  result = Number(result.toPrecision(12));

  currentInput = String(result);
  previousInput = null;
  selectedOperator = null;
  shouldResetDisplay = true;

  previousDisplay.textContent = "";
  updateDisplay();
  showMessage("Calculation complete.");
}

function clearCalculator() {
  currentInput = "0";
  previousInput = null;
  selectedOperator = null;
  shouldResetDisplay = false;

  previousDisplay.textContent = "";
  updateDisplay();
  showMessage("Calculator cleared.");
}

function deleteLastDigit() {
  if (shouldResetDisplay) return;

  currentInput = currentInput.length > 1
    ? currentInput.slice(0, -1)
    : "0";

  if (currentInput === "-") currentInput = "0";

  updateDisplay();
}

function applyPercent() {
  currentInput = String(Number(currentInput) / 100);
  updateDisplay();
  showMessage("Percentage applied.");
}

function toggleSign() {
  if (currentInput === "0") return;

  currentInput = currentInput.startsWith("-")
    ? currentInput.slice(1)
    : `-${currentInput}`;

  updateDisplay();
}

document.querySelectorAll("[data-number]").forEach(button => {
  button.addEventListener("click", () => {
    enterNumber(button.dataset.number);
  });
});

document.querySelectorAll("[data-operator]").forEach(button => {
  button.addEventListener("click", () => {
    chooseOperator(button.dataset.operator);
  });
});

document.querySelectorAll("[data-action]").forEach(button => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;

    if (action === "clear") clearCalculator();
    if (action === "delete") deleteLastDigit();
    if (action === "percent") applyPercent();
    if (action === "sign") toggleSign();
    if (action === "equals") calculate();
  });
});

updateDisplay();

// Keyboard support
document.addEventListener("keydown", event => {
  const key = event.key;

  if (/^[0-9]$/.test(key)) {
    enterNumber(key);
    return;
  }

  if (key === ".") {
    enterNumber(".");
    return;
  }

  if (["+", "-", "*", "/"].includes(key)) {
    chooseOperator(key);
    return;
  }

  if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculate();
    return;
  }

  if (key === "Backspace") {
    deleteLastDigit();
    return;
  }

  if (key === "Escape") {
    clearCalculator();
    return;
  }

  if (key === "%") {
    applyPercent();
  }
});
