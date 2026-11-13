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
