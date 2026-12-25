// The arrangement: water and wind that go on, a low bed of chords, blows on stone, the word that hops from head to head.
import { hertz, sound } from "../../../shared/together/sound.js";
import { isCalm } from "../../../shared/together/film.js";

const deep = sound.bed({ frequency: 240, loud: 0, q: 0.4, breath: 0.11, wet: 0.1 });
const surf = sound.bed({ frequency: 900, loud: 0, q: 0.5, breath: 0.16, wet: 0.2, pan: -0.2 });
const wind = sound.bed({ frequency: 420, loud: 0, q: 1.6, type: "bandpass", breath: 0.23, wet: 0.35, pan: 0.2 });
const rain = sound.bed({ frequency: 5200, loud: 0, q: 0.4, type: "bandpass", wet: 0.1 });

// Steps of the village tune. It climbs with every head that hears the word, so that a word that reaches all is a melody.
const LADDER = [50, 54, 57, 62, 64, 66, 69, 71, 74, 76, 78, 81, 83, 86, 88, 90];
let step = 0;
let quiet = 0;

export const music = {
  under(loud = 0.5) {
    deep.set({ loud: 0.34 * loud, frequency: 260 }, 0.6);
    surf.set({ loud: 0 }, 0.4);
    wind.set({ loud: 0 }, 0.5);
    rain.set({ loud: 0 }, 0.3);
  },
  shore(loud = 0.5) {
    deep.set({ loud: 0.1 * loud, frequency: 420 }, 0.6);
    surf.set({ loud: 0.11 * loud, frequency: 1100 }, 0.6);
    wind.set({ loud: 0.03 * loud, frequency: 700 }, 0.6);
    rain.set({ loud: 0 }, 0.3);
  },
  sea(storm) {
    deep.set({ loud: 0.12 + 0.5 * storm, frequency: 200 + 160 * storm }, 0.5);
    surf.set({ loud: 0.10 + 0.22 * storm, frequency: 1200 + 900 * storm }, 0.5);
    wind.set({ loud: 0.03 + 0.42 * storm, frequency: 460 + 380 * storm }, 0.5);
    rain.set({ loud: 0.10 * storm }, 0.5);
  },
  high() {
    deep.set({ loud: 0.1, frequency: 160 }, 1.5);
    surf.set({ loud: 0 }, 1);
    wind.set({ loud: 0.07, frequency: 520 }, 1.5);
    rain.set({ loud: 0 }, 0.3);
  },
  silence(seconds = 0.2) {
    for (const bed of [deep, surf, wind, rain]) bed.set({ loud: 0.004 }, seconds);
    sound.hush(seconds);
  },
  /** The voice of the stone. */
  stone(loud = 0.5, note = 38) {
    sound.note("gong", note, { loud, wet: 0.9 });
    sound.note("bowl", note + 24, { loud: loud * 0.25, wet: 1, late: 0.05 });
  },
  /** A large stone that says nothing. */
  dull(pan = 0) {
    sound.note("wood", 45, { loud: 0.4, pan, wet: 0.15 });
    sound.air({ from: 300, to: 120, seconds: 0.14, loud: 0.16, pan, wet: 0.1 });
  },
  chisel(k, isLast) {
    const note = [69, 66, 71, 69, 74, 71, 76, 81][Math.min(7, k)];
    sound.note("ice", note, { loud: 0.3, wet: 0.5, pan: 0.15 });
    sound.note("wood", 57, { loud: 0.36, wet: 0.35, pan: 0.15 });
    sound.air({ from: 5200, to: 1800, seconds: 0.09, loud: 0.3, attack: 0.002, wet: 0.4 });
    for (let i = 0; i < 6; i++) sound.air({ from: 3000 + i * 500, seconds: 0.03, loud: 0.05, late: 0.16 + i * 0.07 + Math.random() * 0.05, pan: Math.random() - 0.5, attack: 0.002 });
    if (isLast) {
      sound.thump({ note: 33, loud: 0.7 });
      [50, 57, 62, 66, 69, 74].forEach((n, i) => sound.note("bowl", n, { loud: 0.13, late: 0.1 + i * 0.07, wet: 1 }));
    }
  },
  strand(k) {
    sound.air({ from: 2600, to: 700, seconds: 0.2, loud: 0.4, attack: 0.003, wet: 0.25 });
    sound.note("pluck", 38 + k * 3, { loud: 0.7, wet: 0.4 });
    sound.note("string", 33 + k * 4, { loud: 0.24, long: 0.9 + k * 0.3, wet: 0.5 });
  },
  snap() {
    sound.air({ from: 7000, to: 300, seconds: 0.3, loud: 0.8, attack: 0.001, wet: 0.6 });
    sound.note("pluck", 26, { loud: 1, wet: 0.6 });
    sound.thump({ note: 31, loud: 1, seconds: 1.8 });
  },
  splash(loud = 0.6) {
    sound.air({ from: 500, to: 2600, seconds: 1.1, loud: loud * 0.7, attack: 0.03, wet: 0.5, type: "lowpass" });
    sound.air({ from: 3800, to: 900, seconds: 1.7, loud: loud * 0.3, late: 0.12, wet: 0.5 });
  },
  bubble() {
    const from = 260 + Math.random() * 500;
    sound.air({ from, to: from * 2.4, seconds: 0.09, loud: 0.09, q: 9, pan: Math.random() * 1.2 - 0.6, wet: 0.4 });
  },
  /** Long calls from far away in the blue. */
  whale() {
    [[43, 1.5, 0], [50, 0.9, 1.7], [48, 2.0, 2.5], [38, 2.4, 5.0]].forEach(([n, long, late], i) => {
      sound.note("voice", n, { loud: 0.11, long, late, mouth: "oo", pan: -0.5 + i * 0.3, wet: 1 });
      sound.note("whistle", n + 12, { loud: 0.018, long: long * 0.8, late: late + 0.1, pan: -0.5 + i * 0.3, wet: 1 });
    });
  },
  land() {
    sound.thump({ note: 26, loud: 1, seconds: 2.6 });
    sound.note("gong", 26, { loud: 0.6, wet: 1 });
    sound.air({ from: 260, to: 90, seconds: 2.4, loud: 0.5, type: "lowpass", wet: 0.6 });
  },
  start: () => (step = 0),
  /** A head has heard the word (or a lie, which sounds hollow). */
  head(time, pan, isLie, isBack) {
    if (time < quiet) return;
    quiet = time + (isLie ? 0.03 : 0.045);
    if (isLie) {
      sound.note("wood", 37 + Math.floor(Math.random() * 3) * 3, { loud: 0.34, pan, wet: 0.25 });
      sound.note("deep", 49, { loud: 0.07, pan });
      return;
    }
    const note = LADDER[Math.min(LADDER.length - 1, step)];
    step = step >= LADDER.length - 1 ? LADDER.length - 5 : step + 1;
    sound.note(isBack ? "wood" : "pluck", note, { loud: isBack ? 0.2 : 0.17, pan, wet: 0.45 });
    if (!isBack && step % 3 === 0) sound.note("wood", note, { loud: 0.14, pan, wet: 0.3 });
  },
  basket: (pan) => sound.note("wood", 62 + Math.floor(Math.random() * 5) * 2, { loud: 0.05, pan, wet: 0.2 }),
  agreed(loud = 0.2) {
    [38, 50, 57, 62, 66, 69].forEach((n, i) => sound.note(i < 1 ? "deep" : "bowl", n, { loud: loud * (i < 1 ? 1.6 : 0.6), late: i * 0.045, wet: 0.9 }));
  },
  doubt: () => sound.note("horn", 37, { loud: 0.12, long: 1.6, wet: 0.7 }),
  /** Ten minutes have passed, and thousands agree. */
  round(i) {
    const chord = [[50, 57, 62, 66], [43, 55, 59, 62], [45, 57, 61, 64], [47, 54, 59, 62]][i % 4];
    sound.note("deep", chord[0] - 0, { loud: 0.3, wet: 0.8 });
    chord.forEach((n, k) => sound.note("bowl", n + 12, { loud: 0.085, late: k * 0.05, wet: 1 }));
    for (let k = 0; k < 16; k++) sound.note("glass", LADDER[6 + (k % 10)] + (k % 3 === 0 ? 12 : 0), { loud: 0.022, late: 0.1 + Math.sqrt(k / 16) * 0.95 + Math.random() * 0.05, pan: Math.random() * 1.6 - 0.8, wet: 1 });
  },
  /** The great moment: the theme on the gong, over open fifths. */
  theme() {
    if (!isCalm) sound.thump({ note: 26, loud: 1, seconds: 3 });
    for (const up of [0, 12]) sound.theme("gong", { beat: 0.86, loud: up ? 0.2 : 0.46, up: up - 12, wet: 1 });
    sound.theme("bowl", { beat: 0.86, loud: 0.09, up: 12, wet: 1 });
    [38, 45, 50, 57].forEach((n, i) => sound.note("voice", n + 12, { loud: 0.055, long: 7.5, late: 0.2 + i * 0.12, mouth: "oo", pan: i * 0.4 - 0.6, wet: 1 }));
  },
  hertz,
};
