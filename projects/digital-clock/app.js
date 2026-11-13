// Abdi_J's Digital Clock
// Live time, date, format switching and saved preferences

const clockTime = document.getElementById("clock-time");
const clockPeriod = document.getElementById("clock-period");
const clockDate = document.getElementById("clock-date");
const formatToggle = document.getElementById("format-toggle");
const resetClock = document.getElementById("reset-clock");

const STORAGE_KEY = "abdi-clock-format";

let is24Hour = false;

// Restore the user's saved preference
try {
  is24Hour = localStorage.getItem(STORAGE_KEY) === "24";
} catch (error) {
  console.warn("Clock preference could not be restored.");
}

// Update the digital clock
function updateClock() {
  const now = new Date();

  const timeFormatter = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !is24Hour
  });

  const timeParts = timeFormatter.formatToParts(now);

  const hours = timeParts.find(part => part.type === "hour").value;
  const minutes = timeParts.find(part => part.type === "minute").value;
  const seconds = timeParts.find(part => part.type === "second").value;

  const period = timeParts.find(part => part.type === "dayPeriod");

  clockTime.textContent = `${hours}:${minutes}:${seconds}`;
  clockPeriod.textContent = period ? period.value : "";
  clockPeriod.hidden = is24Hour;

  const dateFormatter = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  clockDate.textContent = dateFormatter.format(now);

  formatToggle.textContent = is24Hour
    ? "Switch to 12-hour"
    : "Switch to 24-hour";
}

// Save selected format
function savePreference() {
  try {
    localStorage.setItem(STORAGE_KEY, is24Hour ? "24" : "12");
  } catch (error) {
    console.warn("Clock preference could not be saved.");
  }
}

// Switch time format
formatToggle.addEventListener("click", () => {
  is24Hour = !is24Hour;
  savePreference();
  updateClock();
});

// Reset to 12-hour format
resetClock.addEventListener("click", () => {
  is24Hour = false;
  savePreference();
  updateClock();
});

// Start clock immediately and refresh every second
updateClock();
setInterval(updateClock, 1000);
