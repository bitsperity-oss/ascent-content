// The sound of sand: single grains that click, many that hiss, and out of the clicks, notes. Falling plays an instrument:
// every step of the height is a string, so that the hand makes the tempo.
import { ANSWER, SCALE, THEME, sound } from "../../shared/together/sound.js";

const hiss = sound.bed({ frequency: 5200, q: 0.7, type: "bandpass", wet: 0.1 });
const wind = sound.bed({ frequency: 300, q: 0.6, wet: 0.5 });
const deep = sound.bed({ frequency: 90, q: 0.9, wet: 0.2 });
const surf = sound.bed({ frequency: 620, q: 0.4, breath: 0.11, wet: 0.4 });

let owed = 0;
export const music = {
  /** Sand that moves: knocks in this step and how much of it is under way. */
  sand(knocks, energy, dt, pan = 0) {
    hiss.set({ loud: Math.min(0.10, energy * 0.00005), frequency: 3800 + Math.min(3200, energy), pan }, 0.06);
    owed = Math.min(3, owed + Math.min(26, knocks * 0.35) * dt);
    while (owed > 1) {
      owed--;
      const note = SCALE[11 + Math.floor(Math.random() * 10)] + 12;
      sound.note("grain", note, { loud: 0.025 + Math.random() * 0.055, pan: pan + (Math.random() - 0.5) * 0.7, wet: 0.35, late: Math.random() * 0.05 });
    }
  },
  /** One grain that lights up, `k` from 0 to 1. */
  spark(k, loud = 0.12, pan = 0) {
    sound.note("grain", SCALE[Math.min(SCALE.length - 1, 8 + Math.round(k * 12))], { loud, pan, wet: 0.8 });
  },
  /** Speed of the fall, powers of ten in a second. */
  fall(speed, height) {
    const s = Math.abs(speed);
    wind.set({ loud: Math.min(0.30, s * 0.035), frequency: 180 + Math.min(4200, s * 420) }, 0.12);
    deep.set({ loud: Math.min(0.4, s * 0.05), frequency: 60 + Math.min(120, s * 14) }, 0.2);
    surf.set({ loud: 0.09 * Math.max(0, 1 - Math.abs(height - 1.6) / 1.5) }, 0.4);
  },
  /** Every third of a power of ten is a string. */
  step(index, speed) {
    const up = [0, 2, 4, 7, 5, 4, 8, 6];
    const note = SCALE[5 + up[((index % 8) + 8) % 8] + (Math.floor(index / 8) % 2) * 3];
    const loud = Math.min(0.15, 0.05 + Math.abs(speed) * 0.02);
    sound.note("grain", note, { loud, pan: Math.sin(index * 1.7) * 0.6, wet: 1 });
    if (index % 4 === 0) sound.note("deep", note - 12, { loud: loud * 0.9, wet: 0.5 });
  },
  /** The theme of the series in the voice of sand: clicks that come faster and faster until they are a tone. */
  theme(beat = 0.78) {
    [...THEME, ...ANSWER].forEach((note, i) => {
      const from = i * beat + (i > 3 ? beat * 0.6 : 0);
      const count = i % 4 === 3 ? 26 : 15;
      for (let k = 0; k < count; k++) {
        const t = k / count;
        sound.note("grain", note + 12, { late: from + beat * (i % 4 === 3 ? 1.7 : 0.92) * (1 - (1 - t) ** 1.7) * 0.9, loud: 0.15 * Math.sin(Math.PI * Math.min(1, 0.15 + t)) ** 0.8, pan: (k % 2 ? 1 : -1) * 0.35 * (1 - t), wet: 1 });
      }
      sound.note("grain", note, { late: from, loud: 0.26, wet: 0.9 });
      sound.note("glass", note, { late: from, loud: 0.05, wet: 1 });
    });
  },
  quiet() {
    for (const bed of [hiss, wind, deep]) bed.set({ loud: 0 }, 0.08);
  },
};
export { sound };
