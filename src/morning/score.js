// The music. Every place has the voice of its film; here they sound together for the only time. The theme itself is never changed.
import { ANSWER, sound, THEME } from "../../shared/together/sound.js";

const TUNE = [...THEME, ...ANSWER];
/** The voice of each film, where it sits between left and right, how loud it is next to the others, how far up. */
export const VOICES = {
  hers: ["bell", -0.2, 0.2, 0], dontread: ["piano", -0.5, 0.3, 0], flash: ["string", -0.7, 0.34, 12],
  silence: ["voice", -0.4, 0.4, 0], pencil: ["pluck", -0.3, 0.3, 0], gravity: ["organ", 0.1, 0.16, 0], drop: ["deep", 0.2, 0.3, 0],
  switch: ["glass", 0, 0.26, 12], moonstone: ["bowl", 0, 0.18, 0], trade: ["wood", 0.2, 0.42, 0],
  say: ["paper", 0.2, 0.36, 0], seabed: ["gong", 0.4, 0.22, 0], hold: ["ice", -0.4, 0.26, 0], number: ["grain", -0.3, 0.6, 12], sand: ["whistle", 0.5, 0.12, 0],
};
const between = (a, b) => a + Math.random() * (b - a);

let turn = 0;
/** A place wakes: its voice asks, or it answers the one before. */
export function wake(id) {
  const [voice, pan, loud, up] = VOICES[id];
  const notes = turn++ % 2 ? ANSWER : THEME;
  const beat = 0.34;
  notes.forEach((note, i) => sound.note(voice, note + up, { loud, pan, late: 0.04 + i * beat, long: i === 3 ? 1.5 : beat * 1.1, wet: 0.9 }));
  sound.note("glass", notes[0] + 24, { loud: 0.05, pan, wet: 1 });
}

// Chords under the eight notes, from the deepest note up
const UNDER = [[38, 57, 62, 66], [45, 57, 61, 64], [43, 59, 62, 67], [42, 57, 62, 66], [43, 59, 62, 67], [45, 57, 62, 66], [45, 57, 61, 64], [38, 57, 62, 66]];
const BEATS = [1, 1, 1, 2.5, 1, 1, 1, 2.5];
export const PHRASE = BEATS.reduce((a, b) => a + b);

/**
 * One time round the theme. part 0 to 4: glass alone / piano and strings that are plucked / the singers and the strings / all of them / one voice.
 */
function phrase(part, beat) {
  let t = 0.05;
  TUNE.forEach((note, i) => {
    const long = BEATS[i] * beat;
    const held = long * 0.98;
    const [root, ...upper] = UNDER[i];
    const all = part === 3;
    const n = (voice, what, more) => sound.note(voice, what, { late: t, long: held, wet: 0.75, ...more });
    if (part === 0) {
      n("glass", note + 12, { loud: 0.26, wet: 1.1 });
      if (i % 4 === 3) n("bowl", root + 12, { loud: 0.08, pan: -0.2, wet: 1 });
    }
    if (part === 1) {
      n("piano", note, { loud: 0.3, pan: -0.08 });
      n("glass", note + 12, { loud: 0.08, pan: 0.3, wet: 1.1 });
      n("piano", root, { loud: 0.17, pan: -0.25 });
      const steps = Math.round(BEATS[i] * 2);
      for (let k = 0; k < steps; k++) sound.note(k % 2 ? "paper" : "pluck", [upper[0], upper[2], upper[1], upper[2]][k % 4] + (k > 2 ? 12 : 0), { late: t + (k * beat) / 2, loud: 0.1 + 0.05 * (k === 0), pan: k % 2 ? 0.45 : -0.45, wet: 0.7 });
      if (i === 3 || i === 7) n("bowl", root + 24, { loud: 0.07, pan: 0.3, wet: 1 });
    }
    if (part === 2) {
      const grown = 0.65 + i * 0.05;
      n("voice", note, { loud: 0.3 * grown, pan: -0.15, mouth: i % 2 ? "ah" : "oo", wet: 0.9 });
      n("string", upper[1], { loud: 0.19 * grown, pan: 0.45 });
      n("string", upper[0], { loud: 0.19 * grown, pan: -0.45 });
      n("horn", root + 12, { loud: 0.2 * grown, pan: 0.15 });
      n("piano", note, { loud: 0.12 });
      n("ice", note + 12, { loud: 0.07, pan: 0.55, wet: 1 });
      const steps = Math.round(BEATS[i] * 2);
      for (let k = 0; k < steps; k++) sound.note(k % 2 ? "grain" : "wood", (k % 2 ? 74 : 50) + (k % 4 === 2 ? 7 : 0), { late: t + (k * beat) / 2, loud: k % 2 ? 0.09 : 0.11, pan: k % 2 ? 0.6 : -0.6, wet: 0.35 });
      if (i > 3) n("whistle", upper[2] + (i === 6 ? 0 : 0), { loud: 0.035 + 0.008 * i, pan: 0.7, wet: 1.2 });
    }
    if (all) {
      const top = i === 3 || i === 7 ? 1 : 0.86;
      n("voice", note, { loud: 0.3 * top, pan: -0.2, wet: 0.9 });
      n("voice", upper[1], { loud: 0.15 * top, pan: 0.45, wet: 0.9 });
      n("voice", upper[0], { loud: 0.15 * top, pan: -0.55, wet: 0.9, mouth: "oo" });
      n("string", note + 12, { loud: 0.12 * top, pan: 0.25 });
      n("string", root + 12, { loud: 0.13 * top, pan: -0.35 });
      n("horn", root + 12, { loud: 0.17 * top, pan: 0.05 });
      n("horn", upper[0] + 12, { loud: 0.07 * top, pan: 0.35 });
      for (const [k, one] of upper.entries()) n("organ", one, { loud: 0.055 * top, pan: (k - 1) * 0.3 });
      n("bell", note + 12, { loud: 0.09 * top, pan: 0.4, wet: 1 });
      n("glass", note + 24, { loud: 0.09 * top, pan: -0.4, wet: 1.1 });
      n("whistle", note, { loud: 0.045 * top, pan: 0.65, wet: 1.2 });
      n("deep", root + 12, { loud: 0.24 * top });
      if (i % 4 === 0) n("gong", root + 12, { loud: 0.12, pan: -0.1, wet: 1 });
      if (i % 4 === 0) sound.thump({ note: 38, loud: i ? 0.4 : 0.6, seconds: 1.8, late: t });
      const steps = Math.round(BEATS[i] * 4);
      for (let k = 0; k < steps; k++) sound.note(k % 2 ? "grain" : k % 4 ? "pluck" : "wood", [upper[0], upper[1], upper[2], upper[1]][Math.floor(k / 2) % 4] + 12, { late: t + (k * beat) / 4, loud: k % 2 ? 0.05 : 0.09, pan: k % 4 < 2 ? 0.55 : -0.55, wet: 0.5 });
    }
    if (part === 4) {
      if (i < 7) n("voice", note, { loud: 0.3 - i * 0.01, pan: -0.1, wet: 1.1, mouth: "oo" });
      n("glass", note + 12, { loud: i === 7 ? 0.2 : 0.07, wet: 1.2 });
      if (i === 7) for (const [k, one] of [38, 45, 50, 54, 57, 62].entries()) sound.note("organ", one, { loud: 0.05, late: t + k * 0.09, long: 5, pan: k * 0.2 - 0.5, wet: 1 });
    }
    t += long;
  });
}

/** The great moment: about 46 seconds. `film` is asked for the time, so music and picture stay together. */
export async function finale(film, onPart = () => {}) {
  const PLAN = [[0, 0.8], [1, 0.76], [2, 0.76], [3, 0.8], [4, 0.94]];
  for (const [part, beat] of PLAN) {
    onPart(part, PHRASE * beat);
    if (part === 0) sound.mood("alone", { loud: 0.25, open: 420, seconds: 3 });
    if (part === 1) sound.mood("home", { loud: 0.35, open: 800, seconds: 2 });
    if (part === 2) sound.mood("home", { loud: 0.5, open: 1300, seconds: 3 });
    if (part === 3) {
      sound.mood("home", { loud: 0.85, open: 2400, seconds: 0.8 });
      sound.air({ from: 500, to: 6000, seconds: 2.6, loud: 0.05, q: 0.5, attack: 0.5, wet: 1 });
    }
    if (part === 4) sound.mood("warm", { loud: 0.35, open: 700, seconds: 3 });
    phrase(part, beat);
    await film.wait(PHRASE * beat);
  }
}
export const LENGTH = PHRASE * (0.8 + 0.76 + 0.76 + 0.8 + 0.94);

// ------------------------------------------------------------------------------------------------ the morning itself

const sea = sound.bed({ frequency: 420, breath: 0.11, wet: 0.3 });
const fall = sound.bed({ frequency: 900, wet: 0.5, pan: 0.2 });
const next = { bird: 3, cock: 12, bell: 20, gull: 5 };
let clock = 0;
export const nature = { sea: 0.4, birds: 0, gulls: 0, fall: 0 };
/** One bird says something: a few quick whistled strokes. */
function chirp(loud, pan) {
  const { audio, dry, hall, gain } = sound.inside;
  const now = audio.currentTime + 0.03;
  const kind = Math.floor(Math.random() * 3);
  const base = between(2600, 4300);
  const many = [between(2, 5), between(5, 11), 2][kind] | 0;
  const side = new StereoPannerNode(audio, { pan });
  side.connect(dry);
  side.connect(gain(0.5, hall));
  for (let i = 0; i < many; i++) {
    const t = now + i * [0.13, 0.062, 0.24][kind];
    const long = [0.09, 0.045, 0.19][kind];
    const tone = new OscillatorNode(audio, { frequency: base });
    const level = gain(0, side);
    tone.frequency.setValueAtTime(base * [1.25, 1 + (i % 2) * 0.12, 1][kind], t);
    tone.frequency.exponentialRampToValueAtTime(base * [0.86, 0.95, i ? 0.79 : 1.06][kind], t + long);
    level.gain.setValueAtTime(0, t);
    level.gain.linearRampToValueAtTime(loud, t + long * 0.25);
    level.gain.linearRampToValueAtTime(0, t + long);
    tone.connect(level);
    tone.start(t);
    tone.stop(t + long + 0.02);
  }
}
export function step(dt) {
  if (!sound.isAwake) return;
  clock += dt;
  sea.set({ loud: nature.sea * 0.05 }, 1.2);
  fall.set({ loud: nature.fall * 0.03 }, 1.2);
  if (nature.birds > 0.02 && clock > next.bird) {
    chirp(between(0.004, 0.012) * nature.birds, between(-0.9, 0.9));
    next.bird = clock + between(0.15, 1.5) / nature.birds;
  }
  if (nature.gulls > 0.02 && clock > next.gull) {
    const pan = between(-0.8, 0.8);
    for (let i = 0; i < 3; i++) sound.air({ from: 1500, to: 980, seconds: 0.26, loud: 0.02 * nature.gulls, q: 14, late: i * 0.36, attack: 0.05, pan, wet: 0.9 });
    next.gull = clock + between(3, 7);
  }
}
/** The rattle of the storks. */
export function rattle() {
  for (let i = 0; i < 26; i++) sound.air({ from: 1500, to: 1150, seconds: 0.012, loud: 0.09 * Math.sin((i / 26) * Math.PI) + 0.01, q: 5, attack: 0.001, late: i * 0.052, pan: i % 2 ? 0.12 : -0.12, wet: 0.4 });
}
/** She blows on her hands. */
export const breath = () => sound.air({ from: 900, to: 1500, seconds: 0.7, loud: 0.035, q: 0.7, attack: 0.25, wet: 0.2 });
/** The sun gives way a little under the hand. */
export const pull = (k) => sound.note("bowl", 50 + [0, 7, 9, 16, 19, 21, 28][Math.min(6, Math.floor(k * 7))], { loud: 0.07, wet: 1 });
/** A light is set down. */
export function light() {
  sound.air({ from: 5200, to: 1500, seconds: 0.35, loud: 0.09, q: 0.7, attack: 0.012, wet: 0.3 });
  THEME.forEach((note, i) => sound.note("glass", note + 12, { loud: 0.22, late: 0.1 + i * 0.2, wet: 1 }));
}
export const lantern = () => sound.note("wood", 45, { loud: 0.25, wet: 0.3 });
