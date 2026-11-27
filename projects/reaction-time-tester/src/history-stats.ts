import type { ReactionResult } from "./types.js";

export interface HistoryStats {
  total: number;
  average: number;
  fastest: number | null;
  slowest: number | null;
}

export function calculateHistoryStats(
  results: ReactionResult[]
): HistoryStats {
  if (results.length === 0) {
    return {
      total: 0,
      average: 0,
      fastest: null,
      slowest: null
    };
  }

  const scores = results.map(result => result.score);

  return {
    total: scores.length,
    average: Math.round(
      scores.reduce((sum, score) => sum + score, 0) / scores.length
    ),
    fastest: Math.min(...scores),
    slowest: Math.max(...scores)
  };
}
