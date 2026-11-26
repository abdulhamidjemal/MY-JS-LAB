export function classifyReaction(ms) {
  if (ms < 150) return "Lightning fast";
  if (ms < 250) return "Excellent";
  if (ms < 350) return "Good";
  if (ms < 500) return "Average";
  return "Keep practicing";
}
