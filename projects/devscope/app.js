"use strict";

const API = "https://api.github.com";
const $ = id => document.getElementById(id);

const form = $("search-form");
const usernameInput = $("username");
const searchButton = $("search-button");
const message = $("message");
const dashboard = $("dashboard");

let repositories = [];
let requestController = null;

const languageColors = [
  "#00e5ff", "#48d6a0", "#a78bfa", "#f3bd57",
  "#ff7185", "#60a5fa", "#f97316", "#d4d4d8"
];

function number(value) {
  return new Intl.NumberFormat().format(value || 0);
}

function showMessage(text, type = "") {
  message.textContent = text;
  message.className = `message ${type}`;
  message.hidden = false;
}

function hideMessage() {
  message.hidden = true;
}

async function fetchJSON(url, signal) {
  const response = await fetch(url, {
    headers: { Accept: "application/vnd.github+json" },
    signal
  });

  if (response.status === 404) throw new Error("GitHub username not found. Check the spelling and try again.");
  if (response.status === 403 || response.status === 429) {
    throw new Error("GitHub API rate limit reached. Please wait a little and try again.");
  }
  if (!response.ok) throw new Error(`GitHub API request failed (${response.status}).`);

  return response.json();
}

function displayProfile(user) {
  $("avatar").src = user.avatar_url;
  $("avatar").alt = `${user.login}'s GitHub avatar`;
  $("name").textContent = user.name || user.login;
  $("handle").textContent = `@${user.login}`;
  $("handle").href = user.html_url;
  $("profile-link").href = user.html_url;
  $("bio").textContent = user.bio || "No public biography provided.";
  $("location").textContent = user.location ? `Location: ${user.location}` : "";
  $("company").textContent = user.company ? `Company: ${user.company}` : "";
  $("joined").textContent = `Joined ${new Date(user.created_at).toLocaleDateString(undefined, { month: "short", year: "numeric" })}`;

  const website = $("website");
  if (user.blog) {
    const url = /^https?:\/\//i.test(user.blog) ? user.blog : `https://${user.blog}`;
    website.href = url;
    website.hidden = false;
  } else {
    website.hidden = true;
  }

  $("repositories").textContent = number(user.public_repos);
  $("followers").textContent = number(user.followers);
  $("following").textContent = number(user.following);
  $("gists").textContent = number(user.public_gists);
}

function displayInsights() {
  const stars = repositories.reduce((sum, repo) => sum + repo.stargazers_count, 0);
  const forks = repositories.reduce((sum, repo) => sum + repo.forks_count, 0);
  $("total-stars").textContent = number(stars);
  $("total-forks").textContent = number(forks);
  $("original-count").textContent = number(repositories.filter(repo => !repo.fork).length);
  $("fork-count").textContent = number(repositories.filter(repo => repo.fork).length);

  const languageCounts = {};
  repositories.forEach(repo => {
    if (repo.language) {
      languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
    }
  });

  const entries = Object.entries(languageCounts).sort((a, b) => b[1] - a[1]);
  const total = entries.reduce((sum, entry) => sum + entry[1], 0);

  let position = 0;
  const segments = entries.map(([language, count], index) => {
    const start = position;
    position += count / (total || 1) * 100;
    return `${languageColors[index % languageColors.length]} ${start}% ${position}%`;
  });

  $("language-chart").style.background = segments.length
    ? `conic-gradient(${segments.join(", ")})`
    : "var(--panel2)";

  const legend = $("language-legend");
  legend.replaceChildren();

  if (!entries.length) {
    legend.textContent = "No language data available.";
    return;
  }

  entries.slice(0, 8).forEach(([language, count], index) => {
    const item = document.createElement("div");
    item.className = "legend-item";

    const dot = document.createElement("span");
    dot.className = "legend-color";
    dot.style.background = languageColors[index % languageColors.length];

    const label = document.createElement("span");
    label.textContent = `${language} · ${Math.round(count / total * 100)}%`;

    item.append(dot, label);
    legend.append(item);
  });
}

function renderRepositories() {
  const query = $("repo-search").value.trim().toLowerCase();
  const sort = $("repo-sort").value;

  const filtered = repositories.filter(repo =>
    `${repo.name} ${repo.description || ""} ${repo.language || ""}`
      .toLowerCase().includes(query)
  );

  if (sort === "stars") filtered.sort((a, b) => b.stargazers_count - a.stargazers_count);
  else if (sort === "forks") filtered.sort((a, b) => b.forks_count - a.forks_count);
  else if (sort === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));
  else filtered.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));

  $("repo-count").textContent = `(${filtered.length})`;
  $("repo-empty").hidden = filtered.length > 0;

  const grid = $("repo-grid");
  grid.replaceChildren();

  filtered.forEach(repo => {
    const card = document.createElement("article");
    card.className = "repo-card";

    const title = document.createElement("h4");
    const link = document.createElement("a");
    link.href = repo.html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = repo.name;
    title.append(link);

    const description = document.createElement("p");
    description.textContent = repo.description || "No description provided.";

    const meta = document.createElement("div");
    meta.className = "repo-meta";

    const language = document.createElement("span");
    language.className = "repo-language";
    language.textContent = repo.language || "No language";

    const stars = document.createElement("span");
    stars.textContent = `Stars ${number(repo.stargazers_count)}`;

    const forks = document.createElement("span");
    forks.textContent = `Forks ${number(repo.forks_count)}`;

    meta.append(language, stars, forks);
    card.append(title, description, meta);
    grid.append(card);
  });
}

async function searchUser(username) {
  if (requestController) requestController.abort();
  requestController = new AbortController();
  const signal = requestController.signal;

  dashboard.hidden = true;
  hideMessage();
  searchButton.disabled = true;
  searchButton.textContent = "Loading...";
  $("api-status").textContent = "CONNECTING";

  try {
    const user = await fetchJSON(`${API}/users/${encodeURIComponent(username)}`, signal);
    const repos = await fetchJSON(
      `${API}/users/${encodeURIComponent(user.login)}/repos?per_page=100&sort=updated`,
      signal
    );

    repositories = Array.isArray(repos) ? repos : [];
    displayProfile(user);
    displayInsights();
    renderRepositories();

    dashboard.hidden = false;
    $("api-status").textContent = "API CONNECTED";
    $("dashboard").scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    if (error.name !== "AbortError") {
      showMessage(error.message || "Something went wrong. Please try again.", "error");
      $("api-status").textContent = "API ERROR";
    }
  } finally {
    searchButton.disabled = false;
    searchButton.textContent = "Explore profile";
  }
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const username = usernameInput.value.trim();
  if (username) searchUser(username);
});

$("repo-search").addEventListener("input", renderRepositories);
$("repo-sort").addEventListener("change", renderRepositories);
