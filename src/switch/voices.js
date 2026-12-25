// What one hears in the valley: people on a warm evening, a radio, a singer, the hum of the lamp, and then none of it.
import { sound, THEME, ANSWER, hertz } from "../../shared/together/sound.js";
import { isCalm } from "../../shared/together/film.js";

const pick = (all) => all[Math.floor(Math.random() * all.length)];
const between = (a, b) => a + Math.random() * (b - a);
// Hollows of the mouth: [hertz, loudness, sharpness]
const VOWELS = {
  a: [[740, 1, 6], [1180, 0.5, 8], [2750, 0.2, 10]],
  e: [[480, 1, 7], [1850, 0.38, 10], [2600, 0.2, 11]],
  i: [[310, 1, 7], [2150, 0.3, 11], [2950, 0.18, 12]],
  o: [[460, 1, 7], [860, 0.55, 8], [2600, 0.09, 11]],
  u: [[330, 1, 6], [780, 0.3, 8], [2500, 0.06, 11]],
};

let evening; // everything that hangs on the lamp goes through this and can be cut in the middle of a word
let hum;
let isEvening = false;
let next = { talk: 0, radio: 0, sing: 0, cricket: 0, owl: 6, laugh: 5 };
let clock = 0;
let bar = 0;
/** When she began to sing the theme, to know where she was when it broke off. */
let began = -99;
const BEAT = 0.78;
const sea = sound.bed({ frequency: 420, loud: 0, breath: 0.09, wet: 0.2 });
const wind = sound.bed({ frequency: 620, loud: 0, type: "bandpass", q: 0.7, breath: 0.05, wet: 0.3 });

function busOf() {
  const { inside } = sound;
  if (!inside) return undefined;
  if (evening) return evening;
  const { audio, dry, hall, gain } = inside;
  const level = gain(isEvening ? 1 : 0);
  level.connect(gain(0.95, dry));
  level.connect(gain(1.1, hall));
  evening = level;
  // The lamp hums like a transformer.
  hum = gain(0, dry);
  for (const [f, part] of [[50, 0.5], [100, 1], [200, 0.34], [300, 0.2], [400, 0.08], [700, 0.03]]) {
    const tone = new OscillatorNode(audio, { frequency: f });
    tone.connect(gain(part, hum));
    tone.start();
  }
  hum.gain.setTargetAtTime(isEvening ? 0.018 : 0, audio.currentTime, 0.4);
  return evening;
}

/** One syllable: a buzz through the hollows of a mouth. */
function syllable({ to, at, long, from, until = from, vowel = "a", loud, shake = 0, pan = 0, breathy = 0.03, attack = 0.03 }) {
  const { audio, noise, gain } = sound.inside;
  const side = new StereoPannerNode(audio, { pan });
  side.connect(to);
  const level = gain(0, side);
  level.gain.setValueAtTime(0, at);
  level.gain.linearRampToValueAtTime(loud, at + attack);
  level.gain.setTargetAtTime(loud * 0.8, at + attack, long * 0.4);
  level.gain.setTargetAtTime(0, at + long, Math.min(0.09, long * 0.3));
  const mouth = VOWELS[vowel].map(([frequency, part, Q]) => {
    const hollow = new BiquadFilterNode(audio, { type: "bandpass", frequency, Q });
    hollow.connect(gain(part, level));
    return hollow;
  });
  const end = at + long + 0.4;
  for (const detune of shake ? [-5, 4] : [0]) {
    const tone = new OscillatorNode(audio, { type: "sawtooth", frequency: from, detune });
    tone.frequency.setValueAtTime(from, at);
    tone.frequency.exponentialRampToValueAtTime(until, at + long);
    if (shake) {
      const slow = new OscillatorNode(audio, { frequency: between(4.9, 5.4) });
      const deep = gain(0, tone.detune);
      deep.gain.setValueAtTime(0, at);
      deep.gain.setTargetAtTime(shake, at + 0.22, 0.25);
      slow.connect(deep);
      slow.start(at);
      slow.stop(end);
    }
    for (const hollow of mouth) tone.connect(hollow);
    tone.start(at);
    tone.stop(end);
  }
  const air = new AudioBufferSourceNode(audio, { buffer: noise, loop: true });
  const soft = gain(breathy);
  air.connect(soft);
  for (const hollow of mouth) soft.connect(hollow);
  air.start(at, Math.random() * 2);
  air.stop(end);
}

function talk(to, at) {
  // Somebody far away says something one cannot understand.
  const deep = Math.random() < 0.5;
  const base = deep ? between(95, 140) : between(180, 250);
  const pan = between(-0.85, 0.85);
  const many = 3 + Math.floor(Math.random() * 6);
  let t = at;
  const loud = between(0.012, 0.035);
  for (let i = 0; i < many; i++) {
    const long = between(0.07, 0.19);
    const pitch = base * (1.12 - (i / many) * 0.26) * between(0.93, 1.08);
    syllable({ to, at: t, long, from: pitch, until: pitch * between(0.9, 1.05), vowel: pick(["a", "e", "i", "o", "u"]), loud, pan, breathy: 0.08 });
    t += long + between(0.02, 0.09);
  }
  return t - at;
}

export function laugh({ loud = 0.12, pan = 0, base = 300, late = 0, many = 6 } = {}, to = undefined) {
  if (!sound.isAwake) return;
  const { audio, dry, hall, gain } = sound.inside;
  let out = to;
  if (!out) {
    out = gain(1);
    out.connect(gain(0.8, dry));
    out.connect(gain(0.6, hall));
  }
  let t = audio.currentTime + late;
  for (let i = 0; i < many; i++) {
    const long = i === 0 ? 0.16 : between(0.075, 0.1);
    const pitch = base * (i === 0 ? 1.15 : 1.45 - i * 0.1) * between(0.97, 1.03);
    syllable({ to: out, at: t, long, from: pitch * 1.08, until: pitch * 0.86, vowel: i % 3 ? "a" : "e", loud: loud * (1 - i * 0.1), pan, breathy: 0.35, attack: 0.012 });
    t += long + between(0.075, 0.1) + i * 0.008;
  }
}

const WORDS_OF_SONG = ["o", "a", "u", "a", "o", "e", "a", "u"];
/** Amara sings the theme. from: the note she begins with, 0 to 7. */
export function sing({ to = busOf(), late = 0, from = 0, until = 8, beat = 0.78, loud = 0.15, pan = -0.35, up = 0, second = 0 } = {}) {
  if (!to || !sound.isAwake) return 0;
  const { audio } = sound.inside;
  const notes = [...THEME, ...ANSWER];
  let t = audio.currentTime + late;
  for (let i = from; i < until; i++) {
    const isLong = i % 4 === 3;
    const long = beat * (isLong ? 2.3 : 0.98);
    const note = notes[i] + up + second;
    const before = i > from ? notes[i - 1] + up + second : note - 1;
    syllable({ to, at: t, long: long * 0.94, from: hertz(note) * (0.985 + (before < note ? 0 : 0.03)), until: hertz(note), vowel: WORDS_OF_SONG[i], loud, shake: 24, pan, breathy: 0.05, attack: 0.09 });
    t += beat * (isLong ? 2.5 : 1);
  }
  return t - audio.currentTime;
}

/** A dance out of a small loudspeaker behind some window. */
function radio(to, at) {
  const { audio, noise, gain } = sound.inside;
  const small = new BiquadFilterNode(audio, { type: "bandpass", frequency: 1250, Q: 1.1 });
  const side = new StereoPannerNode(audio, { pan: 0.55 });
  small.connect(side);
  side.connect(gain(0.5, to));
  const beat = 0.36;
  const chords = [[50, 57, 62, 66], [55, 59, 62, 67], [57, 61, 64, 69], [50, 57, 62, 66]];
  const tune = [[74, 1.5], [73, 0.5], [71, 1], [69, 2], [66, 1], [67, 1.5], [69, 0.5], [71, 1], [69, 3]];
  const pluck = (note, t, long, loud, type) => {
    const tone = new OscillatorNode(audio, { type, frequency: hertz(note) });
    const level = gain(0, small);
    level.gain.setValueAtTime(0, t);
    level.gain.linearRampToValueAtTime(loud, t + 0.012);
    level.gain.setTargetAtTime(0, t + long * 0.6, long * 0.3);
    tone.connect(level);
    tone.start(t);
    tone.stop(t + long * 2 + 0.2);
  };
  const chord = chords[bar % 4];
  for (let i = 0; i < 3; i++) for (const note of i ? chord.slice(1) : chord.slice(0, 1)) pluck(note, at + i * beat, beat * 0.7, i ? 0.035 : 0.09, "triangle");
  if (bar % 4 === 0) {
    let t = at;
    for (const [note, long] of tune) {
      pluck(note, t, beat * long, 0.075, "square");
      t += beat * long;
    }
  }
  const hiss = new AudioBufferSourceNode(audio, { buffer: noise, loop: true });
  hiss.connect(gain(0.006, small));
  hiss.start(at, Math.random());
  hiss.stop(at + beat * 3);
  bar++;
  return beat * 3;
}

export const voices = {
  /** The number of the note she would have sung next, 0 to 7. */
  get broken() {
    let t = clock - began;
    for (let i = 0; i < 8; i++) if ((t -= BEAT * (i % 4 === 3 ? 2.5 : 1)) < 0) return i;
    return 0;
  },
  evening(isOn) {
    isEvening = isOn;
    if (!evening) return void busOf();
    const { audio } = sound.inside;
    evening.gain.cancelScheduledValues(audio.currentTime);
    evening.gain.setTargetAtTime(isOn ? 1 : 0, audio.currentTime, isOn ? 0.6 : 0.012);
    hum.gain.setTargetAtTime(isOn ? 0.018 : 0, audio.currentTime, isOn ? 0.6 : 0.05);
  },
  sea: (loud) => sea.set({ loud: loud * 0.055 }, 1.5),
  wind: (loud) => wind.set({ loud: loud * 0.05 }, 1.5),
  /** Called in every step. night: how much of the night is heard, 0 to 1. */
  step(dt, night) {
    if (!sound.isAwake) return;
    clock += dt;
    const { audio, hall } = sound.inside;
    const now = audio.currentTime + 0.05;
    if (isEvening && busOf()) {
      if (clock > next.talk) next.talk = clock + talk(evening, now) * 0.4 + between(0.1, 0.7);
      if (clock > next.radio) next.radio = clock + radio(evening, now + 0.02);
      if (clock > next.sing) {
        began = clock;
        next.sing = clock + sing({ loud: 0.105, beat: BEAT }) + 1.6;
      }
      if (clock > next.laugh) {
        laugh({ loud: 0.03, pan: between(-0.8, 0.8), base: pick([165, 260, 300]), many: 4 + Math.floor(Math.random() * 3) }, evening);
        next.laugh = clock + between(5, 11);
      }
    }
    if (night > 0.3 && clock > next.cricket) {
      const pan = pick([-0.7, -0.3, 0.4, 0.75]);
      for (let i = 0; i < 3; i++) {
        const tone = new OscillatorNode(audio, { frequency: 4350 + pan * 260 });
        const level = sound.inside.gain(0);
        const side = new StereoPannerNode(audio, { pan });
        const t = now + i * 0.052;
        level.gain.setValueAtTime(0, t);
        level.gain.linearRampToValueAtTime(0.0055 * night, t + 0.008);
        level.gain.linearRampToValueAtTime(0, t + 0.036);
        tone.connect(level).connect(side);
        side.connect(sound.inside.dry);
        side.connect(hall);
        tone.start(t);
        tone.stop(t + 0.05);
      }
      next.cricket = clock + between(0.35, 0.9);
    }
    if (night > 0.6 && clock > next.owl) {
      sound.note("whistle", 57, { loud: 0.018, long: 0.3, pan: 0.6, wet: 1.4 });
      sound.note("whistle", 56, { loud: 0.022, long: 0.8, pan: 0.6, late: 0.55, wet: 1.4 });
      next.owl = clock + between(14, 24);
    }
  },
  /** The switch: a spring, a tongue of metal, the box it sits in, and an iron echo from the mast. */
  clack(isReal = true) {
    sound.air({ from: 3600, to: 2100, seconds: 0.018, loud: 0.5, q: 2.5, attack: 0.001, wet: 0.25 });
    sound.air({ from: 900, to: 420, seconds: 0.05, loud: 0.65, q: 1.6, attack: 0.001, wet: 0.3 });
    sound.air({ from: 2600, to: 1700, seconds: 0.02, loud: 0.26, q: 3, attack: 0.001, late: 0.055, wet: 0.2 });
    sound.note("wood", 45, { loud: 0.5, wet: 0.35 });
    if (!isReal) return;
    sound.thump({ note: 33, loud: isCalm ? 0.4 : 0.75, seconds: 0.9 });
    sound.note("gong", 38, { loud: 0.07, late: 0.03, wet: 1 });
  },
  /** The dark runs outwards through the valley: small clicks, further and further away. */
  relays() {
    for (let i = 0; i < 34; i++) {
      const t = (i / 34) ** 0.8;
      sound.air({ from: 2400 - 1500 * t, to: 1200 - 700 * t, seconds: 0.012, loud: 0.13 * (1 - t) ** 1.4 + 0.008, q: 3, attack: 0.001, late: 0.05 + t * 1.05, pan: between(-1, 1) * t, wet: 0.2 + t });
    }
  },
  creak(k) {
    sound.air({ from: 210 + 160 * k, to: 260 + 220 * k, seconds: 0.045, loud: 0.05 + 0.04 * k, q: 9, attack: 0.004, wet: 0.1 });
  },
  match() {
    sound.air({ from: 5200, to: 1500, seconds: 0.35, loud: 0.11, q: 0.7, attack: 0.012, wet: 0.3 });
    sound.air({ from: 700, to: 300, seconds: 0.5, loud: 0.05, q: 0.8, attack: 0.05, late: 0.06 });
  },
  oar(pan = 0) {
    sound.air({ from: 380, to: 1300, seconds: 0.42, loud: 0.075, q: 0.8, attack: 0.09, pan, wet: 0.5 });
    sound.air({ from: 1500, to: 2600, seconds: 0.2, loud: 0.018, q: 1.4, attack: 0.05, late: 0.5, pan, wet: 0.6 });
    sound.note("wood", 40, { loud: 0.06, pan, wet: 0.5 });
  },
  /** Everybody: she begins, then more and more join in, in four parts. */
  choir({ beat = 0.86, loud = 1 } = {}) {
    if (!sound.isAwake) return 0;
    const { dry, hall, gain } = sound.inside;
    const out = gain(1);
    out.connect(gain(0.5, dry));
    out.connect(gain(0.8, hall));
    const all = sing({ to: out, beat, loud: 0.17 * loud, pan: -0.2 });
    // Second and third voices, each note chosen so that it stands in the chord under it
    const alto = [57, 66, 66, 62, 62, 64, 61, 57];
    const tenor = [54, 62, 59, 57, 59, 57, 57, 54];
    const bass = [50, 50, 43, 47, 43, 42, 45, 38];
    let t = 0;
    for (let i = 0; i < 8; i++) {
      const isLong = i % 4 === 3;
      const long = beat * (isLong ? 2.3 : 0.98);
      const grown = Math.min(1, 0.35 + i * 0.12) * loud;
      const mouth = i % 2 ? "ah" : "oo";
      if (i > 0) sound.note("voice", alto[i], { late: t, long, loud: 0.075 * grown, pan: 0.45, wet: 0.9, mouth });
      if (i > 1) sound.note("voice", tenor[i], { late: t, long, loud: 0.085 * grown, pan: -0.6, wet: 0.9, mouth });
      if (i > 2) {
        sound.note("horn", bass[i] + 12, { late: t, long, loud: 0.14 * grown, pan: 0.1, wet: 0.7 });
        sound.note("voice", [...THEME, ...ANSWER][i] + 12, { late: t, long, loud: 0.03 * grown, pan: 0.7, wet: 1.2, mouth });
      }
      sound.note("glass", [...THEME, ...ANSWER][i] + 12, { late: t, loud: 0.12 * grown, pan: 0.25, wet: 1 });
      t += beat * (isLong ? 2.5 : 1);
    }
    return all;
  },
};
