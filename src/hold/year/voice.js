// The sound of this film: drops that fall in tune, a saw, a hose, the hurry of the market, and the long breath of the years.
import { hertz, sound } from "../../../shared/together/sound.js";

const HIGH = [74, 78, 81, 83, 86, 88, 90];
let step = 0;
let beat = 0;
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
export const heart = (loud) => (sound.thump({ note: 30, loud, seconds: 0.35 }), sound.thump({ note: 28, loud: loud * 0.6, seconds: 0.4, late: 0.24 }));
/** One pull of the saw. */
export const pull = (way) => sound.air({ from: way ? 1500 : 2300, to: way ? 2400 : 1300, seconds: 0.16, loud: 0.10, q: 1.6, wet: 0.2, pan: -0.25 });
export const swish = () => sound.air({ from: 500, to: 2600, seconds: 0.6, loud: 0.07, wet: 0.5 });
/** The hurry: plucked and knocked, and always a little faster. */
const RUSH = [62, 69, 66, 71, 69, 74, 71, 66, 64, 71, 67, 74, 73, 69, 66, 64];
export function rush(dt, much, fast) {
  if (much < 0.02) return;
  beat -= dt;
  if (beat > 0) return;
  beat += 60 / (118 + fast * 150) / 2;
  step++;
  const note = RUSH[step % RUSH.length] + (fast > 0.75 && step % 4 === 3 ? 12 : 0);
  sound.note("pluck", note, { loud: 0.10 * much, pan: Math.sin(step) * 0.5, wet: 0.2 });
  if (step % 2 === 0) sound.note("wood", 50 + (step % 8 === 4 ? 7 : 0), { loud: 0.16 * much, wet: 0.15 });
  if (fast > 0.4 && step % 4 === 2) sound.note("grain", 86, { loud: 0.07 * much, pan: 0.4 });
  if (step % 8 === 0) sound.thump({ note: 38, loud: 0.20 * much, seconds: 0.22 });
}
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
void hertz;
