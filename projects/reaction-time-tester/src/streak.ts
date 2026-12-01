import type { ReactionResult } from "./types.js";

export function calculateBestStreak(
  results: ReactionResult[],
  target: number
): number {
  let streak = 0;
  let best = 0;

  for (const result of results) {
    if (result.score <= target) {
      streak++;
      best = Math.max(best, streak);
    } else {
      streak = 0;
    }
  }

  return best;
}
