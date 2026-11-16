(() => {
  const App = window.ExpenseApp;

  App.setBudget = function(category, limit) {
    const amount = Number(limit);
    if (!Number.isFinite(amount) || amount <= 0) throw new Error("Enter a valid budget.");
    const existing = this.state.budgets.find(item => item.category === category);
    if (existing) existing.limit = amount;
    else this.state.budgets.push({ id: this.id(), category, limit: amount });
    this.save();
  };

  App.deleteBudget = function(id) {
    this.state.budgets = this.state.budgets.filter(item => item.id !== id);
    this.save();
  };

  App.spentByCategory = function(category) {
    const month = this.month();
    return this.state.transactions
      .filter(item => item.type === "expense" && item.category === category && this.month(item.date) === month)
      .reduce((sum, item) => sum + item.amount, 0);
  };

  App.renderBudgets = function() {
    const target = document.getElementById("budget-list");
    if (!this.state.budgets.length) {
      target.innerHTML = '<p class="empty-state">No budgets set yet.</p>';
      return;
    }
    target.innerHTML = this.state.budgets.map(item => {
      const spent = this.spentByCategory(item.category);
      const percent = Math.min(100, spent / item.limit * 100);
      return `<div class="budget-item">
        <div class="budget-top">
          <strong>${this.escape(item.category)}</strong>
          <span>${this.money(spent)} / ${this.money(item.limit)}</span>
        </div>
        <div class="progress-track"><div class="progress-fill ${spent > item.limit ? "over" : ""}" style="width:${percent}%"></div></div>
        <div class="budget-top">
          <small>${Math.round(spent / item.limit * 100)}% used</small>
          <button class="delete-button" data-delete-budget="${this.escape(item.id)}">Remove</button>
        </div>
      </div>`;
    }).join("");
  };
})();
