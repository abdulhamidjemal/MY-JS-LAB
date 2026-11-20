(() => {
  const Engine = {
    text: "",
    started: false,
    finished: false,
    startTime: 0,
    endTime: 0,
    duration: 60,
    remaining: 60,
    interval: null,

    start(text, duration) {
      this.stop();
      this.text = text;
      this.duration = duration;
      this.remaining = duration;
      this.started = true;
      this.finished = false;
      this.startTime = Date.now();
      this.endTime = 0;
      return true;
    },

    stop() {
      if (this.interval !== null) clearInterval(this.interval);
      this.interval = null;
    },

    finish() {
      if (this.finished) return;
      this.endTime = Date.now();
      this.stop();
      this.finished = true;
      this.started = false;
    },

    getMetrics(input) {
      let correct = 0;
      let errors = 0;

      for (let i = 0; i < input.length; i++) {
        if (input[i] === this.text[i]) correct++;
        else errors++;
      }

      const end = this.endTime || Date.now();
      const elapsed = Math.max(1, (end - this.startTime) / 60000);
      const accuracy = input.length
        ? Math.round((correct / input.length) * 100)
        : 100;

      return {
        correct,
        errors,
        wpm: Math.round((correct / 5) / elapsed),
        accuracy,
        characters: input.length,
        elapsedSeconds: Math.round((end - this.startTime) / 1000)
      };
    }
  };

  window.TypingEngine = Engine;
})();
