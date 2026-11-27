export type GameState =
  | "ready"
  | "countdown"
  | "waiting"
  | "go"
  | "result";

export type DifficultyLevel = "easy" | "normal" | "hard";

export interface DifficultyConfig {
  min: number;
  max: number;
  label: string;
}

export interface ReactionResult {
  id: string;
  score: number;
  date: string;
  difficulty: DifficultyLevel;
}
