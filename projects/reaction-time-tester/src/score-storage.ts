import type { ReactionResult } from "./types.js";

const STORAGE_KEY = "abdi-reaction-tester-scores";

export function saveScores(scores: ReactionResult[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
  } catch (error) {
    console.error("Unable to save scores:", error);
  }
}

export function loadScores(): ReactionResult[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];

    const parsed: unknown = JSON.parse(stored);

    if (!Array.isArray(parsed)) return [];

    return parsed.filter((item): item is ReactionResult => {
      return (
        typeof item === "object" &&
        item !== null &&
        typeof item.id === "string" &&
        typeof item.score === "number" &&
        Number.isFinite(item.score) &&
        typeof item.date === "string" &&
        ["easy", "normal", "hard"].includes(item.difficulty)
      );
    });
  } catch (error) {
    console.error("Unable to load scores:", error);
    return [];
  }
}

export function clearScores(): void {
  localStorage.removeItem(STORAGE_KEY);
}
