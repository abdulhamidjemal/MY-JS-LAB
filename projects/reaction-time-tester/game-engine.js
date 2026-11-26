export function createGameEngine({ onUpdate, onResult, getDifficulty }) {
  let state = "ready";
  let startTime = 0;
  let waitTimer = null;
  let countdownTimer = null;

  function update(next, text, hint) {
    state = next;
    onUpdate({ state, text, hint });
  }

  function cancel() {
    clearTimeout(waitTimer);
    clearInterval(countdownTimer);
  }

  function start() {
    if (["countdown", "waiting", "go"].includes(state)) return;
    cancel();
    update("countdown", "Get ready...", "Challenge starting");

    let count = 3;
    countdownTimer = setInterval(() => {
      update("countdown", String(count), "Get ready!");
      count--;

      if (count < 0) {
        clearInterval(countdownTimer);
        update("waiting", "Wait for green...", "Do not click yet!");

        const level = getDifficulty();
        const delay = level.min + Math.random() * (level.max - level.min);

        waitTimer = setTimeout(() => {
          update("go", "CLICK NOW!", "React as quickly as possible");
          startTime = performance.now();
        }, delay);
      }
    }, 700);
  }

  function click() {
    if (state === "waiting") {
      cancel();
      update("early", "Too early!", "Wait for the green signal");
      return "early";
    }

    if (state === "go") {
      const score = Math.round(performance.now() - startTime);
      update("result", score + " ms", "Your reaction time");
      onResult(score);
      return score;
    }

    return null;
  }

  function reset() {
    cancel();
    update("ready", "Ready for a new challenge?", "Press START when ready");
  }

  return { start, click, reset, get state() { return state; } };
}
