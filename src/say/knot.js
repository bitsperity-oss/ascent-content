// A knot out of 64 bytes. A Schnorr signature has two halves of 32 bytes, R and s. Each half leads one thread: a closed curve that is a sum of
// turning arrows, whose lengths and angles are the bytes. All arrows turn in step with one number of petals, so the
// thread always comes back to itself. Every byte bends the thread, and no two signatures give the same knot.

/** How many arrows lead one thread. */
export const ARROWS = 11;
// How many petals ahead or behind an arrow turns, and how long it may be. The first ones make the figure, the last ones its hand.
const STEPS = [-1, 1, -2, 2, -3, 3, -4, 4, -5, 5];
const SHORTEST = [0.32, 0.03, 0.01, 0, 0, 0, 0, 0, 0, 0];
const LONGEST = [0.8, 0.24, 0.17, 0.07, 0.07, 0.035, 0.03, 0.018, 0.016, 0.012];
const share = (a, b) => (b ? share(b, a % b) : a);

/**
 * bytes: 64. Gives two threads, each a list of arrows [x, y, turns, 0]; a thread stands at the sum of
 * (x + iy) * e^(i * turns * t), t from 0 to 2 pi, and reaches 1 (the inner one less) from the middle.
 */
export function knotOf(bytes) {
  const petals = 5 + (bytes[0] % 4);
  return [0, 32].map((from, k) => {
    const part = bytes.subarray(from, from + 32);
    const bend = (i) => part[i] / 255;
    // How often the thread goes round before it meets itself. It may share nothing with the petals, or it would close too early.
    let rounds = 2 + (part[31] % 3);
    while (share(petals, rounds) > 1) rounds++;
    // 32 bytes: ten arrows of three (length, and the angle in two), then the turn of the whole and the rounds.
    const turn = (bend(30) * Math.PI * 2) / petals;
    const arrows = [[1, 0, rounds, 0]];
    STEPS.forEach((step, i) => {
      const long = SHORTEST[i] + (LONGEST[i] - SHORTEST[i]) * bend(i * 3);
      const angle = ((part[i * 3 + 1] * 256 + part[i * 3 + 2]) / 65536) * Math.PI * 2;
      arrows.push([Math.cos(angle) * long, Math.sin(angle) * long, rounds + step * petals, 0]);
    });
    // The same size for every knot, whatever the bytes say.
    let far = 0;
    for (let i = 0; i < 720; i++) far = Math.max(far, Math.hypot(...at(arrows, (i / 720) * Math.PI * 2)));
    const to = (k ? 0.7 : 1) / far;
    return arrows.map(([x, y, turns]) => [(x * Math.cos(turn) - y * Math.sin(turn)) * to, (x * Math.sin(turn) + y * Math.cos(turn)) * to, turns, 0]);
  });
}

export function at(arrows, t) {
  let [x, y] = [0, 0];
  for (const [a, b, turns] of arrows) {
    const [c, s] = [Math.cos(turns * t), Math.sin(turns * t)];
    x += a * c - b * s;
    y += a * s + b * c;
  }
  return [x, y];
}

/** Draws a knot flat, for the many lanterns far away. */
export function drawKnot(context, knot, x, y, size, colors, width) {
  knot.forEach((arrows, k) => {
    context.beginPath();
    for (let i = 0; i <= 900; i++) {
      const [px, py] = at(arrows, (i / 900) * Math.PI * 2);
      context.lineTo(x + px * size, y - py * size);
    }
    context.closePath();
    context.strokeStyle = colors[k];
    context.lineWidth = width;
    context.lineJoin = "round";
    context.stroke();
  });
}
