(() => {
  const App = window.ExpenseApp;

  App.download = function(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  App.exportCSV = function() {
    const columns = ["date", "type", "category", "description", "amount"];
    const rows = this.state.transactions.map(item =>
      columns.map(key => `"${String(item[key] ?? "").replace(/"/g, '""')}"`).join(",")
    );
    this.download([columns.join(","), ...rows].join("\n"), "abdi-expenses.csv", "text/csv;charset=utf-8");
  };

  App.exportJSON = function() {
    this.download(JSON.stringify({
      version: 1,
      exportedAt: new Date().toISOString(),
      transactions: this.state.transactions,
      budgets: this.state.budgets
    }, null, 2), "abdi-expense-backup.json", "application/json");
  };

  App.importJSON = async function(file) {
    const data = JSON.parse(await file.text());
    if (!data || !Array.isArray(data.transactions) || !Array.isArray(data.budgets)) {
      throw new Error("Invalid backup file.");
    }

    const validTransactions = data.transactions.every(item =>
      item && typeof item.id === "string" &&
      ["income", "expense"].includes(item.type) &&
      Number.isFinite(Number(item.amount)) && Number(item.amount) > 0 &&
      typeof item.category === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(item.date)
    );
    const validBudgets = data.budgets.every(item =>
      item && typeof item.id === "string" &&
      typeof item.category === "string" &&
      Number.isFinite(Number(item.limit)) && Number(item.limit) > 0
    );
    if (!validTransactions || !validBudgets) throw new Error("Backup contains invalid records.");

    this.state.transactions = data.transactions;
    this.state.budgets = data.budgets;
    this.save();
    this.refresh();
  };
})();
