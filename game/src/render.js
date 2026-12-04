// Drawing only: the world's state and the current screen in, pixels out. The 1280x720
// playfield is scaled to fit the window and centred, the margin filled with the backdrop
// colour. Flat shapes and canvas text for the HUD, the word bar and the panels. Text
// that holds a number is rebuilt only when the number changes, so a frame allocates nothing.
import { CASTLE, FIELD, FONT, LANES, PALETTE, SCORE, TILE, WAVES } from './config.js';
import { RARE } from './config.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

/** The word bar and its FORGE button, in field coordinates. */
export const WORD_BAR = { x: 340, y: 648, width: 600, height: 56 };
export const FORGE_BUTTON = { x: 956, y: 648, width: 150, height: 56 };

const PANEL = { width: 760, top: 96, line: 30, bottom: 66 };
const LIFE_SIZE = 22;
const LIFE_GAP = 6;

function cachedLabel(prefix) {
  let value = -1;
  let text = '';
  return function label(next) {
    if (next !== value) {
      value = next;
      text = prefix + next;
    }
    return text;
  };
}

export function createRenderer(canvas) {
  const context = canvas.getContext('2d');
  const view = { scale: 1, x: 0, y: 0 };
  const scoreLabel = cachedLabel('Score ');
  const waveLabel = cachedLabel('Wave ');
  const hpLabel = cachedLabel('HP ');
  const forgedLabel = cachedLabel('Words forged ');
  const finalLabel = cachedLabel('Final score ');
  const bestLabel = cachedLabel('Best ');

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    const width = Math.round(window.innerWidth * ratio);
    const height = Math.round(window.innerHeight * ratio);
    canvas.width = width;
    canvas.height = height;
    view.scale = Math.min(width / FIELD.width, height / FIELD.height);
    view.x = (width - FIELD.width * view.scale) / 2;
    view.y = (height - FIELD.height * view.scale) / 2;
  }

  const fonts = new Map();
  function text(value, x, y, size, color, align) {
    if (!fonts.has(size)) fonts.set(size, `${size}px ${FONT}`);
    context.font = fonts.get(size);
    context.fillStyle = color;
    context.textAlign = align;
    context.fillText(value, x, y);
  }

  function drawCastle(state) {
    context.textBaseline = 'alphabetic';
    const x = 8;
    const y = 120;
    const w = CASTLE.width - 16;
    const h = 480;
    // Stone keep with battlements.
    context.fillStyle = PALETTE.castleStone;
    context.fillRect(x, y, w, h);
    context.fillStyle = PALETTE.castle;
    for (let i = 0; i < 4; i += 1) context.fillRect(x + i * 28, y - 18, 18, 18);
    context.fillRect(x, y, w, 10);
    // Gate and a banner.
    context.fillStyle = '#241d3d';
    context.fillRect(x + w / 2 - 16, y + h - 64, 32, 64);
    context.fillStyle = PALETTE.gold;
    context.fillRect(x + w / 2 - 22, y + 60, 44, 54);
    text('🏰', x + w / 2, y + 104, 34, PALETTE.text, 'center');
    text('CASTLE', x + w / 2, y + 150, 20, PALETTE.text, 'center');
    // HP pips under the castle.
    const hp = state.castleHp;
    const per = Math.ceil(CASTLE.hp / 10);
    for (let i = 0; i < 10; i += 1) {
      context.fillStyle = i < Math.ceil(hp / per) ? PALETTE.green : '#3a2f63';
      context.fillRect(x + 6 + i * 10, y + h + 12, 8, 14);
    }
    text(hpLabel(hp), x + w / 2, y + h + 52, 22, hp <= 5 ? PALETTE.red : PALETTE.text, 'center');
  }

  function drawLanes() {
    for (const lane of LANES) {
      context.fillStyle = PALETTE.lane;
      context.fillRect(CASTLE.width, lane.y, FIELD.width - CASTLE.width, lane.height);
      context.fillStyle = PALETTE.laneEdge;
      context.fillRect(CASTLE.width, lane.y, FIELD.width - CASTLE.width, 3);
      context.fillRect(CASTLE.width, lane.y + lane.height - 3, FIELD.width - CASTLE.width, 3);
    }
    // Lane arrows pointing at the castle.
    context.fillStyle = PALETTE.muted;
    for (const lane of LANES) {
      text('◀', CASTLE.width + 22, lane.y + lane.height / 2 + 8, 22, PALETTE.muted, 'center');
    }
  }

  function drawTiles(state) {
    context.textBaseline = 'alphabetic';
    for (const enemy of state.enemies) {
      if (!enemy.active) continue;
      const x = enemy.x;
      const y = enemy.y;
      const rare = RARE.has(enemy.letter);
      context.fillStyle = enemy.selected ? PALETTE.tileSelected : rare ? PALETTE.tileRare : PALETTE.tile;
      context.fillRect(x, y, TILE.size, TILE.size);
      context.fillStyle = PALETTE.tileEdge;
      context.fillRect(x, y + TILE.size - 6, TILE.size, 6);
      context.fillRect(x, y, TILE.size, 4);
      text(enemy.letter, x + TILE.size / 2, y + 44, 36, PALETTE.tileLetter, 'center');
      if (rare) text('★', x + TILE.size - 12, y + 16, 14, '#7a5c00', 'center');
      if (enemy.selected) {
        context.strokeStyle = PALETTE.green;
        context.lineWidth = 4;
        context.strokeRect(x + 2, y + 2, TILE.size - 4, TILE.size - 4);
      }
    }
  }

  function drawHud(state) {
    context.textBaseline = 'top';
    text(scoreLabel(state.score), 24, 16, 28, PALETTE.text, 'left');
    text(waveLabel(`${state.wave} / ${WAVES}`), FIELD.width / 2, 16, 28, PALETTE.text, 'center');
    text(forgedLabel(state.wordsForged), FIELD.width - 24, 16, 24, PALETTE.muted, 'right');
    // Castle HP bar, top centre under the wave label.
    const barW = 220;
    const barX = (FIELD.width - barW) / 2;
    context.fillStyle = '#3a2f63';
    context.fillRect(barX, 52, barW, 14);
    context.fillStyle = state.castleHp <= 5 ? PALETTE.red : PALETTE.green;
    context.fillRect(barX, 52, (barW * state.castleHp) / CASTLE.hp, 14);
    text(`CASTLE ${state.castleHp}/${CASTLE.hp}`, FIELD.width / 2, 70, 16, PALETTE.muted, 'center');
  }

  function drawWordBar(state) {
    context.textBaseline = 'alphabetic';
    const bar = WORD_BAR;
    context.fillStyle = PALETTE.wordbar;
    context.fillRect(bar.x, bar.y, bar.width, bar.height);
    context.strokeStyle = PALETTE.panelEdge;
    context.lineWidth = 2;
    context.strokeRect(bar.x, bar.y, bar.width, bar.height);
    const word = state.selected.map((e) => e.letter).join('');
    if (word.length === 0) {
      text('Type letters or click tiles to spell a word…', bar.x + 18, bar.y + 36, 20, PALETTE.muted, 'left');
    } else {
      text(word, bar.x + 18, bar.y + 38, 30, PALETTE.text, 'left');
      const lanes = new Set(state.selected.map((e) => e.lane)).size;
      const hint = lanes === 3 ? '3 LANES — SIEGE BREAKER ×2!' : `${lanes}/3 lanes`;
      text(hint, bar.x + bar.width - 16, bar.y + 36, 18, lanes === 3 ? PALETTE.gold : PALETTE.muted, 'right');
    }
    // FORGE button.
    const btn = FORGE_BUTTON;
    context.fillStyle = word.length >= 3 ? PALETTE.gold : '#4a3f7a';
    context.fillRect(btn.x, btn.y, btn.width, btn.height);
    text('FORGE ⏎', btn.x + btn.width / 2, btn.y + 37, 24, '#241d3d', 'center');
  }

  function drawFeedback(state) {
    const fb = state.feedback;
    if (fb === null) return;
    context.textBaseline = 'alphabetic';
    const alpha = Math.min(1, fb.left / 0.4);
    context.globalAlpha = alpha;
    const color = fb.kind === 'invalid' ? PALETTE.red : fb.kind === 'hit' ? PALETTE.red : fb.kind === 'breaker' ? PALETTE.gold : PALETTE.green;
    text(fb.text, FIELD.width / 2, 108, fb.kind === 'breaker' ? 34 : 28, color, 'center');
    context.globalAlpha = 1;
  }

  function drawPanel(title, lines, prompt) {
    const height = PANEL.top + lines.length * PANEL.line + PANEL.bottom;
    const x = (FIELD.width - PANEL.width) / 2;
    const y = (FIELD.height - height) / 2;
    context.fillStyle = PALETTE.panel;
    context.fillRect(x, y, PANEL.width, height);
    context.strokeStyle = PALETTE.panelEdge;
    context.lineWidth = 3;
    context.strokeRect(x, y, PANEL.width, height);
    context.textBaseline = 'alphabetic';
    text(title, FIELD.width / 2, y + 72, 46, PALETTE.text, 'center');
    for (let index = 0; index < lines.length; index += 1) {
      text(lines[index], FIELD.width / 2, y + PANEL.top + index * PANEL.line, 21, PALETTE.muted, 'center');
    }
    text(prompt, FIELD.width / 2, y + height - 34, 23, PALETTE.gold, 'center');
  }

  const TITLE_LINES = [
    'Letter-enemies march on your castle in 3 lanes.',
    'Spell words from the letters on the field — type or click tiles.',
    'A valid word shatters the tiles you used. Longer words hit harder.',
    'Rare letters (Q Z X J K) crit. One word across all 3 lanes = SIEGE BREAKER ×2.',
    'Survive all 10 waves. If the castle falls, the siege wins.',
    'Controls: type letters • Backspace undo • Enter forge • P pause',
    '',
  ];

  /** Paint one frame: the field, then the HUD, word bar, feedback or a panel for the screen. */
  function draw(state, screen, best) {
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.fillStyle = PALETTE.backdrop;
    context.fillRect(0, 0, canvas.width, canvas.height);
    let ox = 0;
    let oy = 0;
    if (state.shake > 0) {
      ox = (Math.random() - 0.5) * 10 * state.shake;
      oy = (Math.random() - 0.5) * 10 * state.shake;
    }
    context.setTransform(view.scale, 0, 0, view.scale, view.x + ox * view.scale, view.y + oy * view.scale);
    drawLanes();
    drawCastle(state);
    drawTiles(state);
    if (screen === SCREEN_TITLE) {
      TITLE_LINES[TITLE_LINES.length - 1] = best > 0 ? bestLabel(best) : 'No siege survived yet — be the first.';
      drawPanel('⚔ SYLLABLE SIEGE ⚔', TITLE_LINES, 'Press Space or click to defend the castle');
      return;
    }
    drawHud(state);
    drawWordBar(state);
    drawFeedback(state);
    if (screen === SCREEN_PAUSED) {
      drawPanel('Paused', ['The letters wait for you.'], 'Press P to resume');
    } else if (screen === SCREEN_OVER) {
      const lines = state.won
        ? [`${finalLabel(state.score)} — the castle stands!`, `${forgedLabel(state.wordsForged)}  •  ${bestLabel(best)}`, '']
        : [`${finalLabel(state.score)} — the castle fell on wave ${state.wave}.`, `${forgedLabel(state.wordsForged)}  •  ${bestLabel(best)}`, ''];
      drawPanel(state.won ? '🏆 VICTORY!' : 'The castle has fallen', lines, 'Press Space or click to play again');
    }
  }

  resize();
  window.addEventListener('resize', resize);
  return { draw };
}
