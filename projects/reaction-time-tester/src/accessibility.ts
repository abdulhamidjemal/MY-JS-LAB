export function announce(
  message: string,
  element: HTMLElement
): void {
  element.setAttribute("aria-live", "polite");
  element.textContent = message;
}

export function setReducedMotion(
  enabled: boolean
): void {
  document.documentElement.classList.toggle(
    "reduce-motion",
    enabled
  );
}

export function focusElement(
  element: HTMLElement | null
): void {
  element?.focus();
}
