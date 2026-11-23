(() => {
  const Keyboard = {
    init(callbacks = {}) {
      document.addEventListener("keydown", (event) => {
        if (event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;

        const active = document.activeElement;
        const typing = active && active.id === "typing-input";
        const editing = active && active.matches("input, textarea, select, button, [contenteditable=true], [role=textbox]");

        if (event.key === "Escape" && callbacks.restart) {
          event.preventDefault();
          callbacks.restart();
          return;
        }

        if (event.key === "Enter" && !typing && !editing && callbacks.start) {
          event.preventDefault();
          callbacks.start();
        }
      });
    }
  };

  window.TypingKeyboard = Keyboard;
})();
