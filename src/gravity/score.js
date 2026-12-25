// What one hears. An organ in a hall as large as the space: first one note, then a figure that turns with the disk, then all of it.
import { sound } from "../../shared/together/sound.js";

const FIGURES = {
  // Notes that go round, one chord after the other, four beats each
  gather: [[50, 57, 62, 64], [47, 57, 62, 66], [43, 55, 62, 66], [45, 57, 61, 64]],
  whole: [[50, 62, 66, 69], [47, 62, 66, 71], [43, 59, 62, 67], [45, 61, 64, 69]],
  broken: [[47, 54, 62, 64], [47, 54, 61, 64]],
};
const ORDER = [0, 2, 1, 3, 2, 1, 3, 2];
export const score = { figure: null, loud: 0, beat: 0.31, up: 0 };
let clock = 0;
let count = 0;
const low = sound.bed({ frequency: 70, q: 1.1, wet: 0.1 });
const wind = sound.bed({ frequency: 700, type: "bandpass", q: 0.6, breath: 0.09, wet: 0.5 });
const river = sound.bed({ frequency: 900, q: 0.4, breath: 0.13, wet: 0.35 });
export const beds = { low, wind, river };

export function play(figure, { loud = 0.12, beat = 0.31, up = 0 } = {}) {
  if (figure !== score.figure) clock = count = 0;
  Object.assign(score, { figure, loud, beat, up });
}
export function stepScore(dt) {
  if (!score.figure || score.loud < 0.004) return;
  clock -= dt;
  while (clock <= 0) {
    clock += score.beat;
    const chords = FIGURES[score.figure];
    const chord = chords[Math.floor(count / 16) % chords.length];
    const k = count % 8;
    const note = chord[ORDER[k]] + 12 + (count % 16 > 7 && k > 4 ? 12 : 0) + score.up;
    sound.note("organ", note, { loud: score.loud * (k % 4 === 0 ? 1 : 0.62), long: score.beat * 1.5, pan: Math.sin(count * 0.39) * 0.6, wet: 0.9 });
    if (count % 16 === 0) sound.note("organ", chord[0] - 12, { loud: score.loud * 1.5, long: score.beat * 15.5, wet: 0.5 });
    count++;
  }
}
/** A light has been caught: the next step up, and something that weighs. */
const STEPS = [62, 66, 69, 71, 74, 78, 81, 83, 86, 88, 90];
export function caught(n) {
  const note = STEPS[Math.min(n, STEPS.length - 1)];
  sound.note("organ", note, { loud: 0.17, long: 0.7, wet: 1 });
  sound.note("glass", note + 12, { loud: 0.09, wet: 0.9 });
  sound.thump({ note: 33, loud: 0.26 + Math.min(0.3, n * 0.03), seconds: 0.7 });
}
export const thrown = (strong, pan) => sound.air({ from: 380, to: 1500 + strong * 260, seconds: 0.4, loud: 0.05 + strong * 0.012, pan });
export function boom() {
  sound.thump({ note: 21, loud: 1, seconds: 4.2 });
  sound.thump({ note: 33, loud: 0.8, seconds: 2.2, late: 0.02 });
  sound.air({ from: 2400, to: 60, seconds: 3.4, loud: 0.34, wet: 0.9 });
  sound.note("gong", 38, { loud: 0.4, wet: 1 });
  for (const [i, note] of [26, 38, 45, 50, 57, 62].entries()) sound.note("organ", note, { loud: 0.2 - i * 0.018, long: 6.5, wet: 0.9 });
}
export function scratch(seconds) {
  // A pencil on paper: short strokes that never sound alike
  for (let t = 0; t < seconds; t += 0.07 + Math.random() * 0.13) sound.air({ from: 2600 + Math.random() * 2600, to: 3400 + Math.random() * 2000, seconds: 0.05 + Math.random() * 0.14, loud: 0.022 + Math.random() * 0.02, late: t, pan: -0.5 + t / seconds, q: 1.4, wet: 0.12 });
}
export function bird(late, pan, high = 0) {
  const from = 88 + high;
  for (const [i, step] of [0, 5, 3, 7, 3].entries()) sound.note("whistle", from + step - 12, { loud: 0.016, late: late + i * 0.13, long: 0.07, pan, wet: 1 });
}
export const creak = (late = 0) => sound.note("wood", 45 + Math.random() * 5, { loud: 0.09, late, wet: 0.3 });
