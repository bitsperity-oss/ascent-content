// The number, written with grains that stand in the air. Only as many as fit into the picture exist; they are used again and again.
import * as THREE from "three";
import { clamp, outCubic, smooth } from "../../shared/together/film.js";
import { createGrains } from "./crystals.js";
import { front } from "./front.js";
import { randomFrom } from "./heap.js";
import { isSmall } from "./stage.js";

export const WIDE = 17;
const TALL = 25;
const EACH = isSmall ? 330 : 470;
const CELLS = isSmall ? 5 : 9;

/** Where `each` grains have to stand to be a character, for every one of `characters`: x, y and a little depth, one line high. */
export async function shapesOf(characters, each, seed = 4) {
  await document.fonts.load("600 200px 'Plex Mono'", characters);
  const canvas = Object.assign(document.createElement("canvas"), { width: 200, height: 300 });
  const pen = canvas.getContext("2d", { willReadFrequently: true });
  const random = randomFrom(seed);
  return new Map([...new Set(characters)].map((character) => {
    pen.fillStyle = "#000";
    pen.fillRect(0, 0, 200, 300);
    pen.fillStyle = pen.strokeStyle = "#fff";
    pen.font = "600 262px 'Plex Mono'";
    pen.textAlign = "center";
    pen.lineWidth = 7;
    if (character === "…") for (const x of [36, 100, 164]) pen.beginPath(), pen.arc(x, 200, 17, 0, 7), pen.fill();
    else {
      pen.fillText(character, 100, 223);
      pen.strokeText(character, 100, 223);
    }
    const { data } = pen.getImageData(0, 0, 200, 300);
    const isIn = (x, y) => data[(Math.floor(y) * 200 + Math.floor(x)) * 4] > 128;
    // Thrown at random, but never two too close: that looks poured, not printed.
    const found = [];
    for (let close = 8.6; found.length < each && close > 3; close *= 0.94) {
      for (let i = 0; i < 9000 && found.length < each; i++) {
        const [x, y] = [random() * 199, random() * 299];
        if (isIn(x, y) && found.every(([a, b]) => (a - x) ** 2 + (b - y) ** 2 > close * close)) found.push([x, y]);
      }
    }
    while (found.length < each) found.push(found[Math.floor(random() * found.length)]);
    return [character, new Float32Array(found.flatMap(([x, y]) => [((x - 100) / 260) * 1.1, ((130 - y) / 260) * 1.1, random() - 0.5]))];
  }));
}

let forms;
/** `figures` is the number that is to be shown. */
async function prepare(figures) {
  number.figures = figures;
  forms ??= await shapesOf("0123456789", EACH);
}

const grains = createGrains(EACH * CELLS);
export const number = front.add({
  grains,
  figures: "",
  /** Which place stands in the middle, from 0 on. */
  at: -3,
  /** Seconds since everything was let go. */
  fallen: 0,
  isShown: false,
  prepare,
});
const own = Float32Array.from({ length: EACH * CELLS * 4 }, randomFrom(8));
for (let i = 0; i < EACH * CELLS; i++) {
  const q = new THREE.Quaternion(own[i * 4] - 0.5, own[i * 4 + 1] - 0.5, own[i * 4 + 2] - 0.5, own[i * 4 + 3] - 0.5).normalize();
  q.toArray(grains.turn, i * 4);
  grains.about[i * 4] = 0.56 + 0.2 * own[i * 4 + 1];
  grains.about[i * 4 + 2] = 1;
}

/** right, up and to the eye: the directions of the picture. middle: where the number stands. half: half the width of the picture. */
export function place({ right, up, back }, middle, half, time) {
  const { at, glow } = grains;
  const first = Math.round(number.at) - (CELLS >> 1);
  for (let c = 0; c < CELLS; c++) {
    const cell = first + ((((c - first) % CELLS) + CELLS) % CELLS); // the same grains keep their figure while it moves
    const x0 = (cell - number.at) * WIDE;
    const isThere = cell >= 0 && cell < number.figures.length;
    const form = isThere && forms.get(number.figures[cell]);
    const inner = 1 - clamp(Math.abs(cell - number.at) * 0.9);
    for (let i = 0; i < EACH; i++) {
      const k = c * EACH + i, a = own[k * 4], b = own[k * 4 + 1], e = own[k * 4 + 2];
      if (!isThere) {
        at[k * 3 + 1] = -9999;
        continue;
      }
      let x = x0 + form[i * 3] * TALL, y = form[i * 3 + 1] * TALL, z = form[i * 3 + 2] * 2.4;
      // On the right they fly up out of the heap, on the left they trickle down.
      const edge = half + WIDE * 0.25;
      const comes = outCubic(clamp((edge - x - a * WIDE * 0.55) / (WIDE * 0.85)));
      const goes = smooth((-x - edge + WIDE * 0.95 - b * WIDE * 0.5) / (WIDE * 0.7));
      const away = 1 - comes;
      x += -away * (x - 0) * 0.35 * a + goes * (a - 0.5) * 6;
      y += -away * away * (34 + 20 * a) - goes * goes * (30 + 34 * e);
      z += away * (b - 0.5) * 16 + goes * (e - 0.5) * 9;
      const t = Math.max(0, number.fallen - 0.5 * a - (y + TALL) * 0.011);
      y -= 46 * t * t;
      x += (b - 0.5) * 14 * t;
      z += (e - 0.5) * 14 * t;
      const breath = Math.sin(time * 0.9 + a * 40 + x * 0.12) * 0.12;
      y += breath;
      at[k * 3] = middle.x + right.x * x + up.x * y + back.x * z;
      at[k * 3 + 1] = middle.y + right.y * x + up.y * y + back.y * z;
      at[k * 3 + 2] = middle.z + right.z * x + up.z * y + back.z * z;
      glow[k] = inner * 0.42 * (0.4 + 0.6 * e) * (number.fallen ? 0 : 1);
    }
  }
}
