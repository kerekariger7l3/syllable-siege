// A small seeded random number generator (mulberry32): the same seed gives the same game,
// which is what makes the screenshot scenes repeatable.
export function createRandom(seed) {
  let a = seed | 0;
  return function random() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pick `count` distinct items from `list` with `random`, in random order. */
export function pickSome(random, list, count) {
  const copy = list.slice();
  const picked = [];
  while (copy.length > 0 && picked.length < count) {
    const index = Math.floor(random() * copy.length);
    picked.push(copy.splice(index, 1)[0]);
  }
  return picked;
}

/** Shuffle `list` in place with `random` (Fisher-Yates) and return it. */
export function shuffle(random, list) {
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    const tmp = list[i];
    list[i] = list[j];
    list[j] = tmp;
  }
  return list;
}
