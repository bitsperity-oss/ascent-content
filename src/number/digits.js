// Seventy-eight places. Only the upper bound is written in sand.
import * as THREE from "three";
import { isCalm, mix, smooth, smoother } from "../../shared/together/film.js";
import { createGrains } from "./crystals.js";
import { front } from "./front.js";
import { randomFrom } from "./heap.js";
import { isSmall } from "./stage.js";

export const WIDE = 17;
const TALL = 25;
const EACH = isSmall ? 330 : 470;
const PLACES = 78;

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

const grains = createGrains(EACH * 2 + PLACES);
const bundle = randomFrom(8);
const own = Array.from({ length: grains.count }, (_, i) => {
  const turn = new THREE.Quaternion(bundle() - 0.5, bundle() - 0.5, bundle() - 0.5, bundle() - 0.5);
  turn.normalize().toArray(grains.turn, i * 4);
  return [bundle(), bundle(), bundle()];
});

let forms;
export const number = front.add({
  grains,
  figures: String(PLACES),
  lift: 0,
  light: 0,
  fallen: 0,
  isShown: false,
  async prepare() {
    forms = await shapesOf(number.figures, EACH);
  },
});

// The forty or so milliseconds between frames should never be enough
// to sweep a numeral off screen. Let it rise from the same heap instead.
// One bead of the necklace for every possible place, in six groups.
export function place({ right, up, back, high }, middle, half, time) {
  const { at, glow, about } = grains;
  const rx = Math.min(half * 0.83, high * 0.335);
  const ry = Math.min(rx * 0.78, high * 0.203);
  const unit = Math.min(rx / 23.8, ry / 16);
  const t = isCalm ? 0 : time;
  const fill = (k, x, y, z, size, bright, delay) => {
    const [a, b, e] = own[k];
    const arrived = smoother((number.lift - delay) / 0.58);
    const fall = Math.max(0, number.fallen - 0.44 * a);
    const from = (b - 0.5) * 2;
    const spin = (1 - arrived) * (e < 0.5 ? 1 : -1);
    if (!isCalm) {
      // The grains separate and settle, then fall under gravity.
      x = mix(13 * from, x, arrived) + 13 * spin * Math.sin(arrived * 3.14) * a + (b - 0.5) * 12 * fall;
      y = mix(-26 - 5 * e, y, arrived) + 4 * Math.sin(arrived * 3.14) * e - 53 * fall ** 2;
      z += spin * 10 * b + (e - 0.5) * 12 * fall;
    }
    const show = smooth(arrived * 3) * (isCalm ? 1 - smooth(number.fallen * 2) : 1);
    const offset = k * 3;
    at[offset] = middle.x + unit * (right.x * x + up.x * y + back.x * z);
    at[offset + 1] = middle.y + unit * (right.y * x + up.y * y + back.y * z);
    at[offset + 2] = middle.z + unit * (right.z * x + up.z * y + back.z * z);
    about[k * 4] = Math.max(0.001, size * unit * show);
    glow[k] = bright * show * (1 - smooth(number.fallen * 2));
  };
  for (let cell = 0; cell < 2; cell++) {
    const form = forms.get(number.figures[cell]);
    for (let i = 0; i < EACH; i++) {
      const k = cell * EACH + i, [a, b, e] = own[k];
      const x = (cell - 0.5) * WIDE + form[i * 3] * TALL;
      const y = form[i * 3 + 1] * TALL + Math.sin(t * 0.8 + a * 16) * 0.10;
      const z = form[i * 3 + 2] * 2.4;
      const light = isCalm ? 0 : 0.13 * Math.exp(-(((t % 6) - 3 - x * 0.094) ** 2) * 2.4);
      fill(k, x, y, z, 0.55 + 0.18 * b, 0.16 + light + 0.12 * e, cell * 0.11 + a * 0.24);
    }
  }
  for (let j = 0; j < PLACES; j++) {
    const phase = (j + Math.floor(j / 13) * 0.75) / (PLACES + 4.5);
    const angle = Math.PI * 2 * phase;
    const spark = Math.exp(-(((number.light * PLACES - j) / 3.1) ** 2));
    const bright = smooth((number.light * PLACES - j) / 3);
    const size = j % 13 ? 0.44 : 0.62;
    fill(EACH * 2 + j, rx * Math.sin(angle) / unit, ry * Math.cos(angle) / unit, Math.sin(angle * 2 + t * 0.74) * 1.05,
      size, 0.05 + bright * 0.38 + spark * 0.62, 0.21 + phase * 0.2);
  }
}
