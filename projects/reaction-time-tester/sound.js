export function createSound() {
  let enabled = true;

  function beep(frequency = 600, duration = 100) {
    if (!enabled) return;

    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;

      const context = new Audio();
      const oscillator = context.createOscillator();
      const gain = context.createGain();

      oscillator.frequency.value = frequency;
      gain.gain.value = 0.07;

      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + duration / 1000);
      oscillator.onended = () => context.close();
    } catch {
      // Audio is optional.
    }
  }

  return {
    beep,
    setEnabled(value) { enabled = Boolean(value); }
  };
}
