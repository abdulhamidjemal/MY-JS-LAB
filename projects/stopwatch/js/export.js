(() => {
  const button = document.getElementById("export-laps-btn");

  function escapeCSV(value) {
    return `"${String(value).replace(/"/g, '""')}"`;
  }

  button.addEventListener("click", () => {
    const laps = window.Stopwatch.laps;

    if (!laps.length) return;

    const rows = [
      ["Lap", "Lap Duration", "Total Time"],
      ...[...laps].reverse().map(lap => [
        lap.number,
        window.Stopwatch.formatTime(lap.duration),
        window.Stopwatch.formatTime(lap.total)
      ])
    ];

    const csv = rows.map(row => row.map(escapeCSV).join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "abdi-j-stopwatch-laps.csv";
    link.click();

    URL.revokeObjectURL(url);
  });

  window.StopwatchExport = {
    escapeCSV
  };
})();
