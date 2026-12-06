// dialogue.js — every spoken line in Mercusuar Senja.
//
// Bram, the old keeper, remembers what Mira has already done: his line for a
// hotspot changes after each puzzle step, so talking to the same thing twice
// never repeats the same words. Mira answers in her own voice. The dialogue
// box shows the current line plus the speaker's name.

export const SPEAKERS = Object.freeze({
  BRAM: 'Bram',
  MIRA: 'Mira',
  NARRATOR: '',
});

// Bram's opening line — the one the cover screenshot shows. It tells the
// player, in one breath, that Mira already carries the key and the map.
export const OPENING_LINE =
  'Lentera itu padam, Mira. Kau sudah membawa kunci kuningan dan peta sobek itu — cepat, sebelum kapal karam.';

// What Bram says the first time Mira uses each hotspot, by puzzle step.
export const BRAM_LINES = Object.freeze({
  telescopeFirst:
    'Lihat ke laut, nak. Kapal terakhir malam ini pasti sudah dekat karang.',
  telescopeAfterSpot:
    'Kau melihatnya, kan? Kapal itu — dan kode di petamu. Kita tidak punya banyak waktu.',
  chestLocked:
    'Peti laut itu terkunci sejak kakekmu tiada. Kuncinya ada padamu, Mira.',
  chestOpened:
    'Minyak lentera! Kakekmu menyimpannya di sana. Isi lenteranya, cepat.',
  lanternDry:
    'Lenteranya kering, nak. Tanpa minyak, apinya takkan menyala.',
  lanternLit:
    'Cahaya kembali menyala… Laut akan melihat kita, Mira. Kau melakukannya.',
});

// Mira's own lines, spoken when she acts.
export const MIRA_LINES = Object.freeze({
  telescopeSpot:
    'Ada kapal di sana! Dekat karang… dan petaku menulis: tiga pendek, satu panjang.',
  chestOpen:
    'Terbuka! Ada kaleng minyak di dalam peti — masih penuh.',
  lanternLit:
    'Menyala! Cahayanya sampai ke laut… kapal itu akan selamat.',
  playAgain: 'Senja berikutnya, aku akan menjaga lenteranya sendiri.',
});

// Short examine texts: what Mira thinks when the player clicks a hotspot
// that cannot advance the puzzle yet. Bram nudges instead of repeating.
export function examineText(hotspotId, state) {
  if (hotspotId === 'lantern' && state.step < 2) {
    return 'Lentera itu redup. Sumbu dan kacanya bersih — tapi tangkinya kosong.';
  }
  if (hotspotId === 'chest' && state.step < 2) {
    return 'Peti laut kayu jati, terkunci rapat. Gembok kuningannya sudah berkarat.';
  }
  if (hotspotId === 'telescope' && state.step >= 1) {
    return 'Teleskop kuningan itu masih mengarah ke kapal di kejauhan.';
  }
  return '';
}

// Pick the line the dialogue box should show right now.
// `event` is one of: 'open', 'telescope', 'chest', 'lantern', 'lit', 'nudge'.
export function lineFor(event, state) {
  switch (event) {
    case 'open':
      return { speaker: SPEAKERS.BRAM, text: OPENING_LINE };
    case 'telescope':
      if (state.step === 0) return { speaker: SPEAKERS.MIRA, text: MIRA_LINES.telescopeSpot };
      return { speaker: SPEAKERS.BRAM, text: BRAM_LINES.telescopeAfterSpot };
    case 'chest':
      if (state.step >= 2) return { speaker: SPEAKERS.BRAM, text: BRAM_LINES.chestOpened };
      return { speaker: SPEAKERS.BRAM, text: BRAM_LINES.chestLocked };
    case 'lantern':
      if (state.step >= 3) return { speaker: SPEAKERS.BRAM, text: BRAM_LINES.lanternLit };
      if (state.step < 2) return { speaker: SPEAKERS.BRAM, text: BRAM_LINES.lanternDry };
      return { speaker: SPEAKERS.MIRA, text: MIRA_LINES.lanternLit };
    case 'lit':
      return { speaker: SPEAKERS.BRAM, text: BRAM_LINES.lanternLit };
    default:
      return { speaker: SPEAKERS.BRAM, text: OPENING_LINE };
  }
}

// ---- drawing: the dialogue box under the scene ----

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapLines(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

// The dialogue box: speaker name in gold, the line in cream, and the
// narration (if any) in italic below it. Painted on the canvas so the
// screenshots always show exactly what the player reads.
export function drawDialogueBox(ctx, state) {
  const x = 24, y = 548, w = 912, h = 80;
  ctx.save();
  ctx.fillStyle = '#1d130b';
  roundRectPath(ctx, x, y, w, h, 10);
  ctx.fill();
  ctx.strokeStyle = '#6b543a';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Speaker tag.
  const speaker = state.lastSpeaker || 'Bram';
  ctx.fillStyle = '#f4c95d';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${speaker}:`, x + 18, y + 20);
  // The line, wrapped to two lines at most.
  ctx.fillStyle = '#f2e6c8';
  ctx.font = '16px Georgia, serif';
  const lines = wrapLines(ctx, state.lastLine, w - 36).slice(0, 2);
  lines.forEach((line, i) => ctx.fillText(line, x + 18, y + 42 + i * 20));
  // Narration, when the player examined something — only when the line
  // itself fits on one row, so the two never print on top of each other.
  if (state.narration && lines.length === 1) {
    ctx.fillStyle = '#a8906a';
    ctx.font = 'italic 12px Georgia, serif';
    ctx.fillText(state.narration, x + 18, y + h - 12);
  }
  ctx.restore();
}
// the step she is on and points at the next thing instead of repeating a hint.
export function nudgeLine(state) {
  if (state.step === 0) {
    return { speaker: SPEAKERS.BRAM, text: 'Coba teleskop di meja itu dulu, nak. Kita harus tahu di mana kapalnya.' };
  }
  if (state.step === 1) {
    return { speaker: SPEAKERS.BRAM, text: 'Kuncimu membuka peti laut itu, Mira. Minyaknya ada di dalam.' };
  }
  return { speaker: SPEAKERS.BRAM, text: 'Lenteranya menunggu minyak itu, nak. Peta di tanganmu menulis kodenya.' };
}
