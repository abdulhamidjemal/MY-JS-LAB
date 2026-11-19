(() => {
  const Engine = {
    text: "",
    started: false,
    finished: false,
    startTime: 0,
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

      return true;
    },

    stop() {
      if (this.interval !== null) {
        clearInterval(this.interval);
      }

      this.interval = null;
    },

    finish() {
      this.stop();
      this.finished = true;
      this.started = false;
    },

    getMetrics(input) {
      let correct = 0;
      let errors = 0;

      for (let i = 0; i < input.length; i++) {
        if (input[i] === this.text[i]) {
          correct++;
        } else {
          errors++;
        }
      }

      const elapsed = Math.max(
        1,
        (Date.now() - this.startTime) / 60000
      );

      const wpm = Math.round((correct / 5) / elapsed);
      const accuracy = input.length
        ? Math.round((correct / input.length) * 100)
        : 100;

      return {
        correct,
        errors,
        wpm,
        accuracy,
        characters: input.length
      };
    }
  };

  window.TypingEngine = Engine;
})();
