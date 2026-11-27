import type { GameState, DifficultyConfig } from "./types.js";

export class GameEngine {
  private state: GameState = "ready";
  private startedAt = 0;
  private timeoutId: ReturnType<typeof setTimeout> | null = null;

  getState(): GameState {
    return this.state;
  }

  start(
    difficulty: DifficultyConfig,
    onReady: () => void,
    onResult: (score: number) => void,
    onEarlyClick: () => void
  ): void {
    if (this.state !== "ready" && this.state !== "result") return;

    this.state = "waiting";

    const delay = difficulty.min +
      Math.random() * (difficulty.max - difficulty.min);

    this.timeoutId = setTimeout(() => {
      this.state = "go";
      this.startedAt = performance.now();
      onReady();
    }, delay);

    this.onResult = onResult;
    this.onEarlyClick = onEarlyClick;
  }

  private onResult: ((score: number) => void) | null = null;
  private onEarlyClick: (() => void) | null = null;

  click(): void {
    if (this.state === "waiting") {
      this.cancel();
      this.state = "ready";
      this.onEarlyClick?.();
      return;
    }

    if (this.state === "go") {
      const score = Math.round(performance.now() - this.startedAt);
      this.state = "result";
      this.onResult?.(score);
    }
  }

  cancel(): void {
    if (this.timeoutId !== null) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  }

  reset(): void {
    this.cancel();
    this.state = "ready";
    this.startedAt = 0;
  }
}
