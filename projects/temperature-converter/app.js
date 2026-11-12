const temperatureInput = document.getElementById("temperature-input");
const fromUnit = document.getElementById("from-unit");
const toUnit = document.getElementById("to-unit");
const convertButton = document.getElementById("convert-button");
const resultElement = document.getElementById("result");
const messageElement = document.getElementById("message");

function convertTemperature() {
  const inputValue = temperatureInput.value.trim();

  if (inputValue === "") {
    showError("Please enter a temperature first.");
    return;
  }

  const temperature = Number(inputValue);

  if (!Number.isFinite(temperature)) {
    showError("Please enter a valid number.");
    return;
  }

  const from = fromUnit.value;
  const to = toUnit.value;
  let convertedTemperature;

  if (from === "C" && to === "F") {
    convertedTemperature = (temperature * 9 / 5) + 32;
  } else if (from === "F" && to === "C") {
    convertedTemperature = (temperature - 32) * 5 / 9;
  } else {
    convertedTemperature = temperature;
  }

  const formattedResult = Number(convertedTemperature.toFixed(2));
  const fromSymbol = from === "C" ? "°C" : "°F";
  const toSymbol = to === "C" ? "°C" : "°F";

  resultElement.textContent = `${formattedResult} ${toSymbol}`;
  messageElement.textContent =
    `${temperature} ${fromSymbol} converted to ${toSymbol}`;
  messageElement.classList.remove("error");
}

function showError(message) {
  resultElement.textContent = "Unable to convert";
  messageElement.textContent = message;
  messageElement.classList.add("error");
}

convertButton.addEventListener("click", convertTemperature);

// Swap the selected temperature units
document.getElementById("swap-button").addEventListener("click", () => {
  const previousFrom = fromUnit.value;

  fromUnit.value = toUnit.value;
  toUnit.value = previousFrom;

  if (temperatureInput.value.trim() !== "") {
    convertTemperature();
  }
});

// Clear the converter
document.getElementById("clear-button").addEventListener("click", () => {
  temperatureInput.value = "";
  fromUnit.value = "C";
  toUnit.value = "F";

  resultElement.textContent = "Your result will appear here.";
  messageElement.textContent = "";
  messageElement.classList.remove("error");

  temperatureInput.focus();
});

// Allow conversion by pressing Enter
temperatureInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    convertTemperature();
  }
});
