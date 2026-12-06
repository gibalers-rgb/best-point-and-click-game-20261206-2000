// audio.js — small synthesised sounds, WebAudio only, no audio files.
//
// The game is silent until the player first clicks (browsers demand a
// gesture before sound), then every action answers at once: a soft tick for
// a look, a two-note chime when a puzzle step lands, and a short rising
// arpeggio when the lantern lights. M toggles mute.

let context = null;
let muted = false;

export function isMuted() {
  return muted;
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

function ensureContext() {
  if (context) {
    if (context.state === 'suspended') void context.resume();
    return context;
  }
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  context = new AudioCtx();
  return context;
}

function tone(freq, startAt, length, type = 'sine', volume = 0.12) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, ctx.currentTime + startAt);
  gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + startAt + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startAt + length);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + startAt);
  osc.stop(ctx.currentTime + startAt + length + 0.05);
}

// Unlock the audio context on the first pointer gesture, as browsers require.
export function unlockAudio() {
  ensureContext();
}

export function playSound(kind) {
  if (muted) return;
  switch (kind) {
    case 'tick':
      tone(660, 0, 0.07, 'triangle', 0.06);
      break;
    case 'soft':
      tone(440, 0, 0.1, 'sine', 0.07);
      break;
    case 'select':
      tone(520, 0, 0.08, 'triangle', 0.08);
      tone(780, 0.07, 0.1, 'triangle', 0.07);
      break;
    case 'chime':
      tone(523, 0, 0.16, 'sine', 0.1);
      tone(784, 0.1, 0.22, 'sine', 0.1);
      break;
    case 'fanfare':
      [523, 659, 784, 1047].forEach((freq, i) => tone(freq, i * 0.11, 0.3, 'sine', 0.1));
      break;
    default:
      tone(440, 0, 0.08, 'sine', 0.06);
  }
}
