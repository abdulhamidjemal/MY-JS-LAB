import type { ReactionResult } from "./types.js";

export function getBestScore(
  results: ReactionResult[]
): number | null {
  if (results.length === 0) return null;

  return Math.min(...results.map(result => result.score));
}

export function getPersonalBest(
  results: ReactionResult[]
): ReactionResult | null {
  if (results.length === 0) return null;

  return results.reduce((best, current) =>
    current.score < best.score ? current : best
  );
}
