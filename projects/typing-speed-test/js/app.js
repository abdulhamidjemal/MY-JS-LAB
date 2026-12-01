(() => {
  const $ = (id) => document.getElementById(id);
  const input = $("typing-input");
  const passage = $("passage");
  const duration = $("duration");
  const startButton = $("start-btn");
  const restartButton = $("restart-btn");
  const message = $("message");
  const timeDisplay = $("time");
  const bestDisplay = $("best-score");
  const historyList = $("history-list");

  const App = {
    renderHistory(records) {
      if (!historyList) return;
      historyList.replaceChildren();
      records.slice(-5).reverse().forEach((record) => {
        const item = document.createElement("li");
        const date = new Date(record.date).toLocaleDateString();
        item.textContent = `${record.wpm} WPM · ${record.accuracy}% accuracy · ${date}`;
        historyList.appendChild(item);
      });
    },

    renderInsights(records) {
      const element = $("analytics-trend");
      if (!element) return;

      if (records.length < 2) {
        element.textContent = "Complete at least two tests to see your progress.";
        return;
      }

      const latest = records[0];
      const previous = records[1];
      const difference = Math.round(latest.wpm - previous.wpm);

      if (difference > 0) {
        element.textContent = `Your latest test improved by ${difference} WPM compared with your previous test.`;
      } else if (difference < 0) {
        element.textContent = `Your latest test was ${Math.abs(difference)} WPM lower than your previous test. Keep practicing.`;
      } else {
        element.textContent = "Your WPM stayed the same as your previous test.";
      }
    },

    renderAnalytics(records) {
      const summary = window.TypingAnalytics.summarize(records);

      const values = {
        "analytics-total": summary.totalTests,
        "analytics-average": summary.averageWpm,
        "analytics-best": summary.bestWpm,
        "analytics-accuracy": `${summary.bestAccuracy}%`
      };

      Object.entries(values).forEach(([id, value]) => {
        const element = $(id);
        if (element) element.textContent = String(value);
      });
    },

    updateBest() {
      const best = window.TypingStorage.getBest();
      if (!bestDisplay) return;
      bestDisplay.textContent = best ? `${best} WPM` : "No completed tests yet.";
    },

    loadPassage() {
      window.TypingTimer.stop();
      window.TypingEngine.stop();
      window.TypingEngine.started = false;
      window.TypingEngine.finished = false;

      const text = window.TypingData.getRandom();
      passage.textContent = text;
      window.TypingRenderer.setPassage(text);
      window.TypingRenderer.render(passage);

      input.value = "";
      input.disabled = true;
      timeDisplay.textContent = duration.value;
      window.TypingStats.reset();
      window.TypingProgress.update(0, text.length);
      window.TypingResults.hide();

      startButton.disabled = false;
      startButton.textContent = "Start Test";
      message.textContent = "Press Start Test when you are ready.";
    },

    updateMetrics() {
      const metrics = window.TypingEngine.getMetrics(input.value);
      window.TypingStats.update(metrics);
      window.TypingRenderer.render(passage, input.value);
      window.TypingProgress.update(input.value.length, window.TypingEngine.text.length);
    },

    finish() {
      if (window.TypingEngine.finished) return;
      window.TypingTimer.stop();
      window.TypingEngine.finish();
      input.disabled = true;

      const metrics = window.TypingEngine.getMetrics(input.value);
      window.TypingStats.update(metrics);
      window.TypingResults.show(metrics);

      window.TypingStorage.saveBest(metrics.wpm);
      this.updateBest();

      const records = window.TypingHistory.add(metrics);
      this.renderHistory(records);
      this.renderAnalytics(records);
      this.renderInsights(records);

      startButton.disabled = false;
      startButton.textContent = "Test Completed";
      message.textContent = "Great work! Your test is complete.";
    },

    start() {
      if (window.TypingEngine.started || window.TypingEngine.finished) return;

      window.TypingEngine.start(passage.textContent, Number(duration.value));
      input.disabled = false;
      input.focus();
      startButton.disabled = true;
      message.textContent = "Start typing!";

      window.TypingTimer.start(
        Number(duration.value),
        (remaining) => { timeDisplay.textContent = remaining; },
        () => this.finish()
      );
    },

    init() {
      window.TypingTheme.init();
      this.updateBest();
      const records = window.TypingHistory.getAll();
      this.renderHistory(records);
      this.renderAnalytics(records);
      this.renderInsights(records);

      startButton.addEventListener("click", () => this.start());
      restartButton.addEventListener("click", () => this.loadPassage());
      $("again-btn").addEventListener("click", () => this.loadPassage());

      const clearHistoryButton = $("clear-history-btn");
      if (clearHistoryButton) {
        clearHistoryButton.addEventListener("click", () => {
          if (!window.confirm("Are you sure you want to clear your typing history?")) {
            return;
          }

          if (!window.TypingHistory.clear()) {
            message.textContent = "Could not clear history. Storage may be unavailable.";
            return;
          }

          const records = window.TypingHistory.getAll();
          this.renderHistory(records);
          this.renderAnalytics(records);
      this.renderInsights(records);
          message.textContent = "Typing history cleared successfully.";
        });
      }
      duration.addEventListener("change", () => this.loadPassage());

      input.addEventListener("input", () => {
        if (!window.TypingEngine.started) return;

        if (input.value.length > window.TypingEngine.text.length) {
          input.value = input.value.slice(0, window.TypingEngine.text.length);
        }

        this.updateMetrics();

        if (input.value.length === window.TypingEngine.text.length) {
          this.finish();
        }
      });

      window.TypingKeyboard.init({
        start: () => this.start(),
        restart: () => this.loadPassage()
      });

      this.loadPassage();
    }
  };

  window.TypingApp = App;
  App.init();
})();
