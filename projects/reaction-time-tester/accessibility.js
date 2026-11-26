export function announce(message) {
  let region = document.getElementById("game-announcer");

  if (!region) {
    region = document.createElement("div");
    region.id = "game-announcer";
    region.setAttribute("aria-live", "polite");
    region.setAttribute("aria-atomic", "true");

    Object.assign(region.style, {
      position: "absolute",
      width: "1px",
      height: "1px",
      padding: "0",
      margin: "-1px",
      overflow: "hidden",
      clip: "rect(0, 0, 0, 0)",
      whiteSpace: "nowrap",
      border: "0"
    });

    document.body.appendChild(region);
  }

  region.textContent = message;
}

export function setReducedMotionSupport() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
