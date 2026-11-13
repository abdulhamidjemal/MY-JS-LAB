// Abdi_J's Digital Clock
// Commit 18: Live time and date functionality

const clockTime = document.getElementById("clock-time");
const clockPeriod = document.getElementById("clock-period");
const clockDate = document.getElementById("clock-date");

function updateClock() {
  const now = new Date();

  // Get current time in 12-hour format
  const timeFormatter = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });

  const timeParts = timeFormatter.formatToParts(now);

  const hours = timeParts.find(part => part.type === "hour").value;
  const minutes = timeParts.find(part => part.type === "minute").value;
  const seconds = timeParts.find(part => part.type === "second").value;
  const period = timeParts.find(part => part.type === "dayPeriod").value;

  clockTime.textContent = `${hours}:${minutes}:${seconds}`;
  clockPeriod.textContent = period;

  // Display current date
  const dateFormatter = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  clockDate.textContent = dateFormatter.format(now);
}

// Display immediately
updateClock();

// Update every second
setInterval(updateClock, 1000);
