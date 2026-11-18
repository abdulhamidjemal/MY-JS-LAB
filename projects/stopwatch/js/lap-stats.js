(() => {
  const container = document.getElementById("lap-stats");

  const LapStats = {
    render() {
      const laps = window.Stopwatch.laps;
      const exportButton = document.getElementById("export-laps-btn");

      exportButton.disabled = laps.length === 0;

      if (!laps.length) {
        container.replaceChildren();
        return;
      }

      const durations = laps.map(lap => lap.duration);
      const fastest = Math.min(...durations);
      const slowest = Math.max(...durations);
      const average = durations.reduce((sum, value) => sum + value, 0) / durations.length;

      const values = [
        ["Total laps", laps.length],
        ["Fastest lap", window.Stopwatch.formatTime(fastest)],
        ["Slowest lap", window.Stopwatch.formatTime(slowest)],
        ["Average lap", window.Stopwatch.formatTime(average)]
      ];

      container.replaceChildren();

      values.forEach(([label, value]) => {
        const card = document.createElement("div");
        card.className = "lap-stat";

        const title = document.createElement("span");
        title.textContent = label;

        const result = document.createElement("strong");
        result.textContent = value;

        card.append(title, result);
        container.appendChild(card);
      });
    }
  };

  window.StopwatchLapStats = LapStats;

  document.getElementById("lap-btn").addEventListener("click", () => {
    LapStats.render();
  });

  document.getElementById("clear-laps-btn").addEventListener("click", () => {
    LapStats.render();
  });
})();
