const KEY = "reactionTesterTheme";

export function getTheme() {
  return localStorage.getItem(KEY) || "dark";
}

export function setTheme(theme) {
  const selected = theme === "light" ? "light" : "dark";

  document.documentElement.dataset.theme = selected;
  localStorage.setItem(KEY, selected);

  return selected;
}

export function toggleTheme() {
  return setTheme(getTheme() === "dark" ? "light" : "dark");
}
