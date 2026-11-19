(() => {
  const Timer = {
    interval: null,

    start(seconds, onTick, onComplete) {
      this.stop();

      let remaining = seconds;
      onTick(remaining);

      this.interval = setInterval(() => {
        remaining--;
        onTick(remaining);

        if (remaining <= 0) {
          this.stop();
          onComplete();
        }
      }, 1000);
    },

    stop() {
      if (this.interval !== null) {
        clearInterval(this.interval);
      }

      this.interval = null;
    }
  };

  window.TypingTimer = Timer;
})();
