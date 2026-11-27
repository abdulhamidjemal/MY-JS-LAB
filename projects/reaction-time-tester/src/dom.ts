export function getElement<T extends HTMLElement>(
  selector: string
): T {
  const element = document.querySelector<T>(selector);

  if (!element) {
    throw new Error(`Missing required DOM element: ${selector}`);
  }

  return element;
}

export function setText(
  element: HTMLElement,
  text: string
): void {
  element.textContent = text;
}

export function setVisible(
  element: HTMLElement,
  visible: boolean
): void {
  element.hidden = !visible;
}

export function setDisabled(
  element: HTMLButtonElement,
  disabled: boolean
): void {
  element.disabled = disabled;
}
