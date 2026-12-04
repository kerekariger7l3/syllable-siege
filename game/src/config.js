// Every tuning number and colour in one place. The playfield is a fixed 1280x720 logical
// area; the renderer scales it to the window, so no rule below depends on the screen size.
export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

/** Three lanes the letter-enemies march down, left toward the castle. */
export const LANES = [
  { y: 170, height: 150 },
  { y: 340, height: 150 },
  { y: 510, height: 150 },
];

export const TILE = { size: 62, gap: 10 };

export const CASTLE = {
  x: 0,
  width: 118,
  hp: 30,
  /** Damage the castle takes when one enemy gets through. Rare letters hit harder. */
  hitDamage: 1,
  rareHitDamage: 2,
};

/** The last wave; survive it and the castle stands. */
export const WAVES = 10;

/** How a wave is built: target words to spell, filler letters, march speed, spawn pace. */
export const WAVE = {
  /** Target words in wave w (1-based): 3 + w/2, capped at 6 (disjoint words share no letter). */
  words: (w) => Math.min(3 + Math.floor(w / 2), 6),
  /** Extra random letters in wave w (a lone wildcard, never before wave 4). */
  fillers: (w) => (w >= 4 ? 1 : 0),
  /** March speed in px/s for wave w. */
  speed: (w) => 30 + w * 4,
  /** Seconds between spawns in wave w. */
  spawnInterval: (w) => Math.max(0.8, 1.7 - w * 0.08),
  /** Seconds of calm between waves. */
  calm: 4,
};

/** Letters that crit: worth more, and hit the castle harder when they get through. */
export const RARE = new Set(['Q', 'Z', 'X', 'J', 'K']);

export const SCORE = {
  perLetter: 10,
  rareBonus: 15,
  /** All three lanes in one word: the whole word's points double. */
  siegeBreakerMultiplier: 2,
  siegeBreakerBonus: 50,
  waveClear: 100,
  victoryPerHp: 25,
};

/** How long the FORGED / invalid feedback banner stays on screen, in seconds. */
export const FEEDBACK_SECONDS = 1.4;

export const PALETTE = {
  backdrop: '#141021',
  sky: '#1d1830',
  lane: '#241d3d',
  laneEdge: '#3a2f63',
  ground: '#191430',
  castle: '#8a6d3b',
  castleStone: '#6b5636',
  tile: '#f2e6c9',
  tileEdge: '#b39b6d',
  tileLetter: '#241d3d',
  tileSelected: '#7dd87d',
  tileRare: '#e8b64c',
  text: '#f4efe2',
  muted: '#a89ec2',
  gold: '#f2c94c',
  green: '#7dd87d',
  red: '#e5534b',
  panel: '#221b38',
  panelEdge: '#4a3f7a',
  wordbar: '#2b2350',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'syllable-siege.best';
