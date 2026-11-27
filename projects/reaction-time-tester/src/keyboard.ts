export type KeyboardAction = () => void;

export function registerKeyboardControls(
  onStart: KeyboardAction,
  onClick: KeyboardAction,
  onReset: KeyboardAction
): () => void {
  function handleKeydown(event: KeyboardEvent): void {
    if (event.repeat) return;

    if (event.key === "Enter") {
      event.preventDefault();
      onStart();
    } else if (event.code === "Space") {
      event.preventDefault();
      onClick();
    } else if (event.key.toLowerCase() === "r") {
      onReset();
    }
  }

  window.addEventListener("keydown", handleKeydown);

  return () => {
    window.removeEventListener("keydown", handleKeydown);
  };
}
