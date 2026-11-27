import type {
  ReactionResult,
  DifficultyLevel
} from "./types.js";

export function filterByDifficulty(
  results: ReactionResult[],
  difficulty: DifficultyLevel | "all"
): ReactionResult[] {
  if (difficulty === "all") return [...results];

  return results.filter(
    result => result.difficulty === difficulty
  );
}

export function filterByMinimumScore(
  results: ReactionResult[],
  minimum: number
): ReactionResult[] {
  return results.filter(result => result.score >= minimum);
}

export function sortByFastest(
  results: ReactionResult[]
): ReactionResult[] {
  return [...results].sort((a, b) => a.score - b.score);
}
