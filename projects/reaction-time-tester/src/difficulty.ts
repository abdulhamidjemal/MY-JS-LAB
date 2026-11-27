import type {
  DifficultyConfig,
  DifficultyLevel
} from "./types.js";

export const difficulties: Record<DifficultyLevel, DifficultyConfig> = {
  easy: {
    min: 2500,
    max: 4500,
    label: "Easy"
  },
  normal: {
    min: 1500,
    max: 3500,
    label: "Normal"
  },
  hard: {
    min: 800,
    max: 2500,
    label: "Hard"
  }
};

export function getDifficulty(
  level: DifficultyLevel
): DifficultyConfig {
  return difficulties[level];
}
