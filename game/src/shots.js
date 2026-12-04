// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules forward
// from a fresh world for a fixed time, steered by an autopilot that spells the wave's
// target words out of the letters on the field, so the frame is what a short game really
// looks like and the same seed always gives the same frame.
import { STEP } from './config.js';
import { WORDS } from './words.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

const START_SECONDS = 16;
const END_LIMIT_SECONDS = 600;
/** The autopilot tries to forge a word this often, in seconds. */
const PILOT_EVERY = 0.5;
const SAMPLE = STEP;

/** Every word the pilot may try, longest first (targets first, then the rest). */
const PILOT_WORDS = [...WORDS].sort((a, b) => b.length - a.length);

/** Can `word` be spelled from `counts` (letters on the field, each tile once)? */
function spellableFrom(word, counts) {
  const used = new Map();
  for (const ch of word) {
    const n = (used.get(ch) ?? 0) + 1;
    if (n > (counts.get(ch) ?? 0)) return false;
    used.set(ch, n);
  }
  return true;
}

/** The autopilot's turn: forge the longest word the field can spell, if any. */
function autopilot(world) {
  const counts = new Map();
  for (const enemy of world.fieldLetters()) {
    counts.set(enemy.letter, (counts.get(enemy.letter) ?? 0) + 1);
  }
  // Target words first (they are the ones the wave was built from), then any word.
  const targets = world.state.targets;
  for (const word of targets) {
    if (word.length < 3 || !spellableFrom(word, counts)) continue;
    for (const ch of word) if (!world.selectLetter(ch)) return false;
    world.submitWord();
    return true;
  }
  for (const word of PILOT_WORDS) {
    if (word.length < 4 || !spellableFrom(word, counts)) continue;
    for (const ch of word) if (!world.selectLetter(ch)) return false;
    world.submitWord();
    return true;
  }
  return false;
}

/** Step the world for `seconds`, letting the pilot forge a word every `every` seconds. */
function playFor(world, seconds, pilot, every) {
  let sincePilot = 0;
  const gap = every ?? PILOT_EVERY;
  for (let t = 0; t < seconds; t += SAMPLE) {
    world.step(SAMPLE, false);
    if (world.state.over) break;
    if (!pilot) continue;
    sincePilot += SAMPLE;
    if (sincePilot >= gap) {
      sincePilot = 0;
      autopilot(world);
    }
  }
}

/** Select (but do not forge) a spellable target word, so the word bar shows it mid-spell. */
function selectWord(world) {
  const counts = new Map();
  for (const enemy of world.fieldLetters()) {
    counts.set(enemy.letter, (counts.get(enemy.letter) ?? 0) + 1);
  }
  for (const word of world.state.targets) {
    if (word.length < 3 || !spellableFrom(word, counts)) continue;
    for (const ch of word) world.selectLetter(ch);
    return true;
  }
  return false;
}

/**
 * Set `world` to the named scene (start, play or end; any other name is start) and return
 * the screen to draw over it and the best score to show.
 */
export function stageShot(name, world) {
  world.reset();
  if (name !== 'play' && name !== 'end') {
    for (let index = 0; index < START_SECONDS / STEP; index += 1) world.step(STEP, true);
    return { screen: SCREEN_TITLE, best: 0 };
  }
  if (name === 'play') {
    // Strong play through wave 1 and into wave 2, then let the letters pile up
    // for a few seconds, then spell a word without forging it: the word bar shows
    // it mid-spell, its tiles highlighted, over a full set of lanes.
    playFor(world, 45, true, PILOT_EVERY);
    playFor(world, 8, false, PILOT_EVERY);
    if (!selectWord(world)) autopilot(world);
    const over = world.state.over;
    return { screen: over ? SCREEN_OVER : SCREEN_PLAY, best: world.state.score };
  }
  // End: the strong pilot plays to the end — surviving all 10 waves is the victory screen.
  playFor(world, END_LIMIT_SECONDS, true);
  return { screen: SCREEN_OVER, best: world.state.score };
}
