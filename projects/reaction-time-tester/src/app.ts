import { getDifficulty } from "./difficulty.js";
import { GameEngine } from "./game-engine.js";
import { loadScores, saveScores } from "./score-storage.js";
import { HistoryManager } from "./history.js";
import { calculateHistoryStats } from "./history-stats.js";
import type { DifficultyLevel, ReactionResult } from "./types.js";

const engine = new GameEngine();
const history = new HistoryManager(loadScores());

export function createResult(score: number, difficulty: DifficultyLevel): ReactionResult {
  return {
    id: crypto.randomUUID(),
    score,
    date: new Date().toISOString(),
    difficulty
  };
}

export function getAppStats() {
  return calculateHistoryStats(history.getAll());
}

export function saveResult(result: ReactionResult): void {
  history.add(result);
  saveScores(history.getAll());
}

export function getAppHistory(): ReactionResult[] {
  return history.getAll();
}

export function getEngine(): GameEngine {
  return engine;
}

export function getDifficultyConfig(level: DifficultyLevel) {
  return getDifficulty(level);
}
