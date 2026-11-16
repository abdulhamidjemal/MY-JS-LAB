(() => {
  const App = window.ExpenseApp;

  App.monthlyTotals = function() {
    const month = this.month();
    const current = this.state.transactions.filter(item => this.month(item.date) === month);
    return {
      income: current.filter(item => item.type === "income").reduce((s, x) => s + x.amount, 0),
      expenses: current.filter(item => item.type === "expense").reduce((s, x) => s + x.amount, 0)
    };
  };

  App.renderDashboard = function() {
    const totals = this.monthlyTotals();
    const balance = totals.income - totals.expenses;
    const rate = totals.income > 0 ? balance / totals.income * 100 : 0;

    document.getElementById("total-balance").textContent = this.money(balance);
    document.getElementById("total-income").textContent = this.money(totals.income);
    document.getElementById("total-expenses").textContent = this.money(totals.expenses);
    document.getElementById("savings-rate").textContent = `${rate.toFixed(1)}%`;
    document.getElementById("today-label").textContent =
      new Date().toLocaleDateString(undefined, { weekday:"long", month:"long", day:"numeric", year:"numeric" });

    this.renderChart();
  };

  App.renderChart = function() {
    const month = this.month();
    const groups = {};
    this.state.transactions
      .filter(x => x.type === "expense" && this.month(x.date) === month)
      .forEach(x => groups[x.category] = (groups[x.category] || 0) + x.amount);

    const entries = Object.entries(groups).sort((a,b) => b[1] - a[1]);
    const max = Math.max(1, ...entries.map(x => x[1]));
    const target = document.getElementById("expense-chart");

    target.innerHTML = entries.length ? entries.map(([category, amount]) => `
      <div class="chart-row">
        <span>${this.escape(category)}</span>
        <div class="chart-bar"><span style="width:${amount/max*100}%"></span></div>
        <strong>${this.money(amount)}</strong>
      </div>`).join("") :
      '<p class="empty-state">Add expenses to see your spending breakdown.</p>';
  };

  App.refresh = function() {
    this.renderDashboard();
    this.renderTransactions();
    this.renderBudgets();
  };
})();
