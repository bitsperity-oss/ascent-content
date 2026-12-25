// What is heard: a river that gets half as loud each time, and under it, from the beginning, a forest nobody could hear.
import { isCalm } from "../../shared/together/film.js";
import { SCALE, sound } from "../../shared/together/sound.js";

const low = sound.bed({ frequency: 84, q: 0.9, wet: 0.1 });
const body = sound.bed({ frequency: 330, q: 0.35, type: "bandpass", wet: 0.35 });
const hiss = sound.bed({ frequency: 3400, q: 0.3, type: "bandpass", wet: 0.25 });
const wind = sound.bed({ frequency: 520, q: 1.2, type: "bandpass", breath: 0.11, wet: 0.5 });
const leaves = sound.bed({ frequency: 2300, q: 0.5, type: "bandpass", breath: 0.07, wet: 0.4, pan: 0.35 });
const rush = sound.bed({ frequency: 700, q: 1.4, type: "bandpass", wet: 0.4 });
const grind = sound.bed({ frequency: 60, q: 2.2, wet: 0.2 });

let hole = 0; // for a moment after a blow the river holds its breath
let next = 1;
export const voice = {
  river: 1, // as in the rule: 1, one half, one quarter
  forest: 0,
  silence: 0,
  rush: 0,
  grind: 0,
  /** In every step. */
  step(dt) {
    hole = Math.max(0, hole - dt);
    const open = (1 - voice.silence) * (hole > 0 ? 0.12 : 1);
    const fast = hole > 0 ? 0.03 : 0.5;
    low.set({ loud: 2 * voice.river ** 0.9 * open }, fast);
    body.set({ loud: 1.55 * voice.river * open, frequency: 260 + 190 * voice.river ** 0.3 }, fast);
    hiss.set({ loud: 0.42 * voice.river * open }, fast);
    const wood = voice.forest * (1 - voice.silence);
    wind.set({ loud: 0.05 * wood }, 0.8);
    leaves.set({ loud: 0.018 * wood }, 0.8);
    rush.set({ loud: 0.16 * Math.min(1, voice.rush), frequency: 420 + 900 * Math.min(1, voice.rush) }, 0.08);
    grind.set({ loud: 1.5 * voice.grind }, 0.08);
    if (wood < 0.25) return;
    next -= dt;
    if (next > 0) return;
    next = 1.6 + Math.random() * 3.4;
    const what = Math.random();
    const pan = Math.random() * 1.6 - 0.8;
    if (what < 0.3) voice.owl(pan, wood);
    else if (what < 0.75) sound.air({ from: 360, to: 170, seconds: 0.5, loud: 0.06 * wood, pan, attack: 0.12, wet: 0.6 });
    else for (let i = 0; i < 5; i++) sound.air({ from: 5200, seconds: 0.03, loud: 0.02 * wood, pan, late: i * 0.07, q: 12, wet: 0.5 });
  },
  owl(pan, loud = 1) {
    for (const [late, long, note] of [[0, 0.32, 52], [0.75, 0.13, 52], [0.96, 0.6, 51]]) sound.note("whistle", note, { loud: 0.075 * loud, pan, late, long, wet: 1.3 });
  },
  /** The river halves. n: 1 for the first time. */
  blow(n) {
    const loud = Math.max(0.05, 0.95 * 0.72 ** (n - 1));
    hole = n < 6 ? 0.55 : 0.15;
    sound.thump({ note: 24, loud, seconds: 2.6 });
    sound.thump({ note: 36, loud: loud * 0.7, seconds: 0.8 });
    sound.note("deep", 38 + [0, 5, 3, 7, 8][Math.min(n - 1, 4)], { loud: 0.5 * loud, wet: 1.2 });
    if (n < 6) sound.air({ from: 900, to: 90, seconds: 2.2, loud: 0.4 * loud, attack: 0.01, type: "lowpass", wet: 0.8 });
  },
  /** The last of what has been cut off comes down. */
  lands(n) {
    sound.air({ from: 210, to: 60, seconds: 2.4, loud: 0.75 * 0.6 ** (n - 1), attack: 0.05, type: "lowpass", wet: 0.8 });
  },
  touch(x) {
    sound.note("glass", SCALE[11 + Math.floor(Math.random() * 6)], { loud: 0.07, pan: x, wet: 0.9 });
  },
  pearl(i, loud) {
    sound.note("glass", SCALE[19 - (i % 9)], { loud: 0.11 * loud, pan: ((i * 0.37) % 1) - 0.5, wet: 1.1 });
  },
  many(on) {
    // Everybody round the lake hums, low, without opening their mouths.
    for (const [note, pan] of [[38, 0], [45, -0.6], [50, 0.6], [57, -0.3], [54, 0.3]]) sound.note("voice", note, { loud: 0.12 * on, long: 2.6, pan, mouth: "oo", wet: 1 });
  },
  shut() {
    sound.thump({ note: 26, loud: 0.8, seconds: 1.8 });
    sound.air({ from: 300, to: 70, seconds: 1.1, loud: 0.5, attack: 0.01, type: "lowpass", wet: 0.6 });
  },
  breath() {
    sound.air({ from: 700, to: 1100, seconds: 1.1, loud: 0.022, attack: 0.7, wet: 0.05 });
    sound.air({ from: 900, to: 420, seconds: 1.4, loud: 0.018, attack: 0.5, late: 2.1, wet: 0.05 });
  },
  /** Something falls for a very long time. */
  falls(seconds) {
    sound.air({ from: 2600, to: 700, seconds, loud: 0.018, attack: seconds * 0.8, q: 9, wet: 0.8 });
  },
  plink() {
    sound.note("glass", 74, { loud: 0.42, wet: 1.5 });
    sound.note("glass", 86, { loud: 0.12, late: 0.05, wet: 1.6 });
    sound.note("bowl", 62, { loud: 0.2, wet: 1.4 });
    if (!isCalm) sound.thump({ note: 26, loud: 0.4, seconds: 3 });
  },
  split(k) {
    sound.note("glass", SCALE[Math.min(SCALE.length - 1, 5 + k)], { loud: 0.17 * 0.94 ** k, pan: Math.sin(k * 2.4) * 0.5, wet: 1 });
  },
};
