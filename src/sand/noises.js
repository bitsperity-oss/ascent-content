// What is heard besides notes: the sea, the grain under the stick, birds, and an engine that is not from here.
import { clamp, isCalm } from "../../shared/together/film.js";
import { hertz, sound } from "../../shared/together/sound.js";

const surf = sound.bed({ frequency: 420, loud: 0, q: 0.3, breath: 0.17, wet: 0.2 });
const hiss = sound.bed({ frequency: 3200, loud: 0, q: 0.4, type: "highpass", breath: 0.13, wet: 0.1 });
const grit = sound.bed({ frequency: 2400, loud: 0, q: 0.8, type: "bandpass", wet: 0.12 });
const wind = sound.bed({ frequency: 300, loud: 0, q: 1.6, type: "bandpass", breath: 0.07, wet: 0.3 });
/** A voice that bends: from one pitch over others to the last. points: [seconds, hertz]. */
function glide(points, { loud = 0.1, type = "sine", pan = 0, shake = 0, late = 0, wet = 0.4 } = {}) {
  const inside = sound.inside;
  if (!inside || inside.audio.state !== "running") return;
  const { audio, dry, hall, gain } = inside;
  const now = audio.currentTime + late;
  const long = points.at(-1)[0];
  const tone = new OscillatorNode(audio, { type, frequency: points[0][1] });
  const level = gain(0);
  const side = new StereoPannerNode(audio, { pan: clamp(pan, -1, 1) });
  tone.connect(level).connect(side);
  side.connect(dry);
  side.connect(gain(wet, hall));
  tone.frequency.setValueAtTime(points[0][1], now);
  for (const [t, f] of points.slice(1)) tone.frequency.exponentialRampToValueAtTime(f, now + t);
  level.gain.setValueAtTime(0.0001, now);
  level.gain.exponentialRampToValueAtTime(loud, now + Math.min(0.05, long * 0.2));
  level.gain.setValueAtTime(loud, now + long * 0.6);
  level.gain.exponentialRampToValueAtTime(0.0001, now + long + 0.05);
  if (shake) {
    const slow = new OscillatorNode(audio, { frequency: 6 });
    slow.connect(gain(shake, tone.detune));
    slow.start(now);
    slow.stop(now + long + 0.1);
  }
  tone.start(now);
  tone.stop(now + long + 0.1);
}

let engine;
function drive(ufo) {
  const inside = sound.inside;
  if (!inside || inside.audio.state !== "running") return;
  const { audio, dry, hall, gain } = inside;
  if (!engine) {
    const level = gain(0);
    const side = new StereoPannerNode(audio, { pan: 0 });
    level.connect(side);
    side.connect(dry);
    side.connect(gain(0.5, hall));
    const tones = [["sine", 1, 0.6], ["sine", 1.5, 0.25], ["triangle", 0.5, 0.35]].map(([type, times, part]) => {
      const tone = new OscillatorNode(audio, { type, frequency: 100 });
      tone.connect(gain(part, level));
      tone.start();
      return { tone, times };
    });
    const slow = new OscillatorNode(audio, { frequency: 6.5 });
    for (const { tone } of tones) slow.connect(gain(26, tone.detune));
    slow.start();
    engine = { level, side, tones };
  }
  // It sings higher when it is in a hurry.
  const fast = Math.min(14, ufo.speed.length());
  const pitch = hertz(50) * 2 ** ((fast * 1.15 + ufo.speed.y * 0.5) / 12);
  for (const { tone, times } of engine.tones) tone.frequency.setTargetAtTime(pitch * times, audio.currentTime, 0.06);
  engine.level.gain.setTargetAtTime((ufo.hum ?? 0) * (0.05 + Math.min(0.07, fast * 0.012)), audio.currentTime, 0.12);
  engine.side.pan.setTargetAtTime(clamp(ufo.at.x * 0.1, -0.9, 0.9), audio.currentTime, 0.1);
}

export const noises = {
  glide,
  quiet: 1,
  step(dt, { speed, x, level, rush, ufo, night }) {
    const q = noises.quiet;
    const up = clamp(level * 1.6, 0, 1);
    surf.set({ loud: (0.10 + up * 0.13 + Math.min(0.25, rush * 0.4)) * q, frequency: 380 + up * 500 + rush * 900 }, 0.2);
    hiss.set({ loud: (0.011 + Math.min(0.05, rush * 0.09)) * q * (1 - night * 0.4), frequency: 3000 }, 0.25);
    grit.set({ loud: Math.min(0.17, speed * 0.022), frequency: 1700 + Math.min(2600, speed * 330), pan: clamp(x * 0.14, -0.8, 0.8) }, 0.03);
    wind.set({ loud: 0.02 * q }, 0.5);
    if (ufo.hum || engine) drive(ufo);
  },
  dip: () => sound.air({ from: 1500, to: 420, seconds: 0.11, loud: 0.14, q: 0.8 }),
  wave: (loud = 0.3, pan = 0) => sound.air({ from: 300, to: 1300, seconds: 1.6, attack: 0.6, loud, pan, q: 0.5 }),
  crash() {
    sound.air({ from: 1600, to: 240, seconds: 3.6, attack: 0.25, loud: isCalm ? 0.3 : 0.6, q: 0.3, type: "lowpass" });
    sound.air({ from: 5000, to: 1800, seconds: 2.6, attack: 0.4, loud: 0.12, q: 0.4, type: "highpass" });
  },
  gull(pan = 0) {
    for (let i = 0; i < 3; i++) glide([[0, 1150], [0.07, 1750], [0.26, 1050]], { type: "triangle", loud: 0.03, pan, late: i * 0.29 + Math.random() * 0.04, shake: 30 });
  },
  scuttle: (pan = 0) => { for (let i = 0; i < 9; i++) sound.note("wood", 88 + (i % 3) * 2, { loud: 0.045, late: i * 0.045, pan, wet: 0.15 }); },
  whoops: () => glide([[0, 1100], [0.75, 210]], { loud: 0.12, shake: 20 }),
  oh: () => glide([[0, 300], [0.12, 520], [0.4, 330]], { loud: 0.09, type: "triangle" }),
  hm: () => glide([[0, 240], [0.18, 230], [0.32, 420]], { loud: 0.09, type: "triangle" }),
  yes: () => { glide([[0, 420], [0.1, 640]], { loud: 0.09, type: "triangle" }); glide([[0, 640], [0.14, 960]], { loud: 0.09, type: "triangle", late: 0.14 }); },
  /** A cat: soft thunder, twenty-five times a second. */
  purr(loud = 0.15, seconds = 4) {
    const inside = sound.inside;
    if (!inside || inside.audio.state !== "running") return;
    const { audio, dry, noise, gain } = inside;
    const now = audio.currentTime;
    const level = gain(0, dry);
    level.gain.setValueAtTime(0.0001, now);
    level.gain.linearRampToValueAtTime(loud * 3, now + 0.5);
    level.gain.setValueAtTime(loud * 3, now + seconds - 0.8);
    level.gain.linearRampToValueAtTime(0.0001, now + seconds);
    const beat = gain(0.4, level);
    const source = new AudioBufferSourceNode(audio, { buffer: noise, loop: true });
    source.connect(new BiquadFilterNode(audio, { type: "lowpass", frequency: 210, Q: 1.2 })).connect(beat);
    const fast = new OscillatorNode(audio, { type: "sawtooth", frequency: 25 });
    fast.connect(gain(0.4, beat.gain));
    const slow = new OscillatorNode(audio, { frequency: 0.42 });
    slow.connect(gain(4, fast.frequency));
    for (const one of [source, fast, slow]) (one.start(now), one.stop(now + seconds + 0.1));
  },
  slurp: (pan = 0) => sound.air({ from: 900, to: 2600, seconds: 0.32, loud: 0.09, q: 5, pan, attack: 0.1 }),
};
