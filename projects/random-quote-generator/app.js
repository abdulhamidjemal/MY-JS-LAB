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

