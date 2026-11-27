import type { ReactionResult } from "./types.js";
import { isValidReactionResult } from "./result-validator.js";

export class HistoryManager {
  private results: ReactionResult[];

  constructor(initialResults: ReactionResult[] = []) {
    this.results = initialResults.filter(isValidReactionResult);
  }

  add(result: ReactionResult): void {
    if (!isValidReactionResult(result)) {
      throw new Error("Invalid reaction result");
    }

    this.results.unshift(result);
  }

  getAll(): ReactionResult[] {
    return [...this.results];
  }

  clear(): void {
    this.results = [];
  }

  getCount(): number {
    return this.results.length;
  }
}
