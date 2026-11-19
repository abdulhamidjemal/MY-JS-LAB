(() => {
  const input = document.getElementById("typing-input");
  const passage = document.getElementById("passage");
  const duration = document.getElementById("duration");
  const startButton = document.getElementById("start-btn");
  const restartButton = document.getElementById("restart-btn");
  const message = document.getElementById("message");

  const App = {
    loadPassage() {
      window.TypingEngine.stop();
      window.TypingEngine.started = false;
      window.TypingEngine.finished = false;

      const text = window.TypingData.getRandom();

      passage.textContent = text;
      input.value = "";
      input.disabled = true;

      document.getElementById("time").textContent = duration.value;
      document.getElementById("wpm").textContent = "0";
      document.getElementById("accuracy").textContent = "100%";
      document.getElementById("errors").textContent = "0";
      document.getElementById("progress").textContent = "0 characters";

      document.getElementById("result").hidden = true;
      startButton.disabled = false;
      startButton.textContent = "Start Test";

      message.textContent = "Press Start Test when you're ready.";
    },

    start() {
      window.TypingEngine.start(
        passage.textContent,
        Number(duration.value)
      );

      input.disabled = false;
      input.focus();

      startButton.disabled = true;
      message.textContent = "Start typing!";
    }
  };

  startButton.addEventListener("click", () => App.start());
  restartButton.addEventListener("click", () => App.loadPassage());
  document.getElementById("again-btn").addEventListener("click", () => {
    App.loadPassage();
  });

  duration.addEventListener("change", () => App.loadPassage());

  App.loadPassage();
  window.TypingApp = App;
})();
