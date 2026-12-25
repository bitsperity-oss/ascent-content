// What is heard. The theme belongs to the pluck here: every thread is a string.
import { SCALE, sound } from "../../shared/together/sound.js";
import { clamp } from "../../shared/together/film.js";

const pan = (x) => clamp((x / innerWidth) * 2 - 1, -1, 1) * 0.6;
const high = (i) => SCALE[clamp(Math.round(i), 0, SCALE.length - 1)];
// A small melody that the pulls walk along, so that it goes somewhere.
const WALK = [7, 9, 10, 8, 11, 10, 12, 9, 13, 12, 14, 11, 15, 13, 16, 14];
let step = 0;
let hum;
const scratch = sound.bed({ type: "bandpass", frequency: 2400, q: 0.9, wet: 0.05 });
const rush = sound.bed({ type: "bandpass", frequency: 400, q: 0.5, wet: 0.5 });
const room = sound.bed({ type: "lowpass", frequency: 260, wet: 0.1 });

export const music = {
  quietRoom: () => room.set({ loud: 0.012 }, 1),
  touch(x) {
    sound.note("wood", 74, { loud: 0.1, pan: pan(x), wet: 0.2 });
    sound.air({ from: 3200, to: 1800, seconds: 0.05, loud: 0.03, pan: pan(x) });
  },
  /** The strain of something that is being pulled: k from 0 to 1. */
  strain(k) {
    const inside = sound.inside;
    if (!inside) return;
    if (!hum) {
      const { audio, gain, dry, hall } = inside;
      const level = gain(0, dry);
      level.connect(gain(0.3, hall));
      const tones = [1, 1.005, 2.01].map((times) => {
        const tone = new OscillatorNode(audio, { type: "triangle", frequency: 110 * times });
        tone.connect(gain(0.3 / times, level));
        tone.start();
        return [tone, times];
      });
      hum = { audio, level, tones };
    }
    const now = hum.audio.currentTime;
    hum.level.gain.setTargetAtTime(k > 0 ? 0.02 + k * k * 0.16 : 0, now, k > 0 ? 0.03 : 0.05);
    for (const [tone, times] of hum.tones) tone.frequency.setTargetAtTime(110 * times * 2 ** (k * 1.05), now, 0.03);
  },
  /** One notch of the pencil while it slides apart. */
  notch(i, x) {
    sound.note("wood", 66 + i * 3, { loud: 0.16, pan: pan(x), wet: 0.25 });
    sound.note("grain", 86 + i, { loud: 0.06, pan: pan(x) });
  },
  /** It comes apart: a snap, then a string for each that springs out. */
  apart(count, x, isPerson) {
    const at = WALK[step++ % WALK.length];
    sound.note("wood", 57, { loud: 0.34, pan: pan(x), wet: 0.3 });
    sound.thump({ note: 40, loud: 0.26, seconds: 0.35 });
    sound.air({ from: 900, to: 3400, seconds: 0.22, loud: 0.07, pan: pan(x) });
    for (let i = 0; i < count; i++) sound.note("pluck", high(at + i * 2 - 2), { loud: 0.2 - i * 0.015, pan: pan(x) + (i - count / 2) * 0.12, late: 0.05 + i * 0.07, wet: 0.6 });
    if (isPerson) sound.note("glass", high(at + 5), { loud: 0.06, late: 0.3, wet: 0.9 });
  },
  hello(x) {
    sound.note("pluck", high(10 + Math.random() * 6), { loud: 0.14, pan: pan(x), wet: 0.6 });
  },
  /** Many at once: n is how many have come so far. */
  many(n, all) {
    const k = n / all;
    sound.note("pluck", high(4 + ((n * 5) % 7) + k * 9), { loud: 0.07 + 0.05 * k, pan: Math.sin(n * 2.4) * 0.8, wet: 0.7 });
    if (n % 16 === 0) sound.note("piano", high(2 + k * 8), { loud: 0.09, wet: 0.8 });
  },
  chair() {
    for (let i = 0; i < 3; i++) sound.air({ from: 1500 + i * 260, to: 2300 - i * 200, seconds: 0.2, loud: 0.028, late: i * 0.34, q: 14, wet: 0.8 });
  },
  closed() {
    sound.thump({ note: 33, loud: 0.7, seconds: 1.6 });
    sound.air({ from: 900, to: 120, seconds: 1.4, loud: 0.2, type: "lowpass", wet: 0.6 });
    sound.note("wood", 45, { loud: 0.4, wet: 0.7 });
  },
  news(i) {
    sound.note("pluck", high(17 - (i % 9)), { loud: 0.055, pan: Math.sin(i * 1.7) * 0.85, wet: 0.8 });
  },
  /** The rush in which the world falls back: k from 0 to 1. */
  fall(k) {
    rush.set({ loud: k <= 0 || k >= 1 ? 0 : 0.03 + 0.34 * k * k, frequency: 180 + 3400 * k ** 2.2 }, 0.05);
  },
  fallNote(i) {
    sound.note("pluck", high(20 - (i % 21)), { loud: 0.05 + 0.06 * (i / 90), pan: Math.sin(i * 2.4) * 0.9, wet: 0.5 });
  },
  land() {
    sound.thump({ note: 31, loud: 1, seconds: 2 });
    sound.note("wood", 50, { loud: 0.5, wet: 0.6 });
    sound.note("wood", 57, { loud: 0.4, late: 0.03, wet: 0.5 });
  },
  roll(i) {
    sound.note("wood", 62 - (i % 2) * 3, { loud: 0.22 / (1 + i * 0.25), wet: 0.25 });
  },
  /** The pencil on the paper: how fast and how hard. */
  scratch(speed, press) {
    const k = clamp(speed / 26);
    scratch.set({ loud: speed > 0.2 ? (0.015 + 0.075 * k ** 0.7) * press : 0, frequency: 1500 + 3000 * k }, speed > 0.2 ? 0.02 : 0.04);
  },
};
export { sound };
