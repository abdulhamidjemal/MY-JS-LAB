import type { ReactionResult } from "./types.js";

export function exportAsJSON(
  results: ReactionResult[]
): string {
  return JSON.stringify(results, null, 2);
}

export function exportAsCSV(
  results: ReactionResult[]
): string {
  const header = ["ID", "Score", "Date", "Difficulty"];

  const rows = results.map(result => [
    result.id,
    String(result.score),
    result.date,
    result.difficulty
  ]);

  return [header, ...rows]
    .map(row =>
      row.map(value =>
        `"${value.replace(/"/g, '""')}"`
      ).join(",")
    )
    .join("\n");
}

export function downloadFile(
  content: string,
  filename: string,
  type: string
): void {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}
