// The bridge, once: as beams. Nora's drawing, the pencil lines on the white and the real wood are all made from this list.
// How it is placed: metres. x runs along the bridge, y up, z across it. The middle of the span is x = 0, z = 0, and a person in the
// middle stands on y = deckAt(0) = 0.74. From rock to rock it is 92 m (x = -46 to 46), 1.60 m wide (z = -0.8 to 0.8), and at both
// ends the deck and the ground meet at y = -1.46. To set it elsewhere, take BEAMS (boxes from a to b, wide across, high upright)
// and PLANKS (the x of each plank of the deck), or the finished wooden mesh from createBridge() in ./wood.js, and move or turn it as a whole.
export const HALF = 46; // from the middle to the edge of the rock
export const WIDTH = 0.8; // from the middle to the outer beam
export const BAY = 1.48; // from post to post
export const deckAt = (x) => 0.74 - 2.2 * (x / HALF) ** 2;
/** The long flat arch under it, from foot to foot. */
export const archAt = (x) => -0.12 - 13 * (x / HALF) ** 2;

const beams = [];
const add = (kind, a, b, wide, high) => beams.push({ kind, a, b, wide, high });
const posts = Array.from({ length: 63 }, (_, i) => (i - 31) * BAY);
for (const side of [-1, 1]) {
  const z = side * WIDTH;
  const inner = z * 0.86;
  for (let i = -8; i < 8; i++) {
    const [x, y] = [i * 5.85, (i + 1) * 5.85];
    add("beam", [x, deckAt(x) - 0.19, inner], [y, deckAt(y) - 0.19, inner], 0.16, 0.28);
  }
  for (let i = -22; i < 22; i++) {
    const [x, y] = [(i * HALF) / 22, ((i + 1) * HALF) / 22];
    add("arch", [x, archAt(x), inner], [y, archAt(y), inner], 0.3, 0.66);
  }
  for (const x of posts) add("post", [x, deckAt(x) - 0.36, z + side * 0.07], [x, deckAt(x) + 1.06, z + side * 0.07], 0.095, 0.095);
  for (let i = 0; i + 1 < posts.length; i++) {
    const [x, y] = [posts[i], posts[i + 1]];
    add("rail", [x - 0.02, deckAt(x) + 1.09, z + side * 0.07], [y + 0.02, deckAt(y) + 1.09, z + side * 0.07], 0.15, 0.065);
    add("lath", [x, deckAt(x) + 0.16, z + side * 0.02], [y, deckAt(y) + 0.16, z + side * 0.02], 0.045, 0.09);
    const up = i < 31 ? [deckAt(x) + 0.2, deckAt(y) + 1.02] : [deckAt(x) + 1.02, deckAt(y) + 0.2];
    add("lath", [x + 0.05, up[0], z + side * 0.02], [y - 0.05, up[1], z + side * 0.02], 0.045, 0.075);
  }
}
// What stands on the arch and carries the deck, every third post, and the cross braces under the whole deck.
const stands = posts.filter((x, i) => (i - 31) % 3 === 0 && Math.abs(x) > 9);
for (const x of stands) for (const s of [-1, 1]) add("strut", [x, archAt(x) + 0.25, s * WIDTH * 0.86], [x, deckAt(x) - 0.3, s * WIDTH * 0.86], 0.2, 0.2);
for (const x of stands) if (Math.abs(x) > 18) {
  const [low, high] = [archAt(x) + 0.5, deckAt(x) - 0.45];
  for (const s of [-1, 1]) add("cross", [x, low, -s * WIDTH * 0.8], [x, high, s * WIDTH * 0.8], 0.09, 0.12);
}
for (let i = 1; i < posts.length; i += 2) {
  const [x, y] = [posts[i - 1], posts[i]];
  add("cross", [x, deckAt(x) - 0.36, -WIDTH * 0.8], [y, deckAt(y) - 0.36, WIDTH * 0.8], 0.09, 0.07);
  add("cross", [x, deckAt(x) - 0.43, WIDTH * 0.8], [y, deckAt(y) - 0.43, -WIDTH * 0.8], 0.09, 0.07);
}
for (let i = -10; i <= 10; i++) add("cross", [i * 4.18, archAt(i * 4.18), -WIDTH * 0.95], [i * 4.18, archAt(i * 4.18), WIDTH * 0.95], 0.2, 0.24);
export const BEAMS = beams;
export const PLANKS = Array.from({ length: 451 }, (_, i) => (i - 225) * 0.205);
