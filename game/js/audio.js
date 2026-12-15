// Procedural festival sounds with WebAudio: pentatonic plucks that climb
// with the combo, a soft thud for mistakes, a hint chime and a win arpeggio.
// The context is created on the first user gesture, never before.

const PENTATONIC_STEPS = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];

export function createFestivalAudio() {
  let context = null;
  let muted = false;

  function ensureAudioContext() {
    if (!context) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return null;
      context = new AudioCtor();
    }
    if (context.state === 'suspended') context.resume();
    return context;
  }

  function playTone(frequency, startDelay, duration, type, volume) {
    if (muted) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const start = ctx.currentTime + startDelay;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.05);
  }

  function playFoundPluck(comboStreak) {
    const step = PENTATONIC_STEPS[Math.min(comboStreak, PENTATONIC_STEPS.length - 1)];
    const frequency = 523.25 * Math.pow(2, step / 12);
    playTone(frequency, 0, 0.42, 'triangle', 0.22);
    playTone(frequency * 2, 0, 0.2, 'sine', 0.07);
  }

  function playWrongThud() {
    playTone(130, 0, 0.22, 'sine', 0.2);
    playTone(87, 0.02, 0.28, 'triangle', 0.14);
  }

  function playHintChime() {
    playTone(1318.5, 0, 0.5, 'sine', 0.12);
    playTone(1760, 0.12, 0.55, 'sine', 0.1);
  }

  function playWinArpeggio() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((frequency, index) => {
      playTone(frequency, index * 0.13, 0.6, 'triangle', 0.2);
    });
  }

  function playBellToll() {
    playTone(392, 0, 0.9, 'sine', 0.18);
    playTone(392, 0.45, 1.1, 'sine', 0.15);
  }

  function toggleMuted() {
    muted = !muted;
    return muted;
  }

  function unlockOnGesture() {
    ensureAudioContext();
  }

  return {
    playFoundPluck,
    playWrongThud,
    playHintChime,
    playWinArpeggio,
    playBellToll,
    toggleMuted,
    unlockOnGesture,
    isMuted: () => muted,
  };
}
