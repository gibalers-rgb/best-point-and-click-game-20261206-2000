// state.js — the single source of truth for a playthrough of Mercusuar Senja.
// Every rule the puzzle chain needs lives here: which step Mira is on, what she
// carries, and what Bram remembers. Rendering and input only read this state;
// they never invent progress of their own.

export const STEP = Object.freeze({
  START: 0, // Mira already carries the brass key and the torn map.
  SPOTTED: 1, // She has seen the ship through the telescope.
  CHEST_OPEN: 2, // The sea chest is open; the lantern oil is in her bag.
  LIT: 3, // The lantern burns again. The night is saved.
});

export const ITEM = Object.freeze({
  KEY: 'key',
  MAP: 'map',
  OIL: 'oil',
});

export function createState() {
  return {
    step: STEP.START,
    // Mira starts the story already holding both story items: the brass key
    // her grandfather left her, and the torn map with the lighthouse code.
    // Bram's opening line says so out loud, so the cover is honest.
    inventory: [ITEM.KEY, ITEM.MAP],
    selectedItem: null,
    hoveredHotspot: null,
    // The last thing said out loud, kept so the dialogue box never goes blank.
    lastSpeaker: 'Bram',
    lastLine: '',
    // One-line narration shown under the dialogue when the player examines
    // something. Empty means "nothing examined yet".
    narration: '',
    // True once the lantern is lit; the ending banner and replay button appear.
    finished: false,
    // The chest lid angle, 0 (shut) to 1 (fully open), animated by the loop.
    chestOpenAmount: 0,
    // The lantern flame size, 0 (dark) to 1 (full burn), animated by the loop.
    flameAmount: 0,
    // How many times the player clicked a hotspot that could not help yet.
    // Bram's "remembering" lines use it to nudge instead of repeating himself.
    nudges: 0,
  };
}

export function hasItem(state, item) {
  return state.inventory.includes(item);
}

export function addItem(state, item) {
  if (!hasItem(state, item)) state.inventory.push(item);
}

export function advanceTo(state, step) {
  if (step > state.step) state.step = step;
  if (step >= STEP.LIT) state.finished = true;
}

export function isFinished(state) {
  return state.finished;
}

// Bram remembers: the number of puzzle steps already done, in plain words,
// so his dialogue can refer back to what Mira has already achieved.
export function progressWord(state) {
  if (state.step >= STEP.LIT) return 'selesai';
  if (state.step >= STEP.CHEST_OPEN) return 'peti sudah terbuka';
  if (state.step >= STEP.SPOTTED) return 'kapal sudah terlihat';
  return 'baru mulai';
}
