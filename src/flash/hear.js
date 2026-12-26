// What one hears: rain, the ticking of a flash that feels its way, thunder that comes late, paper, coins, and a string for every hand the word reaches.
import { SCALE, sound, THEME } from "../../shared/together/sound.js";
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
    rain.set({ frequency: mix(190, 2900, k), loud: wet * mix(0.031, 0.021, k) }, seconds);
    wind.set({ loud: 0.045 + 0.031 * wet, frequency: mix(90, 230, k) }, seconds);
    sea.set({ loud: 0.035 + 0.02 * k, frequency: mix(120, 460, k) }, seconds);
  },
  /** The leader has gone a step. x and y from 0 to 1 on the screen. */
  step(x, y, now) {
    if (now - last < 0.045) return;
    last = now;
    sound.note("grain", SCALE[SCALE.length - 1 - Math.round(clamp(y) * 11)], { loud: 0.05 + Math.random() * 0.05, pan: pan(x), wet: 0.7 });
    sound.air({ from: 5200 - y * 2600, to: 2400, seconds: 0.03, loud: 0.05, pan: pan(x), q: 3, attack: 0.002 });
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
  /** Something has come one hand further: a soft string and a knock. */
  hop(i, x) {
    sound.note("pluck", [62, 64, 66, 69, 71, 74, 76, 78, 81][i % 9], { loud: 0.13, pan: pan(x), wet: 0.6 });
    sound.note("wood", 50 + (i % 3) * 2, { loud: 0.20, pan: pan(x), late: 0.05, wet: 0.3 });
  },
  back(i, x) {
    sound.note("pluck", [78, 74, 71, 69, 66, 64, 62][i % 7], { loud: 0.08, pan: pan(x), wet: 0.8 });
  },
  paper(x) {
    sound.air({ from: 3600, to: 1500, seconds: 0.16, loud: 0.12, pan: pan(x), q: 1.2, attack: 0.02 });
    sound.air({ from: 2200, to: 4200, seconds: 0.1, loud: 0.06, late: 0.12, pan: pan(x), q: 1.6, attack: 0.02 });
  },
  /** A pen, line by line. */
  scratch(i) {
    sound.air({ from: 4300 + (i % 3) * 500, to: 3000, seconds: 0.07, loud: 0.05, q: 4, attack: 0.01, pan: ((i % 5) - 2) * 0.1 });
  },
  stamp() {
    sound.note("wood", 45, { loud: 0.6 });
    sound.thump({ note: 36, loud: 0.45, seconds: 0.5 });
  },
  no(x) {
    sound.note("wood", 40, { loud: 0.4, pan: pan(x) });
    sound.note("gong", 49, { loud: 0.14, pan: pan(x) });
  },
  /** Coin number k lands on the others. */
  coin(k, x, late = 0) {
    sound.note("ice", 86 + ((k * 2) % 7), { loud: 0.13, pan: pan(x), late, wet: 0.35 });
    sound.note("grain", 93, { loud: 0.1, pan: pan(x), late: late + 0.01, wet: 0.2 });
  },
  /** A lock snaps shut. */
  snap(x) {
    sound.note("wood", 57, { loud: 0.35, pan: pan(x) });
    sound.note("ice", 74, { loud: 0.16, pan: pan(x), late: 0.03, wet: 0.2 });
  },
  /** It springs open: two clicks and the lid. */
  click(x) {
    sound.note("wood", 64, { loud: 0.4, pan: pan(x) });
    sound.note("ice", 81, { loud: 0.2, pan: pan(x), late: 0.05, wet: 0.3 });
    sound.note("wood", 48, { loud: 0.28, pan: pan(x), late: 0.18 });
  },
  /** Somebody pulls at it, and it stays shut. */
  rattle(x) {
    for (let i = 0; i < 5; i++) sound.note("wood", 52 + (i % 2) * 3, { loud: 0.22, pan: pan(x), late: i * 0.085 });
  },
  word(x) {
    [74, 78, 81].forEach((note, i) => sound.note("glass", note, { loud: 0.09, pan: pan(x), late: i * 0.07, wet: 0.8 }));
  },
  /** The word has reached the next hand, and it is the right one: the notes of the theme, one after the other. */
  right(i, x) {
    const note = THEME[i % 4];
    sound.note("string", note, { loud: 0.32, pan: pan(x) * 0.6, long: 0.7, wet: 0.8 });
    sound.note("pluck", note + 12, { loud: 0.22, pan: pan(x), wet: 0.7 });
  },
  /** In the storm: the higher the hut, the higher the note. k from 0 to 1. */
  paid(k, x, loud = 0.12) {
    const note = SCALE[5 + Math.round(clamp(k) * 13)];
    sound.note("pluck", note, { loud, pan: pan(x), wet: 0.55 });
    if (Math.random() < 0.25) sound.note("string", note - 12, { loud: loud * 0.7, pan: pan(x), long: 0.7, wet: 0.8 });
  },
};
export { sound };
