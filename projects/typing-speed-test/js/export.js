(() => {
  "use strict";

  const button = document.getElementById("export-history-btn");
  const status = document.getElementById("export-status");

  if (!button) return;

  const escapeCsv = (value) =>
    `"${String(value ?? "").replace(/"/g, '""')}"`;

  button.addEventListener("click", () => {
    const records = window.TypingHistory.getAll();

    if (!records.length) {
      status.textContent = "There is no typing history to export.";
      return;
    }

    const rows = [
      ["Date", "WPM", "Accuracy", "Errors"],
      ...records.map((record) => [
        record.date,
        record.wpm,
        record.accuracy,
        record.errors
      ])
    ];

    const csv = rows
      .map((row) => row.map(escapeCsv).join(","))
      .join("\r\n");

    const blob = new Blob(["\uFEFF", csv], {
      type: "text/csv;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "typing-history.csv";
    link.hidden = true;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = "Typing history exported successfully.";
  });
})();
