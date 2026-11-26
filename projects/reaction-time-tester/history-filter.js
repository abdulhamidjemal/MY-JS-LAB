export function filterHistory(history, filter = "all") {
  if (filter === "fast") {
    return history.filter(item => item.score < 250);
  }

  if (filter === "medium") {
    return history.filter(item => item.score >= 250 && item.score < 500);
  }

  if (filter === "slow") {
    return history.filter(item => item.score >= 500);
  }

  return [...history];
}
