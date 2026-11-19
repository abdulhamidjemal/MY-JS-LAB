(() => {
  const Progress = {
    update(typed, total) {
      const percentage = total
        ? Math.min(100, Math.round((typed / total) * 100))
        : 0;

      const element = document.getElementById("progress-bar");

      if (element) {
        element.style.width = `${percentage}%`;
      }

      return percentage;
    }
  };

  window.TypingProgress = Progress;
})();
