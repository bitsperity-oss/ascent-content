// The tune of the square. Everybody has a small figure of their own, and plays it as gladly as they are: nobody adds it up, one only hears all of them.
import { sound, SCALE, THEME, ANSWER } from "../../shared/together/sound.js";

// Four bars in D, as notes of a chord: every figure is written in steps of it, so any two of them fit together.
const BARS = [[50, 57, 62, 66, 69, 74, 78, 81], [47, 54, 62, 66, 71, 74, 78, 83], [43, 55, 62, 67, 71, 74, 79, 83], [45, 57, 61, 64, 69, 76, 81, 85]];
// [voice, sixteenths of the bar, steps of the chord, loudness, pan]
const FIGURES = [
  ["wood", [0, 6, 10], [2, 4, 3], 0.2, -0.3], // potter
  ["wood", [0, 4, 8, 12], [1, 2, 1, 2], 0.26, 0], // baker: he carries the others
  ["pluck", [0, 8], [0, 1], 0.24, -0.6], // fisher
  ["wood", [2, 6, 14], [4, 5, 4], 0.17, 0.25], // nora
  ["pluck", [4, 12, 15], [2, 3, 4], 0.17, -0.45], // cobbler
  ["wood", [3, 7, 11, 13], [5, 6, 5, 4], 0.13, 0.6], // beekeeper
  ["glass", [8], [5], 0.05, -0.3], // ida
  ["pluck", [0, 3, 6, 10, 12], [4, 5, 6, 5, 3], 0.17, 0.1], // amara
  ["wood", [5, 9, 14], [6, 5, 7], 0.12, 0.5], // farmer
  ["glass", [2, 10], [7, 6], 0.035, 0.45], // child
];

export function createMusic() {
  let clock = 0, step = -1, rise = 0;
  const music = {
    /** Beats in a minute. */
    pace: 100,
    /** 0 nothing, 1 the whole band. */
    loud: 0,
    /** How glad each one is, from 0 to 1. */
    glad: FIGURES.map(() => 0),
    drum: 0,
    bar: 0,
    onStep: () => {},
    step(dt) {
      clock += (dt * music.pace) / 15;
      while (clock >= 1) {
        clock -= 1;
        step = (step + 1) % 64;
        const at = step % 16, chord = BARS[(step >> 4) & 3];
        music.bar = step >> 4;
        music.onStep(step);
        if (music.loud < 0.02) continue;
        FIGURES.forEach(([voice, when, notes, loud, pan], i) => {
          const k = when.indexOf(at);
          if (k >= 0 && music.glad[i] > 0.12) sound.note(voice, chord[notes[k]], { loud: loud * music.loud * music.glad[i] ** 1.3 * (at % 4 ? 0.8 : 1), pan, wet: 0.35, late: 0.012 * ((i * 7) % 3) });
        });
        if (music.drum > 0.05) {
          const d = music.drum * music.loud;
          if (at % 8 === 0) sound.thump({ note: 38, loud: 0.34 * d, seconds: 0.35 });
          if (at % 4 === 2) sound.air({ from: 6200, to: 5200, seconds: 0.05, loud: 0.05 * d, q: 1.4, pan: 0.25 });
          if (at % 8 === 4) sound.note("wood", 86, { loud: 0.09 * d, wet: 0.25, pan: -0.2 });
        }
      }
    },
    chord: () => BARS[music.bar],
    /** A swap that fits: two halves of a chord that meet, one for each hand. */
    fits(pan = 0) {
      const c = BARS[music.bar], up = Math.min(2, rise++ >> 1);
      sound.note("wood", c[2 + up], { loud: 0.4, pan: pan - 0.35, wet: 0.35 });
      sound.note("wood", c[3 + up], { loud: 0.38, pan: pan + 0.35, late: 0.05, wet: 0.35 });
      sound.note("pluck", c[4 + up], { loud: 0.26, pan: pan - 0.2, late: 0.1, wet: 0.5 });
      sound.note("pluck", c[5 + up], { loud: 0.24, pan: pan + 0.2, late: 0.16, wet: 0.5 });
      sound.note("glass", c[5 + up] + 12, { loud: 0.07, pan, late: 0.2, wet: 0.9 });
      sound.thump({ note: 45, loud: 0.3, seconds: 0.25 });
    },
    lift(pan = 0) {
      sound.note("wood", 74, { loud: 0.16, pan, wet: 0.2 });
      sound.air({ from: 500, to: 1500, seconds: 0.12, loud: 0.05, pan });
    },
    /** Somebody who would like it. */
    wants(k, pan = 0) {
      sound.note("grain", SCALE[13 + (k % 5)], { loud: 0.11, pan, wet: 0.3 });
    },
    no(pan = 0) {
      sound.note("wood", 57, { loud: 0.3, pan, wet: 0.12 });
      sound.note("wood", 54, { loud: 0.3, pan, late: 0.13, wet: 0.12 });
    },
    whoosh(pan = 0, seconds = 0.4) {
      sound.air({ from: 700, to: 2100, seconds, loud: 0.06, pan, q: 1.2, attack: 0.08 });
    },
    /** The shell goes from hand to hand: one step up every time. */
    hand(k, pan = 0) {
      const c = BARS[k % 4], note = [57, 59, 62, 64, 66, 69, 71, 74, 76, 78, 81, 83, 86][Math.min(12, k)];
      sound.note("wood", note, { loud: 0.46, pan, wet: 0.45 });
      sound.note("pluck", note + 12, { loud: 0.24, pan: -pan, late: 0.03, wet: 0.6 });
      sound.note("glass", note + 12, { loud: 0.07, pan, late: 0.04, wet: 1 });
      if (k > 2) sound.note("pluck", c[0], { loud: 0.3, wet: 0.4 });
      sound.thump({ note: 45, loud: 0.22 + k * 0.03, seconds: 0.25 });
    },
    cluck(pan = 0.3) {
      for (const [k, late] of [[0, 0], [1, 0.16], [2, 0.3], [5, 0.62]]) sound.air({ from: 820 + k * 90, to: k === 5 ? 1500 : 640, seconds: k === 5 ? 0.22 : 0.07, loud: 0.16, pan, late, q: 9, wet: 0.2 });
    },
    /** Somebody else's square has found it too. */
    far(note, pan, loud) {
      sound.note("wood", note, { loud, pan, wet: 0.9 });
      sound.note("glass", note + 12, { loud: loud * 0.22, pan, wet: 1, late: 0.03 });
    },
    /** The theme of the series, in wood, with everything the square has under it. */
    theme(beat) {
      const notes = [...THEME, ...ANSWER];
      notes.forEach((note, i) => {
        const late = i * beat + (i >= 4 ? beat * 0.5 : 0);
        const loud = i % 4 === 3 ? 0.55 : 0.48;
        // Wood rings only briefly, so it is struck again and again, as a marimba does.
        const rolls = i % 4 === 3 ? 7 : 3;
        for (let r = 0; r < rolls; r++) sound.note("wood", note + (r % 2 ? 0 : 12), { loud: loud * (r ? 0.42 : 1) * (1 - r * 0.07), late: late + (r * beat) / 4, wet: 0.55, pan: r % 2 ? 0.25 : -0.25 });
        sound.note("wood", note - 12, { loud: loud * 0.6, late, wet: 0.5 });
        sound.note("pluck", note, { loud: 0.3, late, wet: 0.7 });
      });
      return (notes.length + 2) * beat;
    },
  };
  return music;
}
