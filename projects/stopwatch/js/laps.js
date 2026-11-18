(() => {
  const list = document.getElementById("lap-list");
  const empty = document.getElementById("empty-state");
  const clearButton = document.getElementById("clear-laps-btn");

  const Laps = {
    render() {
      const laps = window.Stopwatch.laps;

      list.replaceChildren();
      empty.hidden = laps.length > 0;
      clearButton.disabled = laps.length === 0;

      laps.forEach(lap => {
        const item = document.createElement("li");
        item.className = "lap-item";

        const label = document.createElement("span");
        label.className = "lap-number";
        label.textContent = `Lap ${lap.number}`;

        const time = document.createElement("span");
        time.className = "lap-time";
        time.textContent = window.Stopwatch.formatTime(lap.duration);

        item.append(label, time);
        list.appendChild(item);
      });
    }
  };

  document.getElementById("lap-btn").addEventListener("click", () => {
    window.Stopwatch.addLap();
    Laps.render();
  });

  clearButton.addEventListener("click", () => {
    window.Stopwatch.laps = [];
    Laps.render();
  });

  window.StopwatchLaps = Laps;
})();
