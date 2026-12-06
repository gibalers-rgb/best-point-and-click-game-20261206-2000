// shots.js — deterministic starting states for screenshots, nothing more.
//
// ?shot=cover starts the story as the player sees it: Bram's opening line,
// Mira already carrying the key and the torn map. The other shots jump to
// later moments of the same story — after the telescope, after the chest,
// after the lantern is lit — so each screenshot is a real state of the real
// game, reached here by setting the same state a playthrough would reach.
// No shot changes the rules; ?shot= is only a starting point.

import { STEP, ITEM, addItem, advanceTo } from './state.js';
import { lineFor } from './dialogue.js';

function applyLine(state, event) {
  const line = lineFor(event, state);
  state.lastSpeaker = line.speaker;
  state.lastLine = line.text;
}

export function applyShot(state, query) {
  const shot = (query.get('shot') || 'cover').toLowerCase();
  if (shot === 'dialogue') {
    advanceTo(state, STEP.SPOTTED);
    applyLine(state, 'telescope');
    state.narration = 'Teleskop kuningan itu masih mengarah ke kapal di kejauhan.';
  } else if (shot === 'chest') {
    advanceTo(state, STEP.CHEST_OPEN);
    addItem(state, ITEM.OIL);
    state.chestOpenAmount = 1;
    state.selectedItem = ITEM.OIL;
    applyLine(state, 'chest');
  } else if (shot === 'lit') {
    advanceTo(state, STEP.CHEST_OPEN);
    addItem(state, ITEM.OIL);
    state.chestOpenAmount = 1;
    advanceTo(state, STEP.LIT);
    state.flameAmount = 1;
    applyLine(state, 'lit');
    state.narration = 'Cahaya kembali menyala — kapal di kejauhan akan melihatnya.';
  } else {
    // cover (and anything unknown): the story's first frame.
    applyLine(state, 'open');
  }
  return shot;
}
