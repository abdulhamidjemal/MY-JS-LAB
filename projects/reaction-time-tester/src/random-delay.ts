import type { DifficultyConfig } from "./types.js";

export function getRandomDelay(
  difficulty: DifficultyConfig
): number {
  if (
    difficulty.min < 0 ||
    difficulty.max < difficulty.min
  ) {
    throw new Error("Invalid difficulty range");
  }

  return Math.floor(
    Math.random() * (difficulty.max - difficulty.min + 1)
  ) + difficulty.min;
}
