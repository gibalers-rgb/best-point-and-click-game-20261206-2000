// scene.js — the painted cottage, drawn entirely in code.
//
// One room, one dusk: a lighthouse keeper's cottage on the sea cliff. The
// window shows the sunset sea, the fireplace burns on the right, the table
// holds the brass telescope, the sea chest waits by the rug, and the lantern
// hangs dark from the beam until Mira lights it. Mira stands in the middle
// of the room; Bram, the old keeper, leans by the fire. No image files, no
// fonts from the network: every plank, flame and face is canvas code.

const SCENE_H = 540;

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function plankWall(ctx) {
  // Warm wooden wall, plank by plank, darkening toward the top corners.
  const grad = ctx.createLinearGradient(0, 0, 0, SCENE_H);
  grad.addColorStop(0, '#4a3220');
  grad.addColorStop(1, '#332216');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 960, SCENE_H);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let y = 36; y < SCENE_H; y += 42) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(960, y);
    ctx.stroke();
  }
  // Ceiling beam the lantern hangs from.
  ctx.fillStyle = '#2a1a0e';
  ctx.fillRect(0, 0, 960, 18);
  ctx.fillStyle = '#3a2614';
  ctx.fillRect(0, 18, 960, 6);
}

function floorBoards(ctx) {
  const grad = ctx.createLinearGradient(0, 430, 0, SCENE_H);
  grad.addColorStop(0, '#5a3d24');
  grad.addColorStop(1, '#3c2716');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 430, 960, SCENE_H - 430);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 1.5;
  for (let x = 0; x < 960; x += 80) {
    ctx.beginPath();
    ctx.moveTo(x, 430);
    ctx.lineTo(x - 24, SCENE_H);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(0, 486);
  ctx.lineTo(960, 486);
  ctx.stroke();
}

function sunsetWindow(ctx, t) {
  // The window: dusk sky, a low sun, and the sea it lights up.
  const x = 56, y = 44, w = 280, h = 300;
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, '#7a4a8a');
  sky.addColorStop(0.45, '#c65f4e');
  sky.addColorStop(0.75, '#f08a3c');
  sky.addColorStop(1, '#f7c46a');
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, h);
  // Sun, half sunk into the sea.
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.arc(x + w / 2, y + 168, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,233,168,0.35)';
  ctx.beginPath();
  ctx.arc(x + w / 2, y + 168, 52, 0, Math.PI * 2);
  ctx.fill();
  // Sea with a slow shimmer.
  ctx.fillStyle = '#274b63';
  ctx.fillRect(x, y + 168, w, h - 168);
  ctx.strokeStyle = 'rgba(247,196,106,0.55)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    const yy = y + 186 + i * 24;
    const wob = Math.sin(t / 900 + i * 1.7) * 8;
    ctx.beginPath();
    ctx.moveTo(x + 30 + wob, yy);
    ctx.lineTo(x + w - 30 - wob, yy);
    ctx.stroke();
  }
  // A distant ship, the one Mira must warn.
  ctx.fillStyle = '#1c2733';
  ctx.beginPath();
  ctx.moveTo(x + 196, y + 158);
  ctx.lineTo(x + 236, y + 158);
  ctx.lineTo(x + 228, y + 168);
  ctx.lineTo(x + 204, y + 168);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(x + 212, y + 132, 3, 26);
  // Window frame and crossbars.
  ctx.fillStyle = '#241408';
  ctx.fillRect(x - 10, y - 10, w + 20, 12);
  ctx.fillRect(x - 10, y + h - 2, w + 20, 12);
  ctx.fillRect(x - 10, y - 10, 12, h + 20);
  ctx.fillRect(x + w - 2, y - 10, 12, h + 20);
  ctx.fillRect(x + w / 2 - 5, y, 10, h);
  ctx.fillRect(x, y + h / 2 - 5, w, 10);
  // Sill with a small potted plant and a candle.
  ctx.fillStyle = '#3a2614';
  ctx.fillRect(x - 16, y + h + 2, w + 32, 12);
  ctx.fillStyle = '#7a4a2e';
  ctx.fillRect(x + 22, y + h - 14, 26, 16);
  ctx.fillStyle = '#4a7a3a';
  ctx.beginPath();
  ctx.arc(x + 35, y + h - 22, 12, Math.PI, 0);
  ctx.fill();
}

function fireplace(ctx, t) {
  const x = 716, y = 190, w = 200, h = 250;
  // Stone surround.
  ctx.fillStyle = '#6e6258';
  roundRect(ctx, x, y, w, h, 8);
  ctx.fill();
  ctx.strokeStyle = '#4a4038';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(x, y + 40 + i * 48);
    ctx.lineTo(x + w, y + 40 + i * 48);
    ctx.stroke();
  }
  // Mantel with a clock and two jars.
  ctx.fillStyle = '#2a1a0e';
  ctx.fillRect(x - 12, y - 14, w + 24, 18);
  ctx.fillStyle = '#e8b64c';
  ctx.beginPath();
  ctx.arc(x + w / 2, y - 34, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2a1a0e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x + w / 2, y - 34, 14, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y - 34);
  ctx.lineTo(x + w / 2 + 6, y - 40);
  ctx.moveTo(x + w / 2, y - 34);
  ctx.lineTo(x + w / 2 - 2, y - 44);
  ctx.stroke();
  // Firebox and the fire itself, flickering with time.
  ctx.fillStyle = '#140c06';
  roundRect(ctx, x + 24, y + 60, w - 48, h - 84, 6);
  ctx.fill();
  const flick = Math.sin(t / 130) * 4 + Math.sin(t / 47) * 3;
  const glow = ctx.createRadialGradient(x + w / 2, y + 190, 8, x + w / 2, y + 190, 110);
  glow.addColorStop(0, 'rgba(255,170,60,0.55)');
  glow.addColorStop(1, 'rgba(255,170,60,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - 60, y + 60, w + 120, 200);
  ctx.fillStyle = '#ff7a1e';
  ctx.beginPath();
  ctx.moveTo(x + w / 2 - 34, y + 208);
  ctx.quadraticCurveTo(x + w / 2 - 30, y + 150 + flick, x + w / 2, y + 128 + flick);
  ctx.quadraticCurveTo(x + w / 2 + 30, y + 150 - flick, x + w / 2 + 34, y + 208);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd23e';
  ctx.beginPath();
  ctx.moveTo(x + w / 2 - 18, y + 208);
  ctx.quadraticCurveTo(x + w / 2 - 14, y + 168 - flick, x + w / 2, y + 156 - flick);
  ctx.quadraticCurveTo(x + w / 2 + 14, y + 168 + flick, x + w / 2 + 18, y + 208);
  ctx.closePath();
  ctx.fill();
  // Logs.
  ctx.fillStyle = '#4a2e14';
  ctx.fillRect(x + 44, y + 200, w - 88, 10);
  ctx.fillRect(x + 52, y + 188, w - 104, 10);
}

function tableWithTelescope(ctx) {
  // The work table under the window's light.
  ctx.fillStyle = '#4a2e16';
  ctx.fillRect(238, 402, 240, 16);
  ctx.fillStyle = '#33200e';
  ctx.fillRect(252, 418, 14, 112);
  ctx.fillRect(450, 418, 14, 112);
  // A drawer, slightly open: where the key used to live.
  ctx.fillStyle = '#5a3a1e';
  ctx.fillRect(300, 418, 110, 26);
  ctx.fillStyle = '#e8b64c';
  ctx.beginPath();
  ctx.arc(355, 431, 5, 0, Math.PI * 2);
  ctx.fill();
  // Books and a mug on the table.
  ctx.fillStyle = '#7a2e2e';
  ctx.fillRect(250, 384, 44, 18);
  ctx.fillStyle = '#2e4a7a';
  ctx.fillRect(254, 372, 40, 12);
  ctx.fillStyle = '#c9b896';
  ctx.fillRect(430, 380, 22, 22);
  // The brass telescope on its tripod, pointing at the window.
  ctx.strokeStyle = '#8a6d2e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(352, 398);
  ctx.lineTo(330, 440);
  ctx.moveTo(352, 398);
  ctx.lineTo(374, 440);
  ctx.moveTo(352, 398);
  ctx.lineTo(352, 440);
  ctx.stroke();
  ctx.save();
  ctx.translate(352, 372);
  ctx.rotate(-0.5);
  ctx.fillStyle = '#c9962e';
  roundRect(ctx, -58, -11, 96, 22, 9);
  ctx.fill();
  ctx.fillStyle = '#e8c05a';
  roundRect(ctx, -58, -11, 96, 8, 4);
  ctx.fill();
  ctx.fillStyle = '#6e4f16';
  ctx.beginPath();
  ctx.arc(40, 0, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c2733';
  ctx.beginPath();
  ctx.arc(40, 0, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function seaChest(ctx, state) {
  // The locked sea chest by the rug. Its lid opens as chestOpenAmount grows.
  const x = 552, y = 448, w = 158, h = 78;
  const lift = state.chestOpenAmount;
  ctx.save();
  if (lift > 0) {
    // Golden light spilling out of the open chest.
    const glow = ctx.createRadialGradient(x + w / 2, y, 10, x + w / 2, y, 120);
    glow.addColorStop(0, `rgba(244,201,93,${0.5 * lift})`);
    glow.addColorStop(1, 'rgba(244,201,93,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 70, y - 110, w + 140, 160);
  }
  // Lid, hinged at the back, rising with the open amount.
  ctx.save();
  ctx.translate(x, y + 8);
  ctx.rotate(-lift * 1.9);
  ctx.fillStyle = '#5a3a1c';
  roundRect(ctx, 0, -26, w, 30, 12);
  ctx.fill();
  ctx.fillStyle = '#7a5230';
  roundRect(ctx, 0, -26, w, 10, 5);
  ctx.fill();
  ctx.restore();
  // Body with brass bands.
  ctx.fillStyle = '#4a2e14';
  roundRect(ctx, x, y + 8, w, h - 8, 6);
  ctx.fill();
  ctx.fillStyle = '#c9962e';
  ctx.fillRect(x + 18, y + 8, 10, h - 8);
  ctx.fillRect(x + w - 28, y + 8, 10, h - 8);
  // The lock: brass while shut, hanging open once the key has done its work.
  if (lift <= 0) {
    ctx.fillStyle = '#e8b64c';
    roundRect(ctx, x + w / 2 - 12, y - 2, 24, 22, 4);
    ctx.fill();
    ctx.strokeStyle = '#8a6d2e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x + w / 2, y - 2, 8, Math.PI, 0);
    ctx.stroke();
  } else {
    ctx.strokeStyle = '#e8b64c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x + w / 2 + 18, y + 16, 7, 0, Math.PI * 2);
    ctx.stroke();
  }
  // What the open chest holds: the oil can, until Mira takes it.
  if (lift > 0.6 && !state.inventory.includes('oil')) {
    ctx.fillStyle = '#7a5a2e';
    ctx.fillRect(x + 58, y - 16, 42, 26);
    ctx.fillStyle = '#c98f2e';
    ctx.fillRect(x + 96, y - 22, 6, 12);
  }
  ctx.restore();
}

function hangingLantern(ctx, state, t) {
  // The lantern hangs from the beam on a chain, dark until it is lit.
  const x = 600;
  const sway = Math.sin(t / 1600) * 3;
  const topY = 24;
  const lampY = 118;
  ctx.save();
  ctx.translate(sway, 0);
  ctx.strokeStyle = '#2a1a0e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, topY);
  ctx.lineTo(x, lampY - 26);
  ctx.stroke();
  // Warm halo once the flame is alive.
  const flame = state.flameAmount;
  if (flame > 0.02) {
    const halo = ctx.createRadialGradient(x, lampY, 4, x, lampY, 150);
    halo.addColorStop(0, `rgba(255,205,90,${0.55 * flame})`);
    halo.addColorStop(1, 'rgba(255,205,90,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(x - 150, lampY - 150, 300, 300);
  }
  // Brass cage and glass.
  ctx.fillStyle = '#8a6d2e';
  ctx.fillRect(x - 4, lampY - 34, 8, 8);
  ctx.fillStyle = flame > 0.02 ? 'rgba(255,230,150,0.9)' : 'rgba(120,130,140,0.55)';
  roundRect(ctx, x - 20, lampY - 26, 40, 52, 6);
  ctx.fill();
  ctx.strokeStyle = '#5a4212';
  ctx.lineWidth = 3;
  ctx.stroke();
  // The flame itself, dancing.
  if (flame > 0.02) {
    const dance = Math.sin(t / 120) * 2;
    ctx.fillStyle = '#ff9a1e';
    ctx.beginPath();
    ctx.moveTo(x - 8, lampY + 8);
    ctx.quadraticCurveTo(x - 8, lampY - 14 + dance, x, lampY - 22 + dance);
    ctx.quadraticCurveTo(x + 8, lampY - 14 - dance, x + 8, lampY + 8);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffe98a';
    ctx.beginPath();
    ctx.ellipse(x, lampY + 2, 4, 7 + dance * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#8a6d2e';
  ctx.beginPath();
  ctx.moveTo(x - 24, lampY + 26);
  ctx.lineTo(x + 24, lampY + 26);
  ctx.lineTo(x + 16, lampY + 34);
  ctx.lineTo(x - 16, lampY + 34);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function shelf(ctx) {
  // A shelf of jars and books above the table.
  ctx.fillStyle = '#3a2614';
  ctx.fillRect(380, 96, 220, 10);
  ctx.fillStyle = '#7a5a3a';
  ctx.fillRect(396, 66, 18, 30);
  ctx.fillStyle = '#4a6e7a';
  ctx.fillRect(420, 60, 20, 36);
  ctx.fillStyle = '#7a2e2e';
  ctx.fillRect(446, 70, 16, 26);
  ctx.fillStyle = '#c9b896';
  ctx.fillRect(500, 64, 34, 32);
  ctx.fillStyle = '#8a6d3b';
  ctx.fillRect(540, 72, 22, 24);
}

function rug(ctx) {
  ctx.fillStyle = '#7a2e2e';
  ctx.beginPath();
  ctx.ellipse(480, 512, 210, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9c08a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(480, 512, 180, 20, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(480, 512, 120, 13, 0, 0, Math.PI * 2);
  ctx.stroke();
}

function drawMira(ctx, t) {
  // Mira, the keeper's apprentice: a clear silhouette — dark blue dress,
  // brown hair in a bun, a pale face in profile, standing at the rug's edge.
  const x = 480;
  const bob = Math.sin(t / 700) * 1.5;
  ctx.save();
  ctx.translate(x, 0);
  // Soft shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 528, 34, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // Dress.
  ctx.fillStyle = '#2e3a6e';
  ctx.beginPath();
  ctx.moveTo(-14, 420 + bob);
  ctx.quadraticCurveTo(-26, 470, -30, 524);
  ctx.lineTo(30, 524);
  ctx.quadraticCurveTo(26, 470, 14, 420 + bob);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d9c08a';
  ctx.fillRect(-14, 470, 28, 4);
  // Apron.
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(-10, 424 + bob);
  ctx.lineTo(10, 424 + bob);
  ctx.lineTo(16, 500);
  ctx.lineTo(-16, 500);
  ctx.closePath();
  ctx.fill();
  // Arms, one resting, one slightly raised toward the room.
  ctx.strokeStyle = '#e8b896';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-12, 432 + bob);
  ctx.lineTo(-20, 478);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(12, 432 + bob);
  ctx.lineTo(24, 462);
  ctx.stroke();
  // Head and hair.
  ctx.fillStyle = '#e8b896';
  ctx.beginPath();
  ctx.arc(0, 398 + bob, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a2e16';
  ctx.beginPath();
  ctx.arc(0, 392 + bob, 16, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 376 + bob, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c9962e';
  ctx.fillRect(-3, 370 + bob, 6, 4);
  // A hint of her face: one eye, looking toward the window.
  ctx.fillStyle = '#241408';
  ctx.beginPath();
  ctx.arc(-5, 398 + bob, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawBram(ctx, t) {
  // Bram, the old keeper: grey beard, flat cap, brown coat, leaning on his
  // cane by the fire, watching Mira work.
  const x = 838;
  const bob = Math.sin(t / 900 + 2) * 1;
  ctx.save();
  ctx.translate(x, 0);
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 528, 36, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // Coat.
  ctx.fillStyle = '#5a3a22';
  ctx.beginPath();
  ctx.moveTo(-18, 408 + bob);
  ctx.quadraticCurveTo(-28, 470, -26, 524);
  ctx.lineTo(26, 524);
  ctx.quadraticCurveTo(28, 470, 18, 408 + bob);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d9c08a';
  ctx.fillRect(-18, 470, 36, 3);
  // Cane.
  ctx.strokeStyle = '#8a6d3b';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(26, 440 + bob);
  ctx.lineTo(34, 526);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(26, 438 + bob, 6, Math.PI, 0);
  ctx.stroke();
  // Arm resting on the cane.
  ctx.strokeStyle = '#5a3a22';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(16, 420 + bob);
  ctx.lineTo(26, 442 + bob);
  ctx.stroke();
  // Head, beard and cap.
  ctx.fillStyle = '#d9a986';
  ctx.beginPath();
  ctx.arc(0, 384 + bob, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d9d9d9';
  ctx.beginPath();
  ctx.moveTo(-14, 388 + bob);
  ctx.quadraticCurveTo(-12, 414 + bob, 0, 416 + bob);
  ctx.quadraticCurveTo(12, 414 + bob, 14, 388 + bob);
  ctx.quadraticCurveTo(8, 402 + bob, 0, 402 + bob);
  ctx.quadraticCurveTo(-8, 402 + bob, -14, 388 + bob);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#3a2a1a';
  ctx.beginPath();
  ctx.arc(0, 372 + bob, 17, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-18, 368 + bob, 36, 6);
  // One eye, looking at Mira.
  ctx.fillStyle = '#241408';
  ctx.beginPath();
  ctx.arc(-6, 382 + bob, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function duskVignette(ctx, state) {
  // Before the lantern is lit the room sits in dusk; after, warm light wins.
  const dark = 1 - state.flameAmount * 0.55;
  if (dark <= 0.02) return;
  const grad = ctx.createRadialGradient(480, 300, 120, 480, 300, 620);
  grad.addColorStop(0, 'rgba(10,8,20,0)');
  grad.addColorStop(1, `rgba(10,8,20,${0.42 * dark})`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 960, SCENE_H);
}

export function drawScene(ctx, state, t) {
  plankWall(ctx);
  sunsetWindow(ctx, t);
  floorBoards(ctx);
  rug(ctx);
  shelf(ctx);
  fireplace(ctx, t);
  tableWithTelescope(ctx);
  seaChest(ctx, state);
  drawMira(ctx, t);
  drawBram(ctx, t);
  hangingLantern(ctx, state, t);
  duskVignette(ctx, state);
}

// The room's caption, painted small on the empty floor at the lower left:
// the game's name and the evening it takes place in. It sits clear of the
// table and the rug so it never covers a hotspot.
export function drawTitle(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(20,12,6,0.65)';
  roundRect(ctx, 24, 496, 232, 34, 8);
  ctx.fill();
  ctx.fillStyle = '#f4c95d';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Mercusuar Senja', 38, 508);
  ctx.fillStyle = '#d9c08a';
  ctx.font = '12px Georgia, serif';
  ctx.fillText('cottage penjaga mercusuar — senja', 38, 522);
  ctx.restore();
}
