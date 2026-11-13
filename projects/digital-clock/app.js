// Abdi_J's Digital Clock
// Live time, date and 12/24-hour format switching

const clockTime = document.getElementById("clock-time");
const clockPeriod = document.getElementById("clock-period");
const clockDate = document.getElementById("clock-date");
const formatToggle = document.getElementById("format-toggle");

let is24Hour = false;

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

  const period = timeParts.find(
    part => part.type === "dayPeriod"
  );

  clockTime.textContent = `${hours}:${minutes}:${seconds}`;

  // Show AM/PM only in 12-hour format
  clockPeriod.textContent = period ? period.value : "";
  clockPeriod.hidden = is24Hour;

  // Update the current date
  const dateFormatter = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  clockDate.textContent = dateFormatter.format(now);

  // Update button label
  formatToggle.textContent = is24Hour
    ? "Switch to 12-hour"
    : "Switch to 24-hour";
}

// Switch between 12-hour and 24-hour formats
formatToggle.addEventListener("click", () => {
  is24Hour = !is24Hour;
  updateClock();
});

// Start the clock
updateClock();
setInterval(updateClock, 1000);
