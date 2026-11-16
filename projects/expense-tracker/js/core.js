window.ExpenseApp = {
  state: { transactions: [], budgets: [] },
  currency: "USD",
  money(value) {
    return new Intl.NumberFormat(undefined, {
      style: "currency", currency: this.currency
    }).format(Number(value) || 0);
  },
  today() {
    const date = new Date();
    const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  },
  month(date = this.today()) { return date.slice(0, 7); },
  id() {
    return crypto.randomUUID ? crypto.randomUUID() :
      `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  },
  escape(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
    })[char]);
  },
  notify(message) {
    const output = document.getElementById("backup-message");
    if (output) output.textContent = message;
  }
};
