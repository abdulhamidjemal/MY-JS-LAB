(() => {
  const Progress = {
    update(typed, total) {
      const safeTotal = Math.max(0, Number(total) || 0);
      const safeTyped = Math.min(
        safeTotal,
        Math.max(0, Number(typed) || 0)
      );

      const percentage = safeTotal
        ? Math.round((safeTyped / safeTotal) * 100)
        : 0;

      const element = document.getElementById("progress-bar");

      if (element) {
        element.style.width = `${percentage}%`;

        const track = element.parentElement;

        if (track) {
          track.setAttribute("aria-valuenow", String(percentage));
          track.setAttribute(
            "aria-valuetext",
            `${safeTyped} of ${safeTotal} characters completed`
          );
        }
      }

      const label = document.getElementById("progress");

      if (label) {
        label.textContent = `${safeTyped} / ${safeTotal} characters`;
      }

      return percentage;
    }
  };

  window.TypingProgress = Progress;
})();
