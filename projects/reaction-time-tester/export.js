export function exportHistory(history) {
  if (!history.length) return false;

  const rows = [
    ["Reaction Time (ms)", "Date"],
    ...history.map(item => [item.score, item.date])
  ];

  const csv = rows
    .map(row => row.map(value =>
      `"${String(value).replaceAll('"', '""')}"`
    ).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "reaction-history.csv";
  link.click();

  URL.revokeObjectURL(url);
  return true;
}
