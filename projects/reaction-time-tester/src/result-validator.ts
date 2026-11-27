import type { ReactionResult } from "./types.js";

export function isValidReactionResult(
  result: ReactionResult
): boolean {
  return (
    typeof result.id === "string" &&
    result.id.length > 0 &&
    Number.isFinite(result.score) &&
    result.score > 0 &&
    typeof result.date === "string" &&
    !Number.isNaN(Date.parse(result.date)) &&
    ["easy", "normal", "hard"].includes(result.difficulty)
  );
}

export function validateReactionResults(
  results: ReactionResult[]
): ReactionResult[] {
  return results.filter(isValidReactionResult);
}
