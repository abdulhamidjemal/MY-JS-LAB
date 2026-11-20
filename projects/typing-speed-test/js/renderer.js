(() => {
  let passageText = "";

  const Renderer = {
    setPassage(text) {
      passageText = text;
    },

    render(container, typed) {
      container.replaceChildren();

      [...passageText].forEach((character, index) => {
        const span = document.createElement("span");
        span.textContent = character;

        if (index < typed.length) {
          span.className =
            typed[index] === character ? "correct" : "incorrect";
        } else if (index === typed.length) {
          span.className = "current";
        }

        container.appendChild(span);
      });
    }
  };

  window.TypingRenderer = Renderer;
})();
