// The sounds of this night: steps in dry snow, the seal, wax, paper, a brass ring, a clock.
import { isCalm } from "../../shared/together/film.js";
import { hertz, SCALE, sound } from "../../shared/together/sound.js";

const rand = (a, b) => a + Math.random() * (b - a);
/** A tone that falls or climbs, for things that give way. */
function slide(type, from, to, seconds, loud, { late = 0, wet = 0.2, pan = 0 } = {}) {
  const inside = sound.inside;
  if (!inside || !sound.isAwake) return;
  const { audio, dry, hall, gain } = inside;
  const now = audio.currentTime + late;
  const tone = new OscillatorNode(audio, { type, frequency: from });
  tone.frequency.exponentialRampToValueAtTime(to, now + seconds);
  const level = gain(0);
  const side = new StereoPannerNode(audio, { pan });
  level.gain.setValueAtTime(0, now);
  level.gain.linearRampToValueAtTime(loud, now + 0.004);
  level.gain.exponentialRampToValueAtTime(0.0001, now + seconds);
  tone.connect(level).connect(side);
  side.connect(dry);
  side.connect(gain(wet, hall));
  tone.start(now);
  tone.stop(now + seconds + 0.02);
}

export const wind = sound.bed({ frequency: 420, loud: 0, q: 0.7, type: "bandpass", breath: 0.09, wet: 0.5 });
export const stove = sound.bed({ frequency: 190, loud: 0, q: 0.4, breath: 0.6 });

export const tone = {
  /** Snow under a boot: it squeaks, because it is cold. */
  step(pan, loud = 1) {
    for (let i = 0; i < 3; i++) sound.air({ from: rand(1500, 2300), to: rand(3200, 4600), seconds: rand(0.035, 0.06), loud: 0.10 * loud, pan, late: i * 0.028 + rand(0, 0.01), q: 2.2, attack: 0.004, wet: 0.12 });
    sound.air({ from: 260, to: 120, seconds: 0.09, loud: 0.16 * loud, pan, type: "lowpass", attack: 0.004, wet: 0.1 });
  },
  stick: (pan) => sound.air({ from: 3600, to: 1500, seconds: 0.03, loud: 0.05, pan, q: 3, attack: 0.002, wet: 0.2 }),
  /** Somebody draws a curtain aside and sees you. */
  watch(pan) {
    sound.air({ from: 1300, to: 2600, seconds: 0.35, loud: 0.06, pan, q: 1.4, attack: 0.12 });
    sound.note("voice", 49, { loud: 0.055, pan, long: 1.8, mouth: "oo", wet: 1 });
    sound.note("voice", 50, { loud: 0.055, pan, long: 1.8, mouth: "oo", wet: 1, late: 0.05 });
    // Whispering, too low to understand.
    for (let i = 0; i < 7; i++) sound.air({ from: rand(1800, 3800), to: rand(1600, 4200), seconds: rand(0.06, 0.14), loud: 0.022, pan, late: 0.5 + i * rand(0.12, 0.17), q: 3.5, attack: 0.02, wet: 0.8 });
  },
  door(pan) {
    sound.note("wood", 45, { loud: 0.28, pan, wet: 0.6 });
    sound.note("wood", 45, { loud: 0.24, pan, wet: 0.6, late: 0.19 });
  },
  paper(loud = 1, pan = 0) {
    sound.air({ from: 2400, to: 5200, seconds: 0.24, loud: 0.075 * loud, pan, q: 0.8, attack: 0.05 });
    sound.air({ from: 900, to: 500, seconds: 0.18, loud: 0.05 * loud, pan, q: 0.8, attack: 0.03 });
  },
  coin(i) {
    const note = 86 + [0, 4, 7, 2][i % 4];
    sound.note("glass", note, { loud: 0.07, pan: 0.5, wet: 0.35 });
    for (const [k, late] of [0.13, 0.22, 0.28, 0.32].entries()) sound.note("ice", note + 5, { loud: 0.05 / (k + 1), pan: 0.5, late });
  },
  pour(seconds) {
    sound.air({ from: 320, to: 760, seconds, loud: 0.10, type: "bandpass", q: 2.5, attack: 0.06 });
    for (let t = 0.05; t < seconds; t += 0.075) slide("sine", rand(260, 420), rand(520, 800), 0.05, 0.035, { late: t, wet: 0.3 });
  },
  reach: () => sound.air({ from: 260, to: 900, seconds: 0.09, loud: 0.12, q: 0.9, attack: 0.02 }),
  /** The seal comes down. Five things at once: weight, wood, paper, wax, brass. */
  stamp(force = 1) {
    const k = isCalm ? 0.6 : 1;
    sound.thump({ note: 31, loud: 0.95 * force, seconds: 0.62 });
    slide("sine", 210, 46, 0.16, 0.75 * force * k, { wet: 0.25 });
    sound.note("wood", 38, { loud: 0.55 * force * k, wet: 0.35 });
    sound.air({ from: 2600, to: 700, seconds: 0.075, loud: 0.34 * force * k, q: 0.7, attack: 0.002, wet: 0.3 });
    sound.air({ from: 420, to: 160, seconds: 0.26, loud: 0.42 * force * k, type: "lowpass", attack: 0.004, wet: 0.2 });
    for (const [i, late] of [0.05, 0.11, 0.2].entries()) sound.note("wood", 64 + i * 3, { loud: 0.035, pan: 0.45 - i * 0.4, late, wet: 0.2 });
  },
  /** Leather and wax give way under the weight. */
  squeeze() {
    slide("sawtooth", 74, 58, 0.3, 0.035, { wet: 0.1 });
    for (let i = 0; i < 6; i++) sound.air({ from: rand(500, 900), to: rand(300, 700), seconds: 0.03, loud: 0.05, late: i * 0.05 + rand(0, 0.02), q: 6, attack: 0.003 });
  },
  /** It comes off again: first it holds, then it lets go. */
  peel() {
    for (let i = 0; i < 9; i++) sound.air({ from: rand(1800, 5200), to: rand(2500, 6500), seconds: 0.012, loud: 0.05 + 0.012 * i, late: i * 0.013, q: 4, attack: 0.001, wet: 0.2 });
    slide("sine", 240, 760, 0.07, 0.24, { late: 0.115, wet: 0.35 });
  },
  sealed: (i, loud = 0.2) => sound.note("bell", SCALE[7 + (i % 11)], { loud, wet: 0.8, late: 0.03 }),
  check(i, pan) {
    sound.note("glass", SCALE[9 + (i % 10)], { loud: 0.12, pan, wet: 0.7 });
    sound.note("wood", 62, { loud: 0.09, pan, wet: 0.2 });
  },
  tick: (i) => sound.note("wood", i % 2 ? 78 : 81, { loud: 0.022, pan: -0.6, wet: 0.35 }),
  over: (i) => sound.note("grain", SCALE[8 + (i % 9)], { loud: 0.09, wet: 0.5 }),
  lift: () => (tone.paper(0.9), sound.note("glass", 74, { loud: 0.06, wet: 0.9 })),
  roof() {
    sound.air({ from: 90, to: 260, seconds: 2.4, loud: 0.42, type: "lowpass", attack: 0.8, wet: 0.7 });
    sound.air({ from: 2200, to: 5200, seconds: 2.6, loud: 0.07, attack: 0.9, q: 0.6, wet: 0.9 });
    sound.note("wood", 33, { loud: 0.3, wet: 0.8 });
  },
};
export { hertz, sound };
