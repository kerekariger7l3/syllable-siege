// The game's rules and state, with no drawing and no browser in it: three lanes of
// letter-enemies marching on the castle, waves built from real target words, spelling
// words out of the letters on the field to destroy them. step() advances one fixed step
// and returns what happened as bit flags, so the caller can react without the world
// knowing about screens or sound. Nothing here allocates after createWorld returns.
import { CASTLE, FIELD, LANES, RARE, SCORE, STEP, TILE, WAVE, WAVES } from './config.js';
import { isWord, randomDisjointWords } from './words.js';
import { pickSome, shuffle } from './random.js';

export const EVENT_FORGE = 1;
export const EVENT_INVALID = 2;
export const EVENT_HIT = 4;
export const EVENT_WAVE = 8;
export const EVENT_OVER = 16;
export const EVENT_WIN = 32;

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/** One letter-enemy: a tile marching down a lane toward the castle. */
function makeEnemy() {
  return { active: false, letter: 'A', lane: 0, x: 0, y: 0, speed: 0, selected: false, born: 0 };
}

export function createWorld(random) {
  const enemies = [];
  for (let index = 0; index < 96; index += 1) enemies.push(makeEnemy());
  const state = {
    enemies,
    castleHp: CASTLE.hp,
    wave: 1,
    score: 0,
    wordsForged: 0,
    elapsed: 0,
    waveState: 'calm', // 'calm' between waves, 'spawning' while letters arrive, 'fighting' until the lane clears
    calmLeft: WAVE.calm,
    spawnQueue: [],
    spawnTimer: 0,
    selected: [],
    feedback: null, // { kind: 'forge' | 'invalid' | 'breaker' | 'hit', text, points, left }
    shake: 0,
    over: false,
    won: false,
    /** Letters of the current wave's target words, for the autopilot to aim at. */
    targets: [],
  };

  function freeEnemy() {
    for (let index = 0; index < enemies.length; index += 1) {
      if (!enemies[index].active) return enemies[index];
    }
    return null;
  }

  function fieldLetters() {
    const letters = [];
    for (const e of enemies) if (e.active) letters.push(e);
    return letters;
  }

  /** Build wave `wave`: pick target words, shuffle their letters across the lanes. */
  function buildWave(wave) {
    const count = WAVE.words(wave);
    const targets = randomDisjointWords(random, count, 3, 6);
    state.targets = targets;
    // Each word's letters spawn as a cluster (shuffled within the word), so a word
    // becomes spellable soon after its first letter appears instead of trickling in
    // one letter at a time over the whole wave. Fillers are sprinkled between clusters.
    const clusters = targets.map((word) => shuffle(random, [...word]));
    shuffle(random, clusters);
    const queue = [];
    for (const cluster of clusters) {
      for (const letter of cluster) queue.push(letter);
    }
    for (let i = 0; i < WAVE.fillers(wave); i += 1) {
      const letter = LETTERS[Math.floor(random() * LETTERS.length)];
      queue.splice(Math.floor(random() * (queue.length + 1)), 0, letter);
    }
    state.spawnQueue = queue.map((letter, index) => ({
      letter,
      // Consecutive letters go to different lanes, so one word's letters usually
      // span the lanes — the Siege Breaker bonus stays reachable.
      lane: index % LANES.length,
    }));
    state.spawnTimer = 0;
    state.waveState = 'spawning';
  }

  function spawnOne() {
    const next = state.spawnQueue.shift();
    if (!next) {
      state.waveState = 'fighting';
      return;
    }
    const enemy = freeEnemy();
    if (enemy === null) return;
    enemy.active = true;
    enemy.letter = next.letter;
    enemy.lane = next.lane;
    enemy.x = FIELD.width + TILE.gap + random() * 60;
    enemy.y = LANES[next.lane].y + (LANES[next.lane].height - TILE.size) / 2;
    enemy.speed = WAVE.speed(state.wave) * (0.9 + random() * 0.2);
    enemy.selected = false;
    enemy.born = state.elapsed;
  }

  function clearSelection() {
    for (const e of state.selected) e.selected = false;
    state.selected = [];
  }

  function setFeedback(kind, text, points) {
    state.feedback = { kind, text, points: points || 0, left: 1.4 };
  }

  function reset() {
    for (const e of enemies) {
      e.active = false;
      e.selected = false;
    }
    state.castleHp = CASTLE.hp;
    state.wave = 1;
    state.score = 0;
    state.wordsForged = 0;
    state.elapsed = 0;
    state.feedback = null;
    state.shake = 0;
    state.over = false;
    state.won = false;
    state.targets = [];
    clearSelection();
    state.waveState = 'calm';
    state.calmLeft = WAVE.calm;
    state.spawnQueue = [];
  }

  /** The letters the player has picked, in order, as a word. */
  function currentWord() {
    return state.selected.map((e) => e.letter).join('');
  }

  /** Which lanes the current selection covers. */
  function selectionLanes() {
    const lanes = new Set();
    for (const e of state.selected) lanes.add(e.lane);
    return lanes.size;
  }

  /** Pick the tile carrying `letter` nearest the castle, if it is free to use. */
  function selectLetter(letter) {
    let best = null;
    for (const e of enemies) {
      if (!e.active || e.selected || e.letter !== letter) continue;
      if (best === null || e.x < best.x) best = e;
    }
    if (best === null) return false;
    best.selected = true;
    state.selected.push(best);
    return true;
  }

  /** Toggle one tile by pointer: select it, or drop it from the word. */
  function toggleTile(enemy) {
    if (!enemy.active) return;
    if (enemy.selected) {
      enemy.selected = false;
      state.selected = state.selected.filter((e) => e !== enemy);
    } else {
      enemy.selected = true;
      state.selected.push(enemy);
    }
  }

  function dropLast() {
    const last = state.selected.pop();
    if (last) last.selected = false;
  }

  /**
   * Forge the current word. A word of 3+ letters in the list destroys the tiles it used:
   * points per letter, a crit bonus on rare letters, and a doubled score when the word
   * spans all three lanes. Anything else is invalid: the tiles stay, the word stays
   * spelled so the player can fix it.
   */
  function submitWord() {
    const word = currentWord();
    if (word.length < 3 || !isWord(word)) {
      setFeedback('invalid', word.length < 3 ? 'Too short — spell 3+ letters' : `"${word}" is not in the word list`);
      state.shake = 0.35;
      return EVENT_INVALID;
    }
    let points = 0;
    let rare = 0;
    for (const e of state.selected) {
      points += SCORE.perLetter;
      if (RARE.has(e.letter)) {
        points += SCORE.rareBonus;
        rare += 1;
      }
    }
    const breaker = selectionLanes() === LANES.length;
    if (breaker) points = points * SCORE.siegeBreakerMultiplier + SCORE.siegeBreakerBonus;
    for (const e of state.selected) e.active = false;
    clearSelection();
    state.score += points;
    state.wordsForged += 1;
    const label = breaker
      ? `SIEGE BREAKER! ${word} +${points}`
      : `${word} forged +${points}${rare > 0 ? ` (${rare} rare)` : ''}`;
    setFeedback(breaker ? 'breaker' : 'forge', label, points);
    return EVENT_FORGE;
  }

  /** One fixed step. `harmless` is the title screen's backdrop: things march but the castle is safe. */
  function step(dt, harmless) {
    let events = 0;
    if (state.over) return events;
    state.elapsed += dt;
    if (state.feedback !== null) {
      state.feedback.left -= dt;
      if (state.feedback.left <= 0) state.feedback = null;
    }
    if (state.shake > 0) state.shake = Math.max(0, state.shake - dt);

    if (state.waveState === 'calm') {
      state.calmLeft -= dt;
      if (state.calmLeft <= 0) buildWave(state.wave);
    } else if (state.waveState === 'spawning') {
      state.spawnTimer -= dt;
      if (state.spawnTimer <= 0) {
        spawnOne();
        state.spawnTimer += WAVE.spawnInterval(state.wave);
      }
    }

    let anyActive = false;
    for (let index = 0; index < enemies.length; index += 1) {
      const enemy = enemies[index];
      if (!enemy.active) continue;
      anyActive = true;
      enemy.x -= enemy.speed * dt;
      if (enemy.x > CASTLE.width) continue;
      // Reached the castle.
      enemy.active = false;
      if (enemy.selected) {
        enemy.selected = false;
        state.selected = state.selected.filter((e) => e !== enemy);
      }
      if (!harmless) {
        const damage = RARE.has(enemy.letter) ? CASTLE.rareHitDamage : CASTLE.hitDamage;
        state.castleHp -= damage;
        state.shake = 0.4;
        setFeedback('hit', `${enemy.letter} broke through! Castle -${damage} HP`);
        events |= EVENT_HIT;
        if (state.castleHp <= 0) {
          state.castleHp = 0;
          state.over = true;
          events |= EVENT_OVER;
          return events;
        }
      }
    }

    if (!harmless && state.waveState === 'fighting' && !anyActive && state.spawnQueue.length === 0) {
      state.score += SCORE.waveClear;
      setFeedback('forge', `Wave ${state.wave} cleared! +${SCORE.waveClear}`);
      events |= EVENT_WAVE;
      if (state.wave >= WAVES) {
        state.score += state.castleHp * SCORE.victoryPerHp;
        state.over = true;
        state.won = true;
        events |= EVENT_WIN | EVENT_OVER;
        return events;
      }
      state.wave += 1;
      state.waveState = 'calm';
      state.calmLeft = WAVE.calm;
    }
    return events;
  }

  reset();
  return {
    state,
    reset,
    step,
    selectLetter,
    toggleTile,
    dropLast,
    submitWord,
    currentWord,
    selectionLanes,
    fieldLetters,
    clearSelection,
  };
}

// Re-exported for the renderer and shots.
export { STEP };
