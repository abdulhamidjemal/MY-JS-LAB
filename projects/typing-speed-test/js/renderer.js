(() => {
  const Renderer = {
    render(passage, typed) {
      passage.innerHTML = "";

      [...passageText].forEach((character, index) => {
        const span = document.createElement("span");
        span.textContent = character;

        if (index < typed.length) {
          span.className =
            typed[index] === character ? "correct" : "incorrect";
        } else if (index === typed.length) {
          span.className = "current";
        }

        passage.appendChild(span);
      });
    }
  };

  let passageText = "";

  Renderer.setPassage = (text) => {
    passageText = text;
  };

  window.TypingRenderer = Renderer;
})();
