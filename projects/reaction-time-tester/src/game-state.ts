import type { GameState } from "./types.js";

let currentState: GameState = "ready";

export function getGameState(): GameState {
  return currentState;
}

export function setGameState(nextState: GameState): void {
  currentState = nextState;
}

export function resetGameState(): void {
  currentState = "ready";
}
