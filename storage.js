const KEY = "reaction-tester-scores";

export function loadScores() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export function saveScore(score) {
  const scores = loadScores();
  scores.push(score);
  localStorage.setItem(KEY, JSON.stringify(scores));
  return scores;
}

export function clearScores() {
  localStorage.removeItem(KEY);
}
