// The public name: sand that runs out of the secret grain and stands as letters. Sand runs down. It does not run up again.
import { clamp, mix, outCubic, smooth } from "../../shared/together/film.js";
import { createGrains, dyeOf } from "./crystals.js";
import { shapesOf } from "./digits.js";
import { front } from "./front.js";
import { randomFrom } from "./heap.js";
import { isSmall } from "./stage.js";

const EACH = isSmall ? 170 : 300;
const LETTERS = 14; // npub1 and four, a gap, and four
const COUNT = EACH * LETTERS;
export const publicName = front.add({
  grains: createGrains(COUNT, { finest: 1 }),
  isShown: false,
  /** Seconds since the sand runs, and since somebody tries to go back. */
  time: 0,
  back: -1,
  /** 1: all of it falls out of the picture. */
  gone: 0,
  landed: 0,
});
const { at, turn, about, glow, dye } = publicName.grains;
const random = randomFrom(23);
const own = Float32Array.from({ length: COUNT * 4 }, random);
for (let i = 0; i < COUNT; i++) {
  const q = [0, 1, 2, 3].map(() => random() - 0.5), l = Math.hypot(...q);
  turn.set(q.map((v) => v / l), i * 4);
  about[i * 4 + 2] = 1;
}
let form, characters;
/** Long as the pour lasts, in seconds. */
export const POUR = 4.6;
export async function write(name) {
  characters = `${name.slice(0, 9)}…${name.slice(-4)}`;
  form = await shapesOf(characters, EACH, 6);
  Object.assign(publicName, { time: 0, back: -1, gone: 0, isShown: true });
}

/**
 * `right`, `up`, `back`: the directions of the picture. `from`: where the secret grain is, `to`: the middle of the line of letters,
 * `wide`: how wide the whole line is. All in grains.
 */
export function place({ right, up, back }, from, to, wide, dt) {
  const letter = wide / LETTERS, tall = letter / 0.62;
  publicName.landed = 0;
  publicName.time += dt;
  if (publicName.back >= 0) publicName.back += dt;
  const fall = (to.y - from.y) / up.y; // along the height of the picture, below zero
  for (let i = 0; i < COUNT; i++) {
    const c = Math.floor(i / EACH), n = (i % EACH) * 3, shape = form.get(characters[c]);
    const a = own[i * 4], b = own[i * 4 + 1], e = own[i * 4 + 2];
    const x1 = (c - (LETTERS - 1) / 2) * letter + shape[n] * tall, y1 = shape[n + 1] * tall, z1 = shape[n + 2] * 0.8;
    // Letter after letter, and in each the lower grains first.
    const starts = (c / LETTERS) * (POUR - 1.6) + (0.5 + shape[n + 1]) * 0.7 + a * 0.35;
    const k = clamp((publicName.time - starts) / 0.95);
    if (k <= 0) {
      at[i * 3 + 1] = -9999;
      continue;
    }
    if (k >= 1 && publicName.time - dt < starts + 0.95) publicName.landed++;
    let x = mix((b - 0.5) * 0.7, x1, k ** 2.4), y = mix(-fall, y1, k * k * 0.75 + k * 0.25), z = mix(1, z1, k);
    // The attempt to go back: they rise a little, and fall into their places again.
    const tries = clamp((publicName.back - (c / LETTERS) * 0.5 - e * 0.45) / 1.5);
    if (tries > 0 && tries < 1) {
      const lift = 4 * tries * (1 - tries) * (0.25 + 0.75 * a);
      y = mix(y, -fall, lift * 0.5);
      x = mix(x, 0, lift * 0.3);
      z += lift * 3 * (b - 0.5);
    }
    if (publicName.gone > 0) {
      const t = Math.max(0, publicName.gone * 1.6 - a * 0.4 - (c / LETTERS) * 0.3);
      y -= t * t * 60;
      x += (b - 0.5) * 9 * t;
    }
    at[i * 3] = to.x + right.x * x + up.x * y + back.x * z;
    at[i * 3 + 1] = to.y + right.y * x + up.y * y + back.y * z;
    at[i * 3 + 2] = to.z + right.z * x + up.z * y + back.z * z;
    about[i * 4] = letter * (isSmall ? 0.056 : 0.044) * (0.8 + 0.5 * b) * outCubic(k * 5);
    // Gold as long as it is near the secret, blue as soon as everybody may see it.
    const blue = smooth((k - 0.35) / 0.5);
    dye[i] = dyeOf(mix(1, 0.22, blue), mix(0.62, 0.5, blue), mix(0.2, 1, blue), 1);
    glow[i] = 0.75 * (1 - blue);
  }
}
