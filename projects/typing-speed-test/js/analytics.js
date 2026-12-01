(() => {
  const Analytics = {
    summarize(records = []) {
      const valid = records.filter((record) =>
        record &&
        Number.isFinite(record.wpm) &&
        Number.isFinite(record.accuracy) &&
        Number.isFinite(record.errors)
      );

      if (!valid.length) {
        return {
          totalTests: 0,
          averageWpm: 0,
          bestWpm: 0,
          bestAccuracy: 0,
          totalErrors: 0
        };
      }

      const totalWpm = valid.reduce((sum, item) => sum + item.wpm, 0);
      const totalErrors = valid.reduce((sum, item) => sum + item.errors, 0);

      return {
        totalTests: valid.length,
        averageWpm: Math.round(totalWpm / valid.length),
        bestWpm: Math.max(...valid.map((item) => item.wpm)),
        bestAccuracy: Math.max(...valid.map((item) => item.accuracy)),
        totalErrors
      };
    }
  };

  window.TypingAnalytics = Analytics;
})();
