export function summarizeHistory(history) {
  if (!history.length) {
    return { total: 0, average: 0, fastest: 0, slowest: 0 };
  }

  const scores = history.map(item => item.score);

  return {
    total: scores.length,
    average: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
    fastest: Math.min(...scores),
    slowest: Math.max(...scores)
  };
}

export function removeHistoryItem(history, index) {
  return history.filter((_, i) => i !== index);
}
