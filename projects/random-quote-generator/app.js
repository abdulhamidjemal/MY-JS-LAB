const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const quoteCategory = document.getElementById("quoteCategory");
const previousBtn = document.getElementById("previousBtn");
const nextBtn = document.getElementById("nextBtn");

const quotes = window.quoteCollection || [];

let history = [];
let historyIndex = -1;

function displayQuote(quote) {
  quoteText.textContent = quote.text;
  quoteAuthor.textContent = `— ${quote.author}`;
  quoteCategory.textContent = quote.category.toUpperCase();
}

function getRandomQuote() {
  if (quotes.length === 0) return null;

  const current = history[historyIndex];
  const choices = quotes.filter(quote => quote.text !== current?.text);

  const pool = choices.length ? choices : quotes;
  return pool[Math.floor(Math.random() * pool.length)];
}

function showNewQuote() {
  const quote = getRandomQuote();
  if (!quote) return;

  history = history.slice(0, historyIndex + 1);
  history.push(quote);
  historyIndex = history.length - 1;

  displayQuote(quote);
}

function showPreviousQuote() {
  if (historyIndex <= 0) {
    showFeedback("No previous quote available.");
    return;
  }

  historyIndex--;
  displayQuote(history[historyIndex]);
}

function showFeedback(message) {
  const feedback = document.getElementById("feedback");
  feedback.textContent = message;
}

nextBtn.addEventListener("click", showNewQuote);
previousBtn.addEventListener("click", showPreviousQuote);

if (quotes.length > 0) {
  showNewQuote();
} else {
  quoteText.textContent = "No quotes are available right now.";
  quoteAuthor.textContent = "";
}


// ==============================
// FAVORITES AND LOCAL STORAGE
// ==============================

const favoriteBtn = document.getElementById("favoriteBtn");
const copyBtn = document.getElementById("copyBtn");
const favoriteCount = document.getElementById("favoriteCount");
const favoritesList = document.getElementById("favoritesList");
const emptyFavorites = document.getElementById("emptyFavorites");
const toggleFavoritesBtn = document.getElementById("toggleFavoritesBtn");

const STORAGE_KEY = "abdi_j_quote_favorites";

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

let favorites = loadFavorites();

function saveFavorites() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

function currentQuote() {
  return history[historyIndex] || null;
}

function isFavorite(quote) {
  return favorites.some(item => item.text === quote?.text);
}

function updateFavoriteButton() {
  const quote = currentQuote();
  const saved = isFavorite(quote);

  favoriteBtn.textContent = saved
    ? "★ Remove from favorites"
    : "☆ Add to favorites";

  favoriteBtn.setAttribute("aria-pressed", String(saved));
}

function renderFavorites() {
  favoritesList.replaceChildren();

  favoriteCount.textContent = favorites.length;
  emptyFavorites.hidden = favorites.length > 0;
  favoritesList.hidden = favorites.length === 0;

  favorites.forEach((quote, index) => {
    const item = document.createElement("article");
    item.className = "favorite-item";

    const textArea = document.createElement("div");
    textArea.className = "favorite-text";

    const quoteParagraph = document.createElement("p");
    quoteParagraph.textContent = `“${quote.text}”`;

    const author = document.createElement("small");
    author.textContent = `— ${quote.author} · ${quote.category}`;

    textArea.append(quoteParagraph, author);

    const controls = document.createElement("div");
    controls.className = "favorite-controls";

    const viewButton = document.createElement("button");
    viewButton.type = "button";
    viewButton.textContent = "View";
    viewButton.addEventListener("click", () => {
      history = history.slice(0, historyIndex + 1);
      history.push(quote);
      historyIndex = history.length - 1;
      displayQuote(quote);
      updateFavoriteButton();
      showFeedback("Favorite quote opened.");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove favorite quote ${index + 1}`);

    removeButton.addEventListener("click", () => {
      favorites = favorites.filter(item => item.text !== quote.text);
      saveFavorites();
      renderFavorites();
      updateFavoriteButton();
      showFeedback("Favorite removed.");
    });

    controls.append(viewButton, removeButton);
    item.append(textArea, controls);
    favoritesList.append(item);
  });
}

favoriteBtn.addEventListener("click", () => {
  const quote = currentQuote();
  if (!quote) return;

  if (isFavorite(quote)) {
    favorites = favorites.filter(item => item.text !== quote.text);
    showFeedback("Removed from favorites.");
  } else {
    favorites.push(quote);
    showFeedback("Added to favorites!");
  }

  saveFavorites();
  renderFavorites();
  updateFavoriteButton();
});

async function copyCurrentQuote() {
  const quote = currentQuote();
  if (!quote) return;

  const text = `“${quote.text}”\n— ${quote.author}`;

  try {
    await navigator.clipboard.writeText(text);
    showFeedback("Quote copied to clipboard!");
  } catch {
    const temporary = document.createElement("textarea");
    temporary.value = text;
    temporary.style.position = "fixed";
    temporary.style.opacity = "0";
    document.body.append(temporary);
    temporary.select();

    try {
      const copied = document.execCommand("copy");
      showFeedback(copied ? "Quote copied!" : "Copy is not available in this browser.");
    } catch {
      showFeedback("Copy is not available in this browser.");
    }

    temporary.remove();
  }
}

copyBtn.addEventListener("click", copyCurrentQuote);

toggleFavoritesBtn.addEventListener("click", () => {
  const opening = favoritesList.hidden;

  favoritesList.hidden = !opening;
  emptyFavorites.hidden = opening || favorites.length > 0;
  toggleFavoritesBtn.textContent = opening ? "Hide favorites" : "Show favorites";
});

const originalDisplayQuote = displayQuote;

displayQuote = function (quote) {
  originalDisplayQuote(quote);
  updateFavoriteButton();
};

renderFavorites();
updateFavoriteButton();
