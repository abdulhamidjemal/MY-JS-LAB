(() => {
  const Progress = {
    update(typed, total) {
      const percentage = total
        ? Math.min(100, Math.round((typed / total) * 100))
        : 0;

      const element = document.getElementById("progress-bar");

      if (element) {
        element.style.width = `${percentage}%`;
        const track = element.parentElement;

        if (track) {
          track.setAttribute("aria-valuenow", String(percentage));
          track.setAttribute("aria-valuetext", `${percentage}% completed`);
        }
      }

      return percentage;
    }
  };

  window.TypingProgress = Progress;
})();
