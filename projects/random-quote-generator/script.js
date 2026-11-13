const quotes = [
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "Great things are done by a series of small things brought together.", author: "Vincent van Gogh" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Well done is better than well said.", author: "Benjamin Franklin" },
  { text: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
  { text: "The future depends on what you do today.", author: "Mahatma Gandhi" },
  { text: "Learning never exhausts the mind.", author: "Leonardo da Vinci" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs" },
  { text: "A journey of a thousand miles begins with a single step.", author: "Lao Tzu" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "Dream big and dare to fail.", author: "Norman Vaughan" },
  { text: "Action is the foundational key to all success.", author: "Pablo Picasso" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" }
];

const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const newQuoteBtn = document.getElementById("new-quote-btn");
const previousBtn = document.getElementById("previous-btn");
const nextBtn = document.getElementById("next-btn");
const copyBtn = document.getElementById("copy-btn");
const favoriteBtn = document.getElementById("favorite-btn");
const statusMessage = document.getElementById("status-message");

let currentQuote = quotes[0];
let history = [currentQuote];
let historyIndex = 0;

function displayQuote(quote) {
  currentQuote = quote;
  quoteText.textContent = quote.text;
  quoteAuthor.textContent = `— ${quote.author}`;
}

function addToHistory(quote) {
  history = history.slice(0, historyIndex + 1);
  history.push(quote);
  historyIndex = history.length - 1;
}

function getRandomQuote() {
  const availableQuotes = quotes.filter(
    quote => quote.text !== currentQuote.text
  );

  return availableQuotes[Math.floor(Math.random() * availableQuotes.length)];
}

function showNewQuote() {
  const quote = getRandomQuote();
  addToHistory(quote);
  displayQuote(quote);
}

function showPreviousQuote() {
  if (historyIndex > 0) {
    historyIndex--;
    displayQuote(history[historyIndex]);
  } else {
    showStatus("You're already at the first quote.");
  }
}

function showNextQuote() {
  if (historyIndex < history.length - 1) {
    historyIndex++;
    displayQuote(history[historyIndex]);
  } else {
    showNewQuote();
  }
}

function showStatus(message) {
  statusMessage.textContent = message;
}

newQuoteBtn.addEventListener("click", showNewQuote);
previousBtn.addEventListener("click", showPreviousQuote);
nextBtn.addEventListener("click", showNextQuote);

displayQuote(currentQuote);

// Favorites are stored locally in the browser.
const favoritesList = document.getElementById("favorites-list");
const favoriteCount = document.getElementById("favorite-count");
const toggleFavoritesBtn = document.getElementById("toggle-favorites");

let favorites = [];

try {
  const savedFavorites = JSON.parse(
    localStorage.getItem("abdiQuoteFavorites") || "[]"
  );

  favorites = Array.isArray(savedFavorites) ? savedFavorites : [];
} catch {
  favorites = [];
}

function saveFavorites() {
  try {
    localStorage.setItem("abdiQuoteFavorites", JSON.stringify(favorites));
  } catch {
    showStatus("Unable to save favorites in this browser.");
  }
}

function isFavorite(quote) {
  return favorites.some(item => item.text === quote.text);
}

function updateFavoriteButton() {
  favoriteBtn.textContent = isFavorite(currentQuote)
    ? "♥ Saved"
    : "♡ Save favorite";
}

function renderFavorites() {
  favoritesList.replaceChildren();
  favoriteCount.textContent = favorites.length;

  if (favorites.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-state";
    emptyMessage.textContent = "Your favorite quotes will appear here.";
    favoritesList.appendChild(emptyMessage);
    updateFavoriteButton();
    return;
  }

  favorites.forEach(quote => {
    const item = document.createElement("article");
    item.className = "favorite-item";

    const content = document.createElement("div");
    content.className = "favorite-content";

    const text = document.createElement("p");
    text.className = "favorite-quote";
    text.textContent = `“${quote.text}”`;

    const author = document.createElement("p");
    author.className = "favorite-author";
    author.textContent = `— ${quote.author}`;

    content.append(text, author);

    const buttons = document.createElement("div");
    buttons.className = "favorite-buttons";

    const viewButton = document.createElement("button");
    viewButton.type = "button";
    viewButton.textContent = "View";
    viewButton.setAttribute("aria-label", `View quote by ${quote.author}`);

    viewButton.addEventListener("click", () => {
      addToHistory(quote);
      displayQuote(quote);
      updateFavoriteButton();
      showStatus("Favorite quote loaded.");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove quote by ${quote.author}`);

    removeButton.addEventListener("click", () => {
      favorites = favorites.filter(item => item.text !== quote.text);
      saveFavorites();
      renderFavorites();
      showStatus("Favorite removed.");
    });

    buttons.append(viewButton, removeButton);
    item.append(content, buttons);
    favoritesList.appendChild(item);
  });

  updateFavoriteButton();
}

favoriteBtn.addEventListener("click", () => {
  if (isFavorite(currentQuote)) {
    favorites = favorites.filter(
      quote => quote.text !== currentQuote.text
    );
    showStatus("Removed from favorites.");
  } else {
    favorites.push(currentQuote);
    showStatus("Added to your favorites!");
  }

  saveFavorites();
  renderFavorites();
});

copyBtn.addEventListener("click", async () => {
  const textToCopy = `“${currentQuote.text}” — ${currentQuote.author}`;

  try {
    await navigator.clipboard.writeText(textToCopy);
    showStatus("Quote copied to clipboard!");
  } catch {
    showStatus("Clipboard access is unavailable in this browser.");
  }
});

toggleFavoritesBtn.addEventListener("click", () => {
  const isVisible = !favoritesList.hidden;
  favoritesList.hidden = isVisible;
  toggleFavoritesBtn.textContent = isVisible ? "Show ↓" : "Hide ↑";
  toggleFavoritesBtn.setAttribute("aria-expanded", String(!isVisible));
});

renderFavorites();
