(() => {
  let passageText = "";

  const Renderer = {
    setPassage(text) {
      passageText = String(text || "");
    },

    render(container, typed = "") {
      if (!container) return;

      const fragment = document.createDocumentFragment();

      [...passageText].forEach((character, index) => {
        const span = document.createElement("span");
        span.textContent = character;

        if (index < typed.length) {
          span.className =
            typed[index] === character ? "correct" : "incorrect";
        } else if (index === typed.length) {
          span.className = "current";
        }

        fragment.appendChild(span);
      });

      container.replaceChildren(fragment);
    }
  };

  window.TypingRenderer = Renderer;
})();
