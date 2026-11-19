(() => {
  const Keyboard = {
    init(callbacks) {
      document.addEventListener("keydown", (event) => {
        const active = document.activeElement;
        const typing = active && active.id === "typing-input";

        if (event.key === "Escape" && callbacks.restart) {
          callbacks.restart();
        }

        if (
          event.key === "Enter" &&
          !typing &&
          callbacks.start
        ) {
          callbacks.start();
        }
      });
    }
  };

  window.TypingKeyboard = Keyboard;
})();
