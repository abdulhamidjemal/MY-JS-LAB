export function calculateStats(scores) {
  if (!scores.length) {
    return { best: 0, average: 0, total: 0 };
  }

  const best = Math.min(...scores);
  const average = Math.round(
    scores.reduce((sum, score) => sum + score, 0) / scores.length
  );

  return {
    best,
    average,
    total: scores.length
  };
}
