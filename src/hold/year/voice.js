// The sound of this film: a drawer, loaves that go, coins that freeze, drops that fall in tune, a hose, and the long breath of the years.
import { sound } from "../../../shared/together/sound.js";

const HIGH = [74, 78, 81, 83, 86, 88, 90];
let step = 0;
export const hosing = sound.bed({ type: "bandpass", frequency: 2600, q: 0.5, wet: 0.1, pan: -0.5 });
export const wind = sound.bed({ type: "lowpass", frequency: 320, breath: 0.11, wet: 0.25 });
/** One drop: the note, and the little hollow it makes in the water. */
export function drip(loud = 0.2, note = HIGH[(step += 3) % HIGH.length]) {
  const pan = Math.sin(step * 1.7) * 0.35;
  sound.note("ice", note, { loud, pan, wet: 0.7 });
  const inside = sound.inside;
  if (!inside || !sound.isAwake) return;
  const { audio, dry, hall, gain } = inside;
  const now = audio.currentTime + 0.03;
  const level = gain(0, dry);
  level.connect(gain(0.8, hall));
  level.gain.setValueAtTime(0.0001, now);
  level.gain.exponentialRampToValueAtTime(loud * 0.55, now + 0.008);
  level.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
  const tone = new OscillatorNode(audio, { frequency: 420 });
  tone.frequency.setValueAtTime(420 + (step % 5) * 40, now);
  tone.frequency.exponentialRampToValueAtTime(1500, now + 0.11);
  tone.connect(level);
  tone.start(now);
  tone.stop(now + 0.15);
}
export const freeze = () => [62, 69, 74, 78, 81, 86, 90, 93].forEach((note, i) => sound.note("ice", note, { loud: 0.13, late: i * 0.11, pan: (i % 2 ? 1 : -1) * 0.4, wet: 0.8 }));
export const clink = (loud = 0.3) => [81, 88, 93].forEach((note, i) => sound.note("ice", note, { loud: loud / (i + 1), late: i * 0.045, wet: 0.5 }));
export const stone = (i) => (sound.note("wood", [38, 45, 50, 54, 57, 50, 45, 62][i % 8], { loud: 0.12, pan: -0.45 + (i % 90) / 100, wet: 0.6 }), sound.note("wood", [50, 57, 62, 66, 69, 62, 57, 74][i % 8], { loud: 0.05, pan: -0.4, wet: 0.8, late: 0.01 }));
export const sprout = (i) => sound.note("pluck", [74, 78, 81, 76, 83, 86, 78, 88][i % 8], { loud: 0.07, pan: Math.sin(i * 2.3) * 0.7, wet: 0.9 });
/** What stays lands in the hand. */
export function land() {
  sound.thump({ note: 26, loud: 0.95, seconds: 2.4 });
  sound.note("bowl", 50, { loud: 0.34, wet: 0.9 });
  sound.note("bowl", 57, { loud: 0.16, wet: 0.9, late: 0.05 });
}
/** The great moment: the theme on ice, with everything that has grown under it. */
export function bloom() {
  const beat = 0.72;
  sound.thump({ note: 26, loud: 0.9, seconds: 2.6 });
  sound.theme("ice", { beat, loud: 0.42, up: 12, wet: 0.9 });
  sound.theme("ice", { beat, loud: 0.30, wet: 0.7 });
  sound.theme("string", { beat, loud: 0.20, wet: 0.9 });
  sound.theme("glass", { beat, loud: 0.10, up: 24, wet: 1, late: 0.02 });
  [38, 45, 54, 57, 62].forEach((note, i) => sound.note("string", note, { loud: 0.11, long: beat * 4.2, pan: (i - 2) * 0.3 }));
  [43, 50, 59, 62, 67].forEach((note, i) => sound.note("string", note, { loud: 0.11, long: beat * 2, late: beat * 4.5, pan: (i - 2) * 0.3 }));
  [38, 45, 54, 57, 62].forEach((note, i) => sound.note("string", note, { loud: 0.12, long: beat * 5, late: beat * 6.5, pan: (i - 2) * 0.3 }));
  return beat * 11;
}
/** Paper falls, wood slides and stops. */
export const paper = () => sound.air({ from: 3200, to: 1800, seconds: 0.5, loud: 0.05, wet: 0.3 });
export const drawer = () => (sound.air({ from: 260, to: 420, seconds: 0.7, loud: 0.13, q: 1.4, wet: 0.2 }), sound.note("wood", 45, { loud: 0.24, late: 0.72, wet: 0.3 }));
export const crumb = (i) => sound.note("pluck", [86, 83, 81, 78, 76, 74, 71, 69][i % 8] - 12 * Math.floor(i / 16), { loud: 0.09, pan: 0.6 - i * 0.02, wet: 0.5 });
