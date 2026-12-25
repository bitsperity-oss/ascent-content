// What one hears: rain that thickens when time slows down, the ticking of a leader, thunder that comes late, and one string for every box that opens.
import { ANSWER, SCALE, sound, THEME } from "../../shared/together/sound.js";
import { clamp, isCalm, mix } from "../../shared/together/film.js";

const rain = sound.bed({ frequency: 2400, loud: 0, q: 0.3, breath: 0.09, wet: 0.1 });
const wind = sound.bed({ frequency: 210, loud: 0, q: 0.7, breath: 0.06, wet: 0.3 });
const sea = sound.bed({ frequency: 420, loud: 0, q: 0.4, breath: 0.13, wet: 0.2 });
const pan = (x) => clamp(x * 2 - 1, -0.9, 0.9);
let last = 0;
let known = -1;

export const hear = {
  /** speed of the time and how much it rains, both 0 to 1. Slow rain is a deep breathing. */
  weather(speed, wet, seconds = 0.12) {
    const k = clamp(Math.abs(speed)) ** 0.5;
    // Only when it has changed: every call is one more event for the machine that makes the sound.
    const next = Math.round(k * 40) + Math.round(wet * 40) * 100 + (sound.isAwake ? 1e6 : 0);
    if (next === known) return;
    known = next;
    rain.set({ frequency: mix(190, 2900, k), loud: wet * mix(0.10, 0.075, k) }, seconds);
    wind.set({ loud: 0.05 + 0.07 * wet, frequency: mix(90, 230, k) }, seconds);
    sea.set({ loud: 0.035 + 0.02 * k, frequency: mix(120, 460, k) }, seconds);
  },
  /** The leader has gone a step. x and y from 0 to 1 on the screen. */
  step(x, y, now) {
    if (now - last < 0.045) return;
    last = now;
    sound.note("grain", SCALE[SCALE.length - 1 - Math.round(clamp(y) * 11)], { loud: 0.05 + Math.random() * 0.05, pan: pan(x), wet: 0.7 });
    sound.air({ from: 5200 - y * 2600, to: 2400, seconds: 0.03, loud: 0.05, pan: pan(x), q: 3, attack: 0.002 });
  },
  touch(x) {
    sound.note("glass", 74, { loud: 0.10, pan: pan(x), wet: 0.8 });
    sound.air({ from: 300, to: 1800, seconds: 0.5, loud: 0.05, pan: pan(x) });
  },
  contact() {
    sound.note("deep", 50, { loud: 0.18 });
    sound.note("grain", 86, { loud: 0.12 });
  },
  /** loud 0 to 1, late in seconds as the way of the sound takes it: 343 metres a second. */
  thunder(loud, late = 0, near = 1) {
    if (isCalm) loud *= 0.5;
    if (near > 0.5) {
      sound.air({ from: 2600, to: 240, seconds: 0.55, loud: 0.5 * loud, late, q: 0.4, attack: 0.004, wet: 0.7 });
      sound.air({ from: 900, to: 130, seconds: 0.9, loud: 0.45 * loud, late: late + 0.09, q: 0.5, attack: 0.01, wet: 0.7 });
      sound.thump({ note: 26, loud: 0.9 * loud, seconds: 2.2, late });
      sound.thump({ note: 31, loud: 0.5 * loud, seconds: 1.4, late: late + 0.31 });
    }
    // It rolls, because the far end of the channel is further away than the near one.
    for (let i = 0, t = late + 0.05; i < 11; i++, t += 0.22 + Math.random() * 0.4) sound.air({ from: 60 + Math.random() * 120, to: 42, seconds: 0.7 + Math.random() * 1.4, loud: loud * 1.3 * 0.86 ** i * (0.5 + Math.random() * 0.6), late: t, q: 0.6, type: "lowpass", attack: 0.09, wet: 0.5, pan: Math.random() * 1.2 - 0.6 });
  },
  rise(seconds = 1.4, loud = 0.16) {
    sound.air({ from: 160, to: 5200, seconds, loud, attack: seconds * 0.7, q: 1.4, wet: 0.6 });
  },
  rewind() {
    sound.air({ from: 4200, to: 180, seconds: 1.3, loud: 0.13, attack: 0.5, q: 2.2, wet: 0.6 });
    [81, 78, 74, 69, 66].forEach((note, i) => sound.note("glass", note, { loud: 0.05, late: i * 0.16, wet: 0.9 }));
  },
  scrub(k, x) {
    sound.note("glass", SCALE[4 + Math.round(clamp(k) * 14)], { loud: 0.07, pan: pan(x), wet: 0.8 });
  },
  /** A light has come one hut further: a soft string, and the lid falls shut. */
  hop(i, x) {
    sound.note("pluck", [62, 64, 66, 69, 71, 74, 76, 78, 81][i % 9], { loud: 0.13, pan: pan(x), wet: 0.6 });
    sound.note("wood", 50 + (i % 3) * 2, { loud: 0.20, pan: pan(x), late: 0.05, wet: 0.3 });
  },
  /** Metal turns on metal. */
  turns(x, seconds = 0.6) {
    for (let i = 0; i < 6; i++) sound.note("grain", 90 + (i % 3) * 2, { loud: 0.05 + i * 0.008, pan: pan(x), late: (i / 6) * seconds, wet: 0.3 });
    sound.air({ from: 900, to: 2100, seconds, loud: 0.035, pan: pan(x), q: 5, attack: seconds * 0.6 });
  },
  /** It runs against a tooth. */
  wrong(x) {
    sound.note("wood", 40, { loud: 0.5, pan: pan(x) });
    sound.note("gong", 49, { loud: 0.16, pan: pan(x) });
    sound.air({ from: 3800, to: 1500, seconds: 0.09, loud: 0.12, pan: pan(x), q: 3, attack: 0.002 });
  },
  back(i, x) {
    sound.note("pluck", [78, 74, 71, 69, 66, 64, 62][i % 7], { loud: 0.08, pan: pan(x), wet: 0.8 });
  },
  /** Two clicks: all the teeth go in, and the bolt goes round. */
  fits() {
    sound.air({ from: 5200, to: 2600, seconds: 0.03, loud: 0.3, q: 2, attack: 0.001 });
    sound.note("wood", 57, { loud: 0.6 });
    sound.air({ from: 3400, to: 1500, seconds: 0.05, loud: 0.34, late: 0.24, q: 2, attack: 0.001 });
    sound.note("wood", 45, { loud: 0.7, late: 0.24 });
    sound.thump({ note: 33, loud: 0.4, seconds: 0.5, late: 0.24 });
    sound.note("glass", 81, { loud: 0.12, late: 0.03, wet: 0.9 });
  },
  /** The theme, one note for every box that opens. Six boxes, Ida and the cloud are its eight notes. */
  open(i, x, long = 0.5) {
    if (i < 0) return void sound.note("pluck", THEME[0], { loud: 0.2, pan: pan(x), wet: 0.7 });
    const note = [...THEME, ...ANSWER][Math.min(7, i)];
    sound.note("string", note, { loud: 0.42, pan: pan(x) * 0.6, long, wet: 0.8 });
    sound.note("pluck", note + 12, { loud: 0.22, pan: pan(x), wet: 0.7 });
    sound.note("pluck", note - 12, { loud: 0.16, wet: 0.7 });
  },
  /** In the storm: the higher the hut, the higher the note. k from 0 to 1. */
  paid(k, x, loud = 0.12) {
    const note = SCALE[5 + Math.round(clamp(k) * 13)];
    sound.note("pluck", note, { loud, pan: pan(x), wet: 0.55 });
    if (Math.random() < 0.25) sound.note("string", note - 12, { loud: loud * 0.7, pan: pan(x), long: 0.7, wet: 0.8 });
  },
};
export { sound };
