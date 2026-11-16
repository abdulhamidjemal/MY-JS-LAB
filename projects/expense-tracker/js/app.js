(() => {
  const App = window.ExpenseApp;

  App.load();
  document.getElementById("transaction-date").value = App.today();

  const savedTheme = localStorage.getItem("abdi-expense-theme");
  if (savedTheme === "light") document.body.classList.add("light");

  document.getElementById("theme-toggle").addEventListener("click", () => {
    document.body.classList.toggle("light");
    localStorage.setItem("abdi-expense-theme",
      document.body.classList.contains("light") ? "light" : "dark");
  });

  document.getElementById("transaction-form").addEventListener("submit", event => {
    event.preventDefault();
    try {
      App.addTransaction({
        type: document.getElementById("transaction-type").value,
        amount: document.getElementById("amount").value,
        category: document.getElementById("category").value,
        date: document.getElementById("transaction-date").value,
        description: document.getElementById("description").value
      });
      event.target.reset();
      document.getElementById("transaction-date").value = App.today();
      App.refresh();
      App.notify("Transaction added successfully.");
    } catch (error) {
      App.notify(error.message);
    }
  });

  document.getElementById("budget-form").addEventListener("submit", event => {
    event.preventDefault();
    try {
      App.setBudget(
        document.getElementById("budget-category").value,
        document.getElementById("budget-limit").value
      );
      event.target.reset();
      App.refresh();
      App.notify("Budget saved successfully.");
    } catch (error) {
      App.notify(error.message);
    }
  });

  document.getElementById("transaction-list").addEventListener("click", event => {
    const button = event.target.closest("[data-delete]");
    if (!button) return;
    if (!confirm("Delete this transaction?")) return;
    App.deleteTransaction(button.dataset.delete);
    App.refresh();
    App.notify("Transaction deleted.");
  });

  document.getElementById("budget-list").addEventListener("click", event => {
    const button = event.target.closest("[data-delete-budget]");
    if (!button) return;
    App.deleteBudget(button.dataset.deleteBudget);
    App.refresh();
    App.notify("Budget removed.");
  });

  ["search-input", "type-filter", "category-filter", "sort-filter"].forEach(id => {
    document.getElementById(id).addEventListener("input", () => App.renderTransactions());
  });

  document.getElementById("export-csv").addEventListener("click", () => App.exportCSV());
  document.getElementById("backup-json").addEventListener("click", () => App.exportJSON());

  document.getElementById("import-json").addEventListener("change", async event => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      if (!confirm("Importing a backup replaces the current transactions and budgets. Continue?")) return;
      await App.importJSON(file);
      App.notify("Backup imported successfully.");
    } catch (error) {
      App.notify(error.message || "Could not import backup.");
    } finally {
      event.target.value = "";
    }
  });

  App.refresh();
})();
