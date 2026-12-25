// The arrangement: water and wind that go on, a low bed of chords, the pen, the leaves, the news that hops from book to book.
import { sound } from "../../../shared/together/sound.js";
import { isCalm } from "../../../shared/together/film.js";

const deep = sound.bed({ frequency: 240, loud: 0, q: 0.4, breath: 0.11, wet: 0.1 });
const surf = sound.bed({ frequency: 900, loud: 0, q: 0.5, breath: 0.16, wet: 0.2, pan: -0.2 });
const wind = sound.bed({ frequency: 420, loud: 0, q: 1.6, type: "bandpass", breath: 0.23, wet: 0.35, pan: 0.2 });
const rain = sound.bed({ frequency: 5200, loud: 0, q: 0.4, type: "bandpass", wet: 0.1 });

// Steps of the village tune. It climbs with every head that hears the word, so that a word that reaches all is a melody.
const LADDER = [50, 54, 57, 62, 64, 66, 69, 71, 74, 76, 78, 81, 83, 86, 88, 90];
let step = 0;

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
  land() {
    sound.thump({ note: 26, loud: 1, seconds: 2.6 });
    sound.note("gong", 26, { loud: 0.6, wet: 1 });
    sound.air({ from: 260, to: 90, seconds: 2.4, loud: 0.5, type: "lowpass", wet: 0.6 });
  },
  start: () => (step = 0),
  /** The news is in one more book. */
  book(pan) {
    const note = LADDER[Math.min(LADDER.length - 1, step)];
    step = step >= LADDER.length - 1 ? LADDER.length - 5 : step + 1;
    sound.note("pluck", note, { loud: 0.17, pan, wet: 0.45 });
    if (step % 3 === 0) sound.note("wood", note, { loud: 0.14, pan, wet: 0.3 });
  },
  look: (pan) => sound.air({ from: 2600, to: 3600, seconds: 0.12, loud: 0.035, pan, wet: 0.2 }),
  no(pan) {
    sound.note("wood", 45, { loud: 0.24, pan, wet: 0.2 });
    sound.note("wood", 42, { loud: 0.2, pan, late: 0.16, wet: 0.2 });
  },
  lie() {
    sound.note("horn", 37, { loud: 0.12, long: 1.4, wet: 0.7 });
    sound.note("deep", 49, { loud: 0.09 });
  },
  leaf(loud = 0.2, pan = 0) {
    sound.air({ from: 1400, to: 4200, seconds: 0.34, loud, pan, attack: 0.12, wet: 0.15 });
    sound.air({ from: 900, to: 500, seconds: 0.1, loud: loud * 0.8, pan, late: 0.3, attack: 0.004, wet: 0.1 });
  },
  /** The pen on the paper, so many seconds long. */
  pen(seconds) {
    for (let t = 0; t < seconds; t += 0.13 + Math.random() * 0.08) sound.air({ from: 3600 + Math.random() * 1600, to: 2800, seconds: 0.1, loud: 0.045, late: t, attack: 0.02, q: 2, wet: 0.05 });
  },
  shut() {
    sound.air({ from: 500, to: 160, seconds: 0.3, loud: 0.4, attack: 0.004, type: "lowpass", wet: 0.3 });
    sound.note("wood", 38, { loud: 0.4, wet: 0.3 });
  },
  basket: (pan) => sound.note("wood", 62 + Math.floor(Math.random() * 5) * 2, { loud: 0.05, pan, wet: 0.2 }),
  agreed(loud = 0.2) {
    [38, 50, 57, 62, 66, 69].forEach((n, i) => sound.note(i < 1 ? "deep" : "bowl", n, { loud: loud * (i < 1 ? 1.6 : 0.6), late: i * 0.045, wet: 0.9 }));
  },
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
};
