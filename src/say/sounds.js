// What is heard: water that laps, paper, ink, a thread under pull, and a string for every strand that tears.
import { SCALE, sound } from "../../shared/together/sound.js";

const lap = sound.bed({ frequency: 340, breath: 0.17, wet: 0.2 });
const reeds = sound.bed({ frequency: 2600, type: "bandpass", q: 0.5, breath: 0.08, pan: 0.4 });
const pull = sound.bed({ frequency: 900, type: "bandpass", q: 7, wet: 0.3 });

let [near, breeze] = [0, 0];
export const hear = {
  /** How near the water is, 0 to 1. Called again every second: the first sound is only allowed after the first touch. */
  shore(k = near, wind = breeze) {
    [near, breeze] = [k, wind];
    lap.set({ loud: 0.085 * k, frequency: 240 + 180 * k }, 1.2);
    reeds.set({ loud: 0.010 * wind }, 1.5);
  },
  /** Every letter has its note, so every sentence is a small melody. */
  letter(letter, { late = 0, loud = 0.1, pan = 0, voice = "paper" } = {}) {
    if (!/\p{L}|\p{N}/u.test(letter)) return;
    sound.note(voice, SCALE[7 + ((letter.toLowerCase().codePointAt(0) * 5) % 9)], { loud, late, pan, wet: 0.55 });
  },
  pen: (late = 0) => sound.air({ from: 3200 + Math.random() * 1800, to: 2300, seconds: 0.07 + Math.random() * 0.05, loud: 0.016, q: 1.4, late }),
  wipe() {
    sound.air({ from: 700, to: 1700, seconds: 0.26, loud: 0.07, q: 1.1 });
    sound.air({ from: 3600, to: 2600, seconds: 0.09, loud: 0.02, late: 0.42 });
  },
  touch: (loud = 0.12) => sound.note("wood", 86, { loud, wet: 0.4 }),
  drop(strong = 1, pan = 0) {
    sound.note("glass", [74, 78, 81, 86][Math.floor(Math.random() * 4)], { loud: 0.045 * strong, pan, wet: 0.9 });
    sound.air({ from: 500, to: 1500, seconds: 0.1, loud: 0.03 * strong, pan });
  },
  /** The thread creaks under the hand. */
  pull: (k, speed) => pull.set({ loud: Math.min(0.09, speed * 0.05) * (0.3 + k), frequency: 380 + 900 * k }, 0.04),
  strand: (i, isClosing) => sound.note(isClosing ? "pluck" : "paper", isClosing ? [50, 57, 62, 66, 69, 74][i] : [69, 66, 63, 60, 56, 49][i], { loud: isClosing ? 0.2 : 0.26, pan: (i - 2.5) * 0.16, wet: 0.5 }),
  closed() {
    sound.thump({ note: 38, loud: 0.5, seconds: 1.1 });
    [62, 69, 74, 78, 81].forEach((note, i) => sound.note("glass", note, { loud: 0.09, late: 0.05 + i * 0.045, wet: 0.9, pan: (i - 2) * 0.2 }));
    sound.note("bell", 62, { loud: 0.14, wet: 0.9 });
  },
  /** The light goes out. */
  out() {
    sound.air({ from: 900, to: 110, seconds: 0.8, loud: 0.13, type: "lowpass" });
    sound.thump({ note: 31, loud: 0.34, seconds: 0.9 });
  },
  wrong: (loud = 0.05) => sound.note("wood", 49 + Math.floor(Math.random() * 4) * 3, { loud, wet: 0.2, pan: Math.random() - 0.5 }),
  slip: (late = 0) => sound.air({ from: 1800, to: 900, seconds: 0.18, loud: 0.035, late }),
  /** One lantern after another wakes: a rain of soft strings from near to far. */
  many(seconds) {
    for (let i = 0; i < 90; i++) {
      const k = (i / 90) ** 0.72;
      sound.note(i % 3 ? "paper" : "glass", SCALE[8 + Math.floor(Math.random() * 11)], { loud: (i % 3 ? 0.12 : 0.03) * (1 - k * 0.55), late: k * seconds + Math.random() * 0.1, pan: (Math.random() * 2 - 1) * (0.3 + k * 0.7), wet: 0.5 + k * 0.5 });
    }
  },
};
