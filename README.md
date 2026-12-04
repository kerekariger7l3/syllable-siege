[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/kerekariger7l3/syllable-siege/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/kerekariger7l3/syllable-siege/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Built for [make.fun's "Build a Word Game People Want to Play" bounty](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

# Syllable Siege

A 3-lane spelling defence game. Letter-enemies march on your castle; type
letters (or click tiles) to spell a real word and forge it into a weapon that
shatters the tiles you used. Survive all 10 waves.

## How to play

- **Type letters** or **click tiles** to spell a word (3+ letters, in the
  built-in dictionary of ~2,500 common English words).
- **Enter** (or the FORGE button) forges the word. Longer words hit harder;
  rare letters (Q Z X J K) crit. A word that uses letters from **all 3 lanes**
  is a SIEGE BREAKER: double damage +50.
- **Backspace** undoes one letter; **P** pauses; **Esc** deselects.
- Letters that reach the castle damage it. Castle HP 30 — if it falls, the
  siege is lost. Clear wave 10 to win.

## Run it

Open `game/index.html` in any browser. No build step, no network, no assets
outside `game/`. The game is plain ES modules + canvas.

## Screenshots

The three screenshots in `screenshots/` are real renders of the game's own
code, staged by `game/src/shots.js` (`?shot=start|play|end&seed=1`):

- `1-start.jpg` — title screen with the How to Play panel and a preview board
- `2-play.jpg` — mid-game: a word spelled across all 3 lanes, ready to forge
- `3-end.jpg` — victory screen after clearing wave 10

## Files

- `game/index.html` — page shell (canvas + module entry)
- `game/src/config.js` — tuning: castle HP, waves, speeds, scoring
- `game/src/words.js` — offline word list (~2,500 words), spell checks,
  letter-disjoint wave picker
- `game/src/world.js` — game state: waves, spawning, forging, damage, win/lose
- `game/src/input.js` — keyboard + pointer input
- `game/src/render.js` — canvas drawing: castle, lanes, tiles, HUD, panels
- `game/src/shots.js` — screenshot staging (title / mid-game / victory)
- `game/src/random.js` — seeded RNG (mulberry32) so shots are reproducible
- `game/src/main.js` — boot + game loop
- `vendor/makefun-game.ts` — make.fun game wrapper (vendored, unchanged)
- `main.ts` — make.fun hand-in entrypoint (copies `game/` + `screenshots/`,
  builds `dossier.json`)

Built for the make.fun "Build a Word Game People Want to Play" bounty.
