// Keyboard and pointer input. Letters type into the word bar (the nearest free tile
// carrying that letter is picked); Backspace drops the last letter; Enter or Space
// forges the word; P or Escape pauses. Clicking a tile toggles it in the word, and the
// FORGE button on screen submits. One-shot presses are queued as bit flags and taken
// once by the loop, so a press between two frames is never lost or counted twice.
export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;
export const ACTION_SUBMIT = 4;
export const ACTION_BACKSPACE = 8;

const PAUSE = new Set(['KeyP', 'Escape']);
const SUBMIT = new Set(['Enter', 'Space']);
const BACKSPACE = new Set(['Backspace']);

export function createInput(canvas, world, onTileClick) {
  let actions = 0;

  window.addEventListener('keydown', (event) => {
    if (PAUSE.has(event.code)) {
      if (!event.repeat) actions |= ACTION_PAUSE;
    } else if (SUBMIT.has(event.code)) {
      if (!event.repeat) actions |= ACTION_SUBMIT;
    } else if (BACKSPACE.has(event.code)) {
      if (!event.repeat) actions |= ACTION_BACKSPACE;
    } else if (/^Key[A-Z]$/.test(event.code)) {
      world.selectLetter(event.code.slice(3));
    } else {
      return;
    }
    event.preventDefault();
  });
  // A key released while the tab is hidden never sends keyup: nothing held here needs it.
  window.addEventListener('blur', () => {});

  canvas.addEventListener('pointerdown', (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 1280;
    const y = ((event.clientY - rect.top) / rect.height) * 720;
    const hit = onTileClick(x, y);
    if (!hit) actions |= ACTION_CONFIRM;
  });

  return {
    /** The one-shot presses since the last call, as ACTION_* flags. */
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
  };
}
