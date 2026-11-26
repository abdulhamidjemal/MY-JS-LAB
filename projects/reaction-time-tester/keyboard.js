export function attachKeyboardShortcuts(actions) {
  function handleKeydown(event) {
    if (["INPUT", "TEXTAREA", "SELECT"].includes(event.target.tagName)) return;

    if (event.code === "Space") {
      event.preventDefault();
      actions.click();
    }

    if (event.key.toLowerCase() === "r") {
      actions.reset();
    }

    if (event.key.toLowerCase() === "s") {
      actions.start();
    }
  }

  window.addEventListener("keydown", handleKeydown);

  return () => window.removeEventListener("keydown", handleKeydown);
}
