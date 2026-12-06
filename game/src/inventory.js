// inventory.js — what Mira carries, and the strip at the bottom of the screen.
//
// The strip always shows two objects from the very first frame (the brass key
// and the torn map), because Mira starts the story holding them. A third slot
// fills when she finds the lantern oil in the sea chest. Clicking a slot
// selects that item; the strip is drawn on the canvas, never as DOM, so the
// screenshots always show it exactly as the player sees it.

import { ITEM } from './state.js';

export const ITEM_INFO = Object.freeze({
  [ITEM.KEY]: { name: 'Kunci Kuningan', hint: 'Membuka peti laut' },
  [ITEM.MAP]: { name: 'Peta Sobek', hint: 'Kode mercusuar: 3 pendek, 1 panjang' },
  [ITEM.OIL]: { name: 'Minyak', hint: 'Minyak lentera — untuk menyalakan lentera' },
});

// Geometry of the strip, in canvas pixels (canvas is 960 x 720).
export const STRIP = Object.freeze({
  x: 24, y: 636, width: 912, height: 72,
  labelX: 40, labelY: 660,
  slotSize: 56, slotGap: 12, firstSlotX: 210, slotY: 644,
});

export function slotRect(index) {
  return {
    x: STRIP.firstSlotX + index * (STRIP.slotSize + STRIP.slotGap),
    y: STRIP.slotY,
    width: STRIP.slotSize,
    height: STRIP.slotSize,
  };
}

// Which slot, if any, holds the point (canvas coordinates). -1 means none.
export function slotAt(state, px, py) {
  for (let i = 0; i < state.inventory.length; i++) {
    const r = slotRect(i);
    if (px >= r.x && px <= r.x + r.width && py >= r.y && py <= r.y + r.height) return i;
  }
  return -1;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawKeyIcon(ctx, cx, cy, scale) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#e8b64c';
  ctx.fillStyle = '#e8b64c';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(-8, 0, 7, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-1, 0);
  ctx.lineTo(16, 0);
  ctx.moveTo(11, 0);
  ctx.lineTo(11, 7);
  ctx.moveTo(16, 0);
  ctx.lineTo(16, 7);
  ctx.stroke();
  ctx.restore();
}

function drawMapIcon(ctx, cx, cy, scale) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#e8d9a8';
  ctx.strokeStyle = '#8a6d3b';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-12, -10);
  ctx.lineTo(10, -10);
  ctx.lineTo(12, -4);
  ctx.lineTo(8, 0);
  ctx.lineTo(12, 6);
  ctx.lineTo(10, 10);
  ctx.lineTo(-12, 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#a33b2e';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-7, -4);
  ctx.lineTo(5, -4);
  ctx.moveTo(-7, 1);
  ctx.lineTo(2, 1);
  ctx.moveTo(-7, 6);
  ctx.lineTo(6, 6);
  ctx.stroke();
  ctx.fillStyle = '#a33b2e';
  ctx.beginPath();
  ctx.arc(6, 3, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawOilIcon(ctx, cx, cy, scale) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#7a5a2e';
  ctx.strokeStyle = '#4a3416';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-12, -6);
  ctx.lineTo(-12, 10);
  ctx.lineTo(10, 10);
  ctx.lineTo(10, -6);
  ctx.lineTo(4, -6);
  ctx.lineTo(4, -12);
  ctx.lineTo(-2, -12);
  ctx.lineTo(-2, -6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#c98f2e';
  ctx.beginPath();
  ctx.moveTo(10, -2);
  ctx.quadraticCurveTo(18, -6, 16, -12);
  ctx.stroke();
  ctx.fillStyle = '#f4c95d';
  ctx.font = 'bold 9px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('MINYAK', -1, 6);
  ctx.restore();
}

export function drawItemIcon(ctx, item, cx, cy, scale = 1) {
  if (item === ITEM.KEY) drawKeyIcon(ctx, cx, cy, scale);
  else if (item === ITEM.MAP) drawMapIcon(ctx, cx, cy, scale);
  else if (item === ITEM.OIL) drawOilIcon(ctx, cx, cy, scale);
}

export function drawInventory(ctx, state) {
  const s = STRIP;
  ctx.save();
  // Strip panel.
  ctx.fillStyle = '#241a12';
  roundRect(ctx, s.x, s.y, s.width, s.height, 10);
  ctx.fill();
  ctx.strokeStyle = '#6b543a';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Label.
  ctx.fillStyle = '#d9c08a';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('TAS MIRA', s.labelX, s.labelY + 4);
  ctx.fillStyle = '#8f7a58';
  ctx.font = '12px Georgia, serif';
  ctx.fillText('klik untuk memilih', s.labelX, s.labelY + 24);

  // Slots, one per carried item, plus one empty slot as a promise of more.
  const slots = Math.max(state.inventory.length + 1, 3);
  for (let i = 0; i < slots; i++) {
    const r = slotRect(i);
    const item = state.inventory[i];
    const selected = state.selectedItem === item;
    ctx.fillStyle = selected ? '#4a3416' : '#17100a';
    roundRect(ctx, r.x, r.y, r.width, r.height, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? '#f4c95d' : '#6b543a';
    ctx.lineWidth = selected ? 3 : 1.5;
    ctx.stroke();
    if (item) {
      drawItemIcon(ctx, item, r.x + r.width / 2, r.y + r.height / 2 - 4, 1);
      ctx.fillStyle = selected ? '#f4c95d' : '#d9c08a';
      ctx.font = '10px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(ITEM_INFO[item].name, r.x + r.width / 2, r.y + r.height - 8);
    } else {
      ctx.fillStyle = '#5a4630';
      ctx.font = '20px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('·', r.x + r.width / 2, r.y + r.height / 2 + 2);
    }
  }

  // Hint for the selected item, on the right of the strip.
  if (state.selectedItem) {
    ctx.fillStyle = '#f4c95d';
    ctx.font = 'italic 13px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText(ITEM_INFO[state.selectedItem].hint, s.x + s.width - 16, s.labelY + 14);
  } else {
    ctx.fillStyle = '#8f7a58';
    ctx.font = 'italic 13px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('Pilih benda, lalu klik tempatnya.', s.x + s.width - 16, s.labelY + 14);
  }
  ctx.restore();
}
