// How the fair sounds. The carousel has an organ of its own: its wind comes from the turning, so it gets slower and flat when the carousel does.
import { sound, hertz, SCALE, THEME, ANSWER } from "../../../shared/together/sound.js";
import { clamp, mix } from "../../../shared/together/film.js";

const { max, min, random, sin } = Math;
/** While a tour runs ahead nothing sounds. */
export const ear = { isShut: false };
const heard = () => !ear.isShut && sound.isAwake;

// ---------------------------------------------------------------- the organ
/** A waltz of sixteen bars: [beat, note, length]. */
const TUNE = [[74, 1], [78, 1], [81, 1], [81, 2], [78, 1], [79, 1], [76, 1], [73, 1], [76, 3], [73, 1], [76, 1], [79, 1], [79, 2], [76, 1], [78, 1], [74, 1], [69, 1], [74, 3],
  [81, 1], [83, 1], [81, 1], [78, 2], [74, 1], [79, 1], [83, 1], [79, 1], [76, 3], [79, 1], [78, 1], [76, 1], [78, 1], [74, 1], [78, 1], [76, 1], [73, 1], [69, 1], [74, 3]];
const CHORDS = { D: [50, 62, 66], A: [45, 61, 67], G: [43, 62, 67], H: [47, 62, 66] };
const HARMONY = "D D A A A A D D D H G A G D A D".split(" ");
const score = [];
{
  let beat = 0;
  for (const [note, long] of TUNE) score.push({ beat, note, long, part: "flute" }), (beat += long);
  HARMONY.forEach((name, bar) => {
    const [low, a, b] = CHORDS[name];
    score.push({ beat: bar * 3, note: low, long: 0.8, part: "bass" });
    for (const k of [1, 2]) score.push({ beat: bar * 3 + k, note: a, long: 0.4, part: "reed" }, { beat: bar * 3 + k, note: b, long: 0.4, part: "reed" });
  });
  score.sort((a, b) => a.beat - b.beat);
}
const BARS = 48;
let wind, box, waves;
function build() {
  if (box || !sound.inside) return;
  const { audio, dry, hall, gain } = sound.inside;
  box = gain(0, dry);
  box.connect(gain(0.32, hall));
  wind = new ConstantSourceNode(audio, { offset: 0 });
  wind.start();
  const pipe = (parts) => audio.createPeriodicWave(new Float32Array(parts.length + 1), Float32Array.from([0, ...parts]));
  waves = { flute: pipe([1, 0.42, 0.36, 0.14, 0.16, 0.05, 0.08]), reed: pipe([0.7, 0.1, 0.45, 0.06, 0.28, 0.04, 0.12]), bass: pipe([1, 0.5, 0.2, 0.12]) };
}
/** One pipe, two of them a little apart, and the breath with which it begins. */
function pipe(part, note, long, loud, late = 0) {
  const { audio, noise, gain } = sound.inside;
  const now = audio.currentTime + late;
  const level = gain(0, box);
  const attack = part === "bass" ? 0.05 : 0.028;
  level.gain.setValueAtTime(0, now);
  level.gain.linearRampToValueAtTime(loud, now + attack);
  level.gain.setValueAtTime(loud, now + max(attack, long - 0.05));
  level.gain.linearRampToValueAtTime(0, now + max(attack, long - 0.05) + 0.09);
  for (const [times, apart, share] of part === "flute" ? [[1, -4, 0.6], [1, 5, 0.6], [2, 2, 0.22]] : [[1, 0, 1]]) {
    const tone = new OscillatorNode(audio, { type: "custom", periodicWave: waves[part], frequency: hertz(note) * times, detune: apart });
    wind.connect(tone.detune);
    tone.connect(gain(share, level));
    tone.start(now);
    tone.stop(now + long + 0.15);
    tone.onended = () => tone.disconnect();
  }
  const breath = new AudioBufferSourceNode(audio, { buffer: noise });
  const puff = gain(0, box);
  puff.gain.setValueAtTime(loud * 0.5, now);
  puff.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
  breath.connect(new BiquadFilterNode(audio, { type: "bandpass", frequency: hertz(note) * 3, Q: 2 })).connect(puff);
  breath.start(now, random() * 2, 0.08);
}
export const organ = {
  beat: 0, next: 0, loud: 0, isPlaying: false, own: undefined,
  /** speed: how fast the carousel turns, 1 is a good evening. Everything the organ does comes from it. */
  step(dt, speed, time) {
    if (!heard()) return;
    build();
    const { audio } = sound.inside;
    const air = organ.own ?? clamp(speed, 0, 1.15);
    // Less wind: deeper, and it wavers.
    const flat = -900 * (1 - min(1, air)) ** 1.25 + sin(time * 5.4) * (6 + 60 * (1 - min(1, air)) ** 2) * (air < 0.98 ? 1 : 0.4);
    wind.offset.setTargetAtTime(flat, audio.currentTime, 0.05);
    box.gain.setTargetAtTime(organ.loud * clamp(air * 3 - 0.12), audio.currentTime, 0.12);
    if (!organ.isPlaying || air < 0.06) return;
    const pace = mix(0.5, 3.15, min(1, air) ** 0.9); // beats a second
    organ.beat += dt * pace;
    for (;;) {
      const one = score[organ.next % score.length];
      const when = Math.floor(organ.next / score.length) * BARS + one.beat;
      if (organ.beat < when) break;
      if (organ.beat - when < 1.5) pipe(one.part, one.note, (one.long / pace) * 0.92, { flute: 0.055, reed: 0.028, bass: 0.075 }[one.part]);
      organ.next++;
    }
  },
  play() {
    Object.assign(organ, { beat: 0, next: 0, isPlaying: true });
  },
  /** The theme of the series, once, while the wind comes back. Gives its length in seconds. */
  theme(beat = 0.62) {
    const notes = [...THEME, ...ANSWER];
    if (heard()) {
      build();
      notes.forEach((note, i) => {
        const late = i * beat + (i >= 4 ? beat * 0.5 : 0);
        const long = i % 4 === 3 ? beat * 1.45 : beat * 0.96;
        pipe("flute", note + 12, long, 0.085, late);
        pipe("reed", note, long, 0.035, late);
        if (i % 2 === 0) pipe("bass", [50, 47, 43, 45][i / 2], beat * 1.8, 0.075, late);
      });
    }
    return beat * 9.6;
  },
};

// ---------------------------------------------------------------- the place
export const wind_ = sound.bed({ frequency: 420, type: "bandpass", q: 0.7, breath: 0.13, wet: 0.4 });
export const murmur = sound.bed({ frequency: 620, type: "bandpass", q: 1.4, breath: 0.37, wet: 0.5 });
export const whirl = sound.bed({ frequency: 300, type: "bandpass", q: 0.8, breath: 0.21, wet: 0.2 });

/** Something struck: [hertz, loudness, seconds] each, and a click. */
function struck(partials, { loud = 0.4, click = 0.2, cut = 1800, wet = 0.4, late = 0, pan = 0 } = {}) {
  if (!heard()) return;
  const { audio, dry, hall, noise, gain } = sound.inside;
  const now = audio.currentTime + late;
  const side = new StereoPannerNode(audio, { pan });
  side.connect(dry);
  side.connect(gain(wet, hall));
  for (const [frequency, part, seconds] of partials) {
    const level = gain(0, side);
    level.gain.setValueAtTime(part * loud, now);
    level.gain.exponentialRampToValueAtTime(0.0001, now + seconds);
    const tone = new OscillatorNode(audio, { frequency: frequency * 1.12 });
    tone.frequency.exponentialRampToValueAtTime(frequency, now + 0.02);
    tone.connect(level);
    tone.start(now);
    tone.stop(now + seconds);
  }
  const level = gain(0, side);
  level.gain.setValueAtTime(click * loud, now);
  level.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
  const source = new AudioBufferSourceNode(audio, { buffer: noise });
  source.connect(new BiquadFilterNode(audio, { type: "lowpass", frequency: cut })).connect(level);
  source.start(now, random() * 2, 0.08);
}
const note = (...all) => heard() && sound.note(...all);
const air = (...all) => heard() && sound.air(...all);
let step_ = 0;
export const voice = {
  lampOut: (k = 0) => (note("ice", 86 - k, { loud: 0.07, wet: 0.7 }), struck([[190, 0.3, 0.08]], { loud: 0.14, click: 0.5, cut: 4000 })),
  lampOn: () => note("glass", SCALE[14 + (step_ = (step_ + 1) % 6)], { loud: 0.045, wet: 0.7, pan: random() - 0.5 }),
  loan: () => air({ from: 700, to: 2100, seconds: 0.5, loud: 0.028, pan: -0.5 }),
  back: () => air({ from: 1700, to: 420, seconds: 0.55, loud: 0.026, pan: -0.4 }),
  gone: () => note("glass", 57, { loud: 0.06, wet: 0.8, pan: -0.5 }),
  shutter() {
    for (let i = 0; i < 7; i++) struck([[240 - i * 8, 0.3, 0.05]], { loud: 0.3, click: 0.9, cut: 2600, late: i * 0.07, pan: -0.45 });
    struck([[92, 1, 0.35], [147, 0.5, 0.2]], { loud: 0.38, click: 0.8, cut: 1500, late: 0.52, pan: -0.45 });
  },
  board: () => struck([[128, 1, 0.22], [211, 0.5, 0.12], [346, 0.25, 0.07]], { loud: 0.3, click: 0.8, cut: 2200, pan: 0.3, wet: 0.5 }),
  /** Chains that rub: a scrape that sticks and slips. */
  creak(loud = 0.1, high = 1) {
    if (!heard()) return;
    const { audio, dry, hall, gain } = sound.inside;
    const now = audio.currentTime;
    const long = 0.7 + random() * 0.6;
    const tone = new OscillatorNode(audio, { type: "sawtooth", frequency: 34 });
    for (let t = 0; t < long; t += 0.05) tone.frequency.linearRampToValueAtTime((30 + 26 * sin((t / long) * 3) + random() * 10) * high, now + t);
    const level = gain(0, dry);
    level.connect(gain(0.6, hall));
    level.gain.linearRampToValueAtTime(loud, now + 0.12);
    level.gain.setTargetAtTime(0, now + long * 0.6, long * 0.12);
    for (const [frequency, Q, part] of [[1150 * high, 14, 1], [1930 * high, 18, 0.6], [2870 * high, 20, 0.35]]) tone.connect(new BiquadFilterNode(audio, { type: "bandpass", frequency, Q })).connect(gain(part, level));
    tone.start(now);
    tone.stop(now + long + 0.2);
  },
  chairs: (hard) => struck([[310, 0.6, 0.1], [523, 0.4, 0.07], [1410, 0.2, 0.12]], { loud: 0.12 + 0.12 * hard, click: 0.5, cut: 3000, pan: random() * 1.2 - 0.6 }),
  hands: () => air({ from: 1500, to: 700, seconds: 0.45, loud: 0.05, attack: 0.08 }),
  /** A knuckle on a full stone: short and dull, nothing answers. */
  full: () => struck([[172, 1, 0.11], [298, 0.55, 0.07], [517, 0.25, 0.04]], { loud: 0.55, click: 1, cut: 1300, wet: 0.12 }),
  /** The same knuckle on an empty one: it rings, and the hollow answers. */
  hollow() {
    struck([[83, 1, 1.3], [131, 0.7, 0.9], [218, 0.34, 0.5], [347, 0.15, 0.3]], { loud: 0.4, click: 0.9, cut: 1500, wet: 0.9 });
    struck([[83, 0.5, 1.1], [131, 0.3, 0.6]], { loud: 0.24, click: 0.1, wet: 1, late: 0.17 });
  },
  coin: (high = 1) => struck([[2310 * high, 0.5, 0.5], [3820 * high, 0.35, 0.34], [5430 * high, 0.2, 0.2]], { loud: 0.09, click: 0.5, cut: 7000, wet: 0.5, pan: random() * 1.4 - 0.7 }),
  snow: () => air({ from: 900, to: 300, seconds: 0.1, loud: 0.05 }),
  crack(loud = 1) {
    for (let i = 0; i < 6; i++) struck([[150 + random() * 500, 0.4, 0.05]], { loud: 0.27 * loud, click: 1.6, cut: 5200, late: i * 0.04 + random() * 0.05, wet: 0.5 });
    if (heard()) sound.thump({ note: 31, loud: 0.4 * loud, seconds: 0.7 });
  },
  rumble() {
    air({ from: 260, to: 70, seconds: 2.6, loud: 0.4, attack: 0.08, type: "lowpass", wet: 0.6 });
    if (heard()) sound.thump({ note: 26, loud: 0.8, seconds: 1.8 });
  },
  lump: (hard) => struck([[58 + random() * 30, 1, 0.4], [121, 0.4, 0.2]], { loud: 0.75 * hard, click: 0.7, cut: 900, wet: 0.5, pan: random() - 0.5 }),
  /** A hand on the small stone. Every hand has its note, and all of them fit. */
  touch: (i) => (struck([[230 + (i % 5) * 34, 0.7, 0.08]], { loud: 0.24, click: 0.6, cut: 1500, wet: 0.3 }), note("wood", SCALE[5 + ((i * 3) % 8)], { loud: 0.1, wet: 0.7, pan: ((i % 5) - 2) * 0.25 })),
  refuse: () => (struck([[108, 0.9, 0.3], [160, 0.5, 0.2]], { loud: 0.4, click: 0.5, cut: 900, wet: 0.5 }), note("wood", 45, { loud: 0.2 })),
  bell: () => note("bell", 62, { loud: 0.12, wet: 1 }),
};
