(() => {
  const Timer = {
    interval: null,

    start(seconds, onTick, onComplete) {
      this.stop();
      let remaining = Number(seconds);

      onTick(remaining);

      this.interval = setInterval(() => {
        remaining = Math.max(0, remaining - 1);
        onTick(remaining);

        if (remaining === 0) {
          this.stop();
          onComplete();
        }
      }, 1000);
    },

    stop() {
      if (this.interval !== null) clearInterval(this.interval);
      this.interval = null;
    }
  };

  window.TypingTimer = Timer;
})();
