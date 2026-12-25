// What is heard. The hall, the notes and the theme are those of the series.
import { CHORDS, SCALE, sound } from "../../../shared/together/sound.js";

const sea = sound.bed({ frequency: 420, q: 0.3, breath: 0.16, wet: 0.2 });
const wings = sound.bed({ frequency: 2600, type: "bandpass", q: 0.7, wet: 0.3 });
const glow = sound.bed({ frequency: 180, q: 0.6, breath: 0.4, wet: 0.4 });
const rustle = sound.bed({ frequency: 3400, type: "bandpass", q: 0.5, wet: 0.35 });
const wind = sound.bed({ frequency: 300, q: 0.5, breath: 0.09, wet: 0.4 });
let last = 0;
const soon = (gap) => {
  const now = performance.now() / 1000;
  if (now - last < gap) return false;
  last = now;
  return true;
};
export const voice = {
  sea, wings, glow, rustle, wind,
  /** Paper tears in jerks: many small cracks, each a little different. */
  tear(how, pan = 0) {
    for (let k = 0; k < 2 + how * 5; k++) sound.air({ from: 2200 + Math.random() * 5200, to: 900 + Math.random() * 1800, seconds: 0.02 + Math.random() * 0.06, loud: 0.10 + how * 0.22 * Math.random(), late: Math.random() * 0.09, q: 0.6, attack: 0.002, pan, wet: 0.12 });
  },
  crumple(pan = 0) {
    sound.air({ from: 900, to: 500, seconds: 0.18, loud: 0.10, q: 0.5, pan });
    for (let k = 0; k < 4; k++) sound.air({ from: 3000 + Math.random() * 3000, seconds: 0.02, loud: 0.05, late: Math.random() * 0.2, attack: 0.002, pan });
  },
  splash(pan = 0) {
    sound.air({ from: 1800, to: 320, seconds: 1.6, loud: 0.26, q: 0.4, attack: 0.25, pan, wet: 0.4 });
  },
  beat(loud, pan = 0) {
    sound.thump({ note: 33, loud: 0.55 * loud, seconds: 0.35 });
    sound.thump({ note: 36, loud: 0.34 * loud, seconds: 0.26, late: 0.29 });
    void pan;
  },
  /** One letter goes: a note that climbs with their number, but never a rattle. */
  letter(kind, many, pan = 0) {
    if (!soon(kind === "grain" ? 0.05 : 0.075)) return;
    const from = kind === "bowl" ? 3 : 8;
    sound.note(kind, SCALE[from + (many % 9)], { loud: kind === "bowl" ? 0.07 : 0.10, pan: Math.max(-1, Math.min(1, pan)), wet: 0.8 });
  },
  chord(kind, name, { loud = 0.2, gap = 0.09, up = 12, late = 0 } = {}) {
    CHORDS[name].forEach((note, i) => sound.note(kind, note + up, { loud, late: late + i * gap, pan: (i % 2 ? 1 : -1) * 0.35, wet: 0.8, long: 3 }));
  },
  key() {
    sound.note("wood", 74 + Math.floor(Math.random() * 5), { loud: 0.05, wet: 0.15 });
    sound.air({ from: 4200, seconds: 0.02, loud: 0.05, attack: 0.002, wet: 0.1 });
  },
  silence() {
    for (const bed of [wings, rustle, wind]) bed.set({ loud: 0 }, 0.5);
    for (const bed of [sea, glow]) bed.set({ loud: 0.03 }, 0.5);
    sound.hush(0.5);
  },
};
export { sound };
