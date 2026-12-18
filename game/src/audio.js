// Tiny WebAudio synth for Starfall Duels: card snaps, hits, win fanfare.
// No audio files, no network — every sound is oscillators and noise.
let ctx = null, muted = false;
export function setMuted(v) { muted = v; }
export function isMuted() { return muted; }
function ensure() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, type = 'sine', vol = 0.12, slide = 0) {
  if (muted || !ensure()) return;
  const t = ctx.currentTime, osc = ctx.createOscillator(), gain = ctx.createGain();
  osc.type = type; osc.frequency.setValueAtTime(freq, t);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
  gain.gain.setValueAtTime(vol, t); gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(gain).connect(ctx.destination); osc.start(t); osc.stop(t + dur);
}
export const sfx = {
  click: () => tone(660, 0.06, 'triangle', 0.06),
  play: () => { tone(320, 0.12, 'triangle', 0.14, 240); tone(880, 0.08, 'sine', 0.05); },
  draw: () => tone(520, 0.07, 'sine', 0.05, 160),
  attack: () => tone(180, 0.16, 'sawtooth', 0.1, -110),
  hit: () => tone(110, 0.2, 'square', 0.1, -60),
  shield: () => tone(1180, 0.18, 'sine', 0.1, -300),
  freeze: () => tone(1500, 0.25, 'sine', 0.07, -700),
  win: () => [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.32, 'triangle', 0.14), i * 130)),
  lose: () => [392, 330, 262, 196].forEach((f, i) => setTimeout(() => tone(f, 0.34, 'triangle', 0.12), i * 150)),
  coin: () => { tone(990, 0.08, 'square', 0.05); setTimeout(() => tone(1320, 0.14, 'square', 0.05), 70); },
};
