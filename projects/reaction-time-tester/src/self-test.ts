import { getDifficulty } from "./difficulty.js";
import { calculateHistoryStats } from "./history-stats.js";
import type { ReactionResult } from "./types.js";

const sample: ReactionResult[] = [
  {
    id: "test-1",
    score: 200,
    date: "2026-11-27T10:00:00.000Z",
    difficulty: "easy"
  },
  {
    id: "test-2",
    score: 400,
    date: "2026-11-27T10:01:00.000Z",
    difficulty: "normal"
  }
];

const stats = calculateHistoryStats(sample);

if (stats.total !== 2) throw new Error("Total test failed");
if (stats.average !== 300) throw new Error("Average test failed");
if (stats.fastest !== 200) throw new Error("Fastest test failed");
if (stats.slowest !== 400) throw new Error("Slowest test failed");
if (getDifficulty("easy").min !== 2500) throw new Error("Difficulty test failed");

console.log("All self-tests passed.");
