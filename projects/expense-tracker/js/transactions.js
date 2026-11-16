(() => {
  const App = window.ExpenseApp;

  App.addTransaction = function(data) {
    const amount = Number(data.amount);
    if (!Number.isFinite(amount) || amount <= 0) throw new Error("Enter a valid amount.");
    if (!data.date || !data.category) throw new Error("Complete the required fields.");

    this.state.transactions.push({
      id: this.id(),
      type: data.type === "income" ? "income" : "expense",
      amount: Math.round(amount * 100) / 100,
      category: data.category,
      date: data.date,
      description: String(data.description || "").trim().slice(0, 100),
      createdAt: new Date().toISOString()
    });
    this.save();
  };

  App.deleteTransaction = function(id) {
    this.state.transactions = this.state.transactions.filter(item => item.id !== id);
    this.save();
  };

  App.filteredTransactions = function() {
    const search = document.getElementById("search-input").value.toLowerCase().trim();
    const type = document.getElementById("type-filter").value;
    const category = document.getElementById("category-filter").value;
    const sort = document.getElementById("sort-filter").value;

    const items = this.state.transactions.filter(item => {
      const matchesSearch = `${item.description} ${item.category}`.toLowerCase().includes(search);
      return matchesSearch &&
        (type === "all" || item.type === type) &&
        (category === "all" || item.category === category);
    });

    return items.sort((a, b) => {
      if (sort === "oldest") return a.date.localeCompare(b.date);
      if (sort === "highest") return b.amount - a.amount;
      if (sort === "lowest") return a.amount - b.amount;
      return b.date.localeCompare(a.date);
    });
  };

  App.renderTransactions = function() {
    const body = document.getElementById("transaction-list");
    const items = this.filteredTransactions();
    body.innerHTML = items.map(item => `
      <tr>
        <td class="transaction-title">${this.escape(item.description || "Untitled")}</td>
        <td><span class="category-tag">${this.escape(item.category)}</span></td>
        <td>${this.escape(item.date)}</td>
        <td><span class="type-tag type-${item.type}">${item.type}</span></td>
        <td class="amount-${item.type}">${item.type === "income" ? "+" : "−"}${this.money(item.amount)}</td>
        <td><button class="delete-button" data-delete="${this.escape(item.id)}" aria-label="Delete transaction">Delete</button></td>
      </tr>`).join("");

    document.getElementById("empty-transactions").hidden = items.length !== 0;
    document.getElementById("transaction-count").textContent = `${items.length} records`;
  };
})();
