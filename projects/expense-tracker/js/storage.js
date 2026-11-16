(() => {
  const App = window.ExpenseApp;
  const KEY = "abdi-expense-tracker-v1";

  App.save = function() {
    localStorage.setItem(KEY, JSON.stringify({
      version: 1,
      transactions: this.state.transactions,
      budgets: this.state.budgets
    }));
  };

  App.load = function() {
    try {
      const data = JSON.parse(localStorage.getItem(KEY) || "{}");
      this.state.transactions = Array.isArray(data.transactions) ? data.transactions : [];
      this.state.budgets = Array.isArray(data.budgets) ? data.budgets : [];
    } catch {
      this.state = { transactions: [], budgets: [] };
      this.notify("Stored data could not be read. Started with an empty tracker.");
    }
  };
})();
