// hotspots.js — the three things in the room Mira can use.
//
// Telescope (on the table), sea chest (by the rug), lantern (hanging from
// the beam). Each hotspot knows its rectangle, the verb the cursor shows,
// and what happens when Mira clicks it. The puzzle chain runs here:
// telescope first (she spots the ship), then the chest with her key (the
// oil), then the lantern with the oil (the light returns). Bram remembers
// every step, so a hotspot that cannot help yet answers with a nudge, never
// with silence.

import { STEP, ITEM, hasItem, addItem, advanceTo } from './state.js';
import { lineFor, nudgeLine, examineText } from './dialogue.js';

export const HOTSPOTS = Object.freeze([
  {
    id: 'telescope',
    name: 'Teleskop Kuningan',
    rect: { x: 288, y: 330, width: 128, height: 96 },
    labelAt: { x: 352, y: 442 },
  },
  {
    id: 'chest',
    name: 'Peti Laut',
    rect: { x: 544, y: 420, width: 174, height: 112 },
    labelAt: { x: 631, y: 540 - 4 },
  },
  {
    id: 'lantern',
    name: 'Lentera',
    rect: { x: 566, y: 84, width: 68, height: 84 },
    labelAt: { x: 600, y: 180 },
  },
]);

export function hotspotAt(px, py) {
  for (const h of HOTSPOTS) {
    const r = h.rect;
    if (px >= r.x && px <= r.x + r.width && py >= r.y && py <= r.y + r.height) return h;
  }
  return null;
}

// The verb the cursor and the tooltip show for this hotspot right now.
export function verbFor(hotspot, state) {
  if (hotspot.id === 'telescope') return state.step === 0 ? 'Lihat' : 'Lihat lagi';
  if (hotspot.id === 'chest') {
    if (state.step >= 2) return 'Lihat';
    return hasItem(state, ITEM.KEY) ? 'Buka' : 'Lihat';
  }
  if (hotspot.id === 'lantern') {
    if (state.step >= 3) return 'Lihat';
    return state.step >= 2 ? 'Nyalakan' : 'Lihat';
  }
  return 'Lihat';
}

// The replay button, drawn only on the ending banner. Its rect lives here
// so the click handler can find it next to the hotspots.
export const REPLAY_BUTTON = Object.freeze({ x: 400, y: 452, width: 160, height: 44 });

export function replayAt(px, py) {
  const r = REPLAY_BUTTON;
  return px >= r.x && px <= r.x + r.width && py >= r.y && py <= r.y + r.height;
}

// Run one click on a hotspot. Returns an object describing what happened so
// the caller can play the right sound and say the right line:
// { kind: 'advance' | 'examine' | 'nudge', line: {speaker, text}, sound }.
export function activateHotspot(hotspot, state) {
  if (state.finished) {
    return { kind: 'examine', line: lineFor('lit', state), sound: 'soft' };
  }

  if (hotspot.id === 'telescope') {
    if (state.step === 0) {
      advanceTo(state, STEP.SPOTTED);
      return { kind: 'advance', line: lineFor('telescope', state), sound: 'chime' };
    }
    return { kind: 'examine', line: lineFor('telescope', state), sound: 'soft', narration: examineText('telescope', state) };
  }

  if (hotspot.id === 'chest') {
    if (state.step === 0) {
      state.nudges += 1;
      return { kind: 'nudge', line: nudgeLine(state), sound: 'soft' };
    }
    if (state.step === 1) {
      advanceTo(state, STEP.CHEST_OPEN);
      addItem(state, ITEM.OIL);
      return { kind: 'advance', line: lineFor('chest', state), sound: 'chime' };
    }
    return { kind: 'examine', line: lineFor('chest', state), sound: 'soft', narration: examineText('chest', state) };
  }

  // Lantern.
  if (state.step < 2) {
    state.nudges += 1;
    return { kind: 'nudge', line: lineFor('lantern', state), sound: 'soft', narration: examineText('lantern', state) };
  }
  advanceTo(state, STEP.LIT);
  return { kind: 'advance', line: lineFor('lantern', state), sound: 'fanfare' };
}

// Draw the gold dashed outline and the name chip under every hotspot, so the
// three usable things read as usable at a glance — even before the player
// hovers. The hovered one glows brighter and shows its verb.
export function drawHotspotMarkers(ctx, state, t) {
  const pulse = 0.55 + Math.sin(t / 450) * 0.25;
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const h of HOTSPOTS) {
    const r = h.rect;
    const hovered = state.hoveredHotspot === h.id;
    const done =
      (h.id === 'telescope' && state.step >= 1) ||
      (h.id === 'chest' && state.step >= 2) ||
      (h.id === 'lantern' && state.step >= 3);
    ctx.strokeStyle = done
      ? `rgba(120,220,140,${hovered ? 1 : 0.75})`
      : `rgba(244,201,93,${hovered ? 1 : pulse})`;
    ctx.lineWidth = hovered ? 3 : 2;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.roundRect(r.x, r.y, r.width, r.height, 10);
    ctx.stroke();
    ctx.setLineDash([]);
    // Name chip.
    const label = h.labelAt;
    ctx.font = 'bold 12px Georgia, serif';
    const w = ctx.measureText(h.name).width + 18;
    ctx.fillStyle = hovered ? 'rgba(60,40,10,0.95)' : 'rgba(20,12,6,0.8)';
    ctx.beginPath();
    ctx.roundRect(label.x - w / 2, label.y - 11, w, 22, 10);
    ctx.fill();
    ctx.strokeStyle = done ? '#78dc8c' : '#f4c95d';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = done ? '#c8f0d0' : '#f4c95d';
    ctx.fillText((done ? '✓ ' : '') + h.name, label.x, label.y + 1);
    // Verb tooltip above the hotspot while hovered.
    if (hovered) {
      const verb = verbFor(h, state);
      ctx.font = 'bold 13px Georgia, serif';
      const vw = ctx.measureText(verb).width + 20;
      const vx = Math.min(Math.max(r.x + r.width / 2, vw / 2 + 6), 960 - vw / 2 - 6);
      const vy = Math.max(r.y - 18, 14);
      ctx.fillStyle = '#f4c95d';
      ctx.beginPath();
      ctx.roundRect(vx - vw / 2, vy - 12, vw, 24, 12);
      ctx.fill();
      ctx.fillStyle = '#241408';
      ctx.fillText(verb, vx, vy + 1);
    }
  }
  ctx.restore();
}
