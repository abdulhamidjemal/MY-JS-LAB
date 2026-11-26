export function calculateStreak(scores) {
  let streak = 0;

  for (let i = scores.length - 1; i >= 0; i--) {
    if (scores[i] < 350) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}
