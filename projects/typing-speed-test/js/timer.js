(() => {
  const Timer = {
    interval: null,

    start(seconds, onTick, onComplete) {
      this.stop();

      const requested = Number(seconds);
      const total = Number.isFinite(requested) ? Math.max(1, Math.floor(requested)) : 60;
      const deadline = Date.now() + total * 1000;
      let previous = -1;

      const tick = () => {
        const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));

        if (remaining !== previous) {
          previous = remaining;
          if (typeof onTick === "function") onTick(remaining);
        }

        if (remaining === 0) {
          this.stop();
          if (typeof onComplete === "function") onComplete();
        }
      };

      tick();
      if (previous > 0) this.interval = setInterval(tick, 200);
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
