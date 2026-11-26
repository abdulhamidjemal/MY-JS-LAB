const KEY = "reactionTesterHistory";

export function getHistory() {
  return JSON.parse(localStorage.getItem(KEY) || "[]");
}

export function addHistory(score) {
  const history = getHistory();

  history.unshift({
    score,
    date: new Date().toISOString()
  });

  localStorage.setItem(KEY, JSON.stringify(history.slice(0, 100)));
  return history;
}

export function clearHistory() {
  localStorage.removeItem(KEY);
}

export function getFormattedDate(date) {
  return new Date(date).toLocaleString();
}
