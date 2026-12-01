import type { ReactionResult } from "./types.js";

export function getSessionStats(results: ReactionResult[]) {
  const total = results.length;

  if (total === 0) {
    return { total: 0, average: 0, best: null };
  }

  const scores = results.map(result => result.score);

  return {
    total,
    average: Math.round(
      scores.reduce((sum, score) => sum + score, 0) / total
    ),
    best: Math.min(...scores)
  };
}
