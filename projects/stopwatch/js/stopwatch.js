(() => {
  const Stopwatch = {
    startedAt: 0,
    elapsed: 0,
    running: false,
    laps: [],
    interval: null,

    getElapsed() {
      return this.running
        ? this.elapsed + (performance.now() - this.startedAt)
        : this.elapsed;
    },

    start() {
      if (this.running) return false;

      this.startedAt = performance.now();
      this.running = true;
      return true;
    },

    pause() {
      if (!this.running) return false;

      this.elapsed = this.getElapsed();
      this.running = false;
      return true;
    },

    reset() {
      this.running = false;
      this.elapsed = 0;
      this.startedAt = 0;
      this.laps = [];
    },

    addLap() {
      if (!this.running) return null;

      const total = this.getElapsed();
      const previous = this.laps[0]?.total || 0;

      const lap = {
        number: this.laps.length + 1,
        total,
        duration: total - previous
      };

      this.laps.unshift(lap);
      return lap;
    },

    formatTime(milliseconds) {
      const total = Math.max(0, Math.floor(milliseconds));
      const hours = Math.floor(total / 3600000);
      const minutes = Math.floor((total % 3600000) / 60000);
      const seconds = Math.floor((total % 60000) / 1000);
      const centiseconds = Math.floor((total % 1000) / 10);

      return [
        String(hours).padStart(2, "0"),
        String(minutes).padStart(2, "0"),
        String(seconds).padStart(2, "0")
      ].join(":") + "." + String(centiseconds).padStart(2, "0");
    }
  };

  window.Stopwatch = Stopwatch;
})();
