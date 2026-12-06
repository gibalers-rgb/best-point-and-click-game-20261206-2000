// main.js — boot and the game loop for Mercusuar Senja.
//
// One canvas, one loop: read the mouse, ask the hotspots what it means,
// animate the chest lid and the lantern flame toward the state, and paint
// the scene, the markers, the dialogue box and the inventory strip. Input
// is mouse-first (hover shows the verb, click acts) with keyboard keys 1-3
// as a second way to use the three hotspots, R to replay, M to mute.

import { createState } from './state.js';
import { drawScene, drawTitle } from './scene.js';
import { drawInventory, slotAt, ITEM_INFO } from './inventory.js';
import { drawDialogueBox, lineFor } from './dialogue.js';
import {
  HOTSPOTS,
  hotspotAt,
  activateHotspot,
  drawHotspotMarkers,
  replayAt,
  REPLAY_BUTTON,
} from './hotspots.js';
import { playSound, unlockAudio, toggleMute } from './audio.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

const state = createState();
applyShot(state, new URLSearchParams(window.location.search));

// The mouse in canvas pixels (the canvas is 960x720; CSS may scale it).
function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 960,
    y: ((event.clientY - rect.top) / rect.height) * 720,
  };
}

function say(line, narration) {
  state.lastSpeaker = line.speaker;
  state.lastLine = line.text;
  // Only replace the narration when the caller passes one; a shot's preset
  // narration must survive the boot-time say().
  if (narration !== undefined) state.narration = narration;
  status.textContent = `${line.speaker}: ${line.text}`;
}

function restart() {
  const fresh = createState();
  Object.assign(state, fresh);
  applyShot(state, new URLSearchParams(window.location.search));
  say(lineFor('open', state));
}

canvas.addEventListener('pointermove', (event) => {
  const p = canvasPoint(event);
  const hotspot = hotspotAt(p.x, p.y);
  state.hoveredHotspot = hotspot ? hotspot.id : null;
  canvas.style.cursor = hotspot ? 'pointer' : 'default';
  if (state.hoveredHotspot) {
    const h = HOTSPOTS.find((item) => item.id === state.hoveredHotspot);
    canvas.title = h ? h.name : '';
  } else {
    canvas.title = '';
  }
});

canvas.addEventListener('pointerdown', () => unlockAudio());

canvas.addEventListener('click', (event) => {
  const p = canvasPoint(event);
  // The ending banner's replay button comes first.
  if (state.finished && replayAt(p.x, p.y)) {
    playSound('select');
    restart();
    return;
  }
  // Then the inventory strip: pick an item up, or put it back down.
  const slot = slotAt(state, p.x, p.y);
  if (slot >= 0) {
    const item = state.inventory[slot];
    state.selectedItem = state.selectedItem === item ? null : item;
    playSound('select');
    if (state.selectedItem) {
      state.narration = ITEM_INFO[item].hint;
    }
    return;
  }
  // Then the three hotspots.
  const hotspot = hotspotAt(p.x, p.y);
  if (!hotspot) return;
  const result = activateHotspot(hotspot, state);
  say(result.line, result.narration || '');
  playSound(result.sound);
  if (result.kind === 'advance' && hotspot.id === 'chest') {
    state.narration = 'Di dalam peti: kaleng minyak lentera, masih penuh.';
  }
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'm' || event.key === 'M') {
    toggleMute();
    return;
  }
  if (event.key === 'r' || event.key === 'R') {
    restart();
    return;
  }
  const index = ['1', '2', '3'].indexOf(event.key);
  if (index === -1) return;
  const hotspot = HOTSPOTS[index];
  if (!hotspot) return;
  const result = activateHotspot(hotspot, state);
  say(result.line, result.narration || '');
  playSound(result.sound);
});

// Ease the chest lid and the lantern flame toward where the state says
// they should be, so opening and lighting read as motion, not a cut.
function animateTowards(dt) {
  const targetLid = state.step >= 2 ? 1 : 0;
  const targetFlame = state.step >= 3 ? 1 : 0;
  const speed = dt / 450;
  state.chestOpenAmount += Math.max(-speed, Math.min(speed, targetLid - state.chestOpenAmount));
  state.flameAmount += Math.max(-speed, Math.min(speed, targetFlame - state.flameAmount));
}

function drawEnding(ctx, t) {
  // The ending banner: the night is saved, and Mira can play again.
  const alpha = 0.35 + Math.sin(t / 500) * 0.08;
  ctx.save();
  ctx.fillStyle = `rgba(12,8,4,${alpha})`;
  ctx.fillRect(0, 0, 960, 540);
  ctx.fillStyle = '#f4c95d';
  ctx.font = 'bold 40px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Cahaya kembali menyala', 480, 220);
  ctx.fillStyle = '#f2e6c8';
  ctx.font = 'italic 18px Georgia, serif';
  ctx.fillText('Kapal di kejauhan melihat mercusuar — dan pulang dengan selamat.', 480, 262);
  ctx.font = '16px Georgia, serif';
  ctx.fillText('Bram tersenyum. Senja berikutnya, Mira yang menjaga lentera.', 480, 292);
  // Replay button.
  const b = REPLAY_BUTTON;
  ctx.fillStyle = '#f4c95d';
  ctx.beginPath();
  ctx.roundRect(b.x, b.y, b.width, b.height, 10);
  ctx.fill();
  ctx.fillStyle = '#241408';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText('Main lagi (R)', 480, b.y + b.height / 2 + 1);
  ctx.restore();
}

let lastTime = 0;

function frame(time) {
  const dt = Math.min(50, time - lastTime || 16);
  lastTime = time;
  animateTowards(dt);
  drawScene(ctx, state, time);
  drawTitle(ctx);
  drawHotspotMarkers(ctx, state, time);
  drawDialogueBox(ctx, state);
  drawInventory(ctx, state);
  if (state.finished && state.flameAmount > 0.9) drawEnding(ctx, time);
  requestAnimationFrame(frame);
}

say({ speaker: state.lastSpeaker, text: state.lastLine });
requestAnimationFrame(frame);
