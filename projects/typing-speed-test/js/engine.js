(() => {
  const Engine = {
    text: "",
    started: false,
    finished: false,
    startTime: 0,
    endTime: 0,

    start(text, duration) {
      this.stop();
      this.text = String(text || "");
      const requestedDuration = Number(duration);
      this.duration = Number.isFinite(requestedDuration) ? Math.min(300, Math.max(1, Math.floor(requestedDuration))) : 60;
      this.started = true;
      this.finished = false;
      this.startTime = Date.now();
      this.endTime = 0;
    },

    stop() {
      if (this.interval) clearInterval(this.interval);
      this.interval = null;
    },

    finish() {
      if (this.finished) return;
      this.endTime = Date.now();
      this.finished = true;
      this.started = false;
      this.stop();
    },

    getMetrics(input = "") {
      input = String(input).slice(0, this.text.length);
      let correct = 0;
      let errors = 0;

      for (let i = 0; i < input.length; i++) {
        if (input[i] === this.text[i]) correct++;
        else errors++;
      }

      const end = this.endTime || Date.now();
      const elapsed = this.startTime ? Math.max(1000, end - this.startTime) : 1000;
      const minutes = elapsed / 60000;

      return {
        correct,
        errors,
        characters: input.length,
        wpm: Math.round((correct / 5) / minutes),
        grossWpm: Math.round((input.length / 5) / minutes),
        accuracy: input.length
          ? Math.round(correct / input.length * 100)
          : 100,
        elapsedMilliseconds: elapsed,
        elapsedSeconds: Math.floor(elapsed / 1000),
        elapsedMinutes: minutes
      };
    }
  };

  window.TypingEngine = Engine;
})();
