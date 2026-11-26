export function startCountdown(onTick, onDone) {
  let count = 3;
  onTick(count);

  const timer = setInterval(() => {
    count--;
    if (count > 0) {
      onTick(count);
    } else {
      clearInterval(timer);
      onDone();
    }
  }, 700);

  return () => clearInterval(timer);
}
