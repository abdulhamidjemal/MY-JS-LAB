export type CountdownCallback = (value: number) => void;

export function createCountdown(
  seconds: number,
  onTick: CountdownCallback,
  onComplete: () => void
): ReturnType<typeof setInterval> {
  let remaining = seconds;

  onTick(remaining);

  const timer = setInterval(() => {
    remaining--;

    if (remaining <= 0) {
      clearInterval(timer);
      onComplete();
      return;
    }

    onTick(remaining);
  }, 1000);

  return timer;
}

export function cancelCountdown(
  timer: ReturnType<typeof setInterval>
): void {
  clearInterval(timer);
}
