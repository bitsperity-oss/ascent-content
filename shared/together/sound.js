// One hall, one key, one theme. The voices and the shore are recorded. The score is played live.
//
// THE THEME belongs to the whole series. Four notes ask, four answer: D A B F# / G A E D.
// Every work plays it once at its great moment, in its own voice:
//   switch: glass, alone        number: grain (tiny clicks that turn into notes)   say: paper (soft pluck)
//   silence: voice (a choir)    moonstone: bowl      sand: whistle          trade: wood       hold: ice
//   seabed: gong                drop: deep           flash: string          hers: bell        pencil: pluck
//   gravity: organ              dont-read: piano     morning: all of them, one after the other and then together
import { isCalm } from "./film.js";

export const THEME = [62, 69, 71, 66];
export const ANSWER = [67, 69, 64, 62];
/** Notes that always fit: D major without the two that can hurt. */
export const SCALE = [38, 45, 50, 52, 54, 57, 59, 62, 64, 66, 69, 71, 74, 76, 78, 81, 83, 86, 88, 90, 93];
/** Chords for the pad, from alone to home. */
export const CHORDS = {
  alone: [38, 45],
  night: [38, 45, 52, 57],
  open: [38, 45, 50, 57, 64],
  warm: [43, 50, 54, 59, 66],
  tense: [37, 45, 52, 55, 64],
  dark: [35, 42, 47, 50, 57],
  lift: [40, 47, 55, 59, 66],
  hope: [33, 45, 52, 59, 61, 64],
  home: [38, 45, 50, 54, 57, 62, 69],
};
export const hertz = (note) => 440 * 2 ** ((note - 69) / 12);

// The mono masters are measured at −18 LUFS. This identical, fixed route
// feeds both speakers during the film AND when revisiting a sentence.
import { NARRATION, MUSIC } from "./balance.js";

let audio, all, out, mix, music, dry, hall, noise, isMuted = false;
let replay;
const recordings = new Map();
let held = false;
let pad = [];
let mood = { chord: "alone", loud: 0, open: 500 };
const plucked = new Map();
let water;

const gain = (value, to) => {
  const node = new GainNode(audio, { gain: value });
  if (to) node.connect(to);
  return node;
};

// A memoryless safety curve, linear across the entire range of the spoken
// word. A drum hit cannot change the gain of the following vowel.
function bus(context) {
  const curve = Float32Array.from({ length: 4097 }, (_, i) => {
    const x = (i / 2048 - 1) * 2;
    const loud = Math.abs(x);
    return loud <= 0.596 ? x : Math.sign(x) * (0.596 + 0.081 * Math.tanh((loud - 0.596) / 0.081));
  });
  const bend = new WaveShaperNode(context, { curve, oversample: "2x" });
  const master = new GainNode(context, { gain: isMuted ? 0 : 1, channelCount: 2, channelCountMode: "explicit" });
  const voice = new GainNode(context, { gain: NARRATION });
  voice.connect(master);
  master.connect(new GainNode(context, { gain: 0.5 })).connect(bend).connect(context.destination);
  return { master, voice, output: bend };
}

function start() {
  audio = new AudioContext({ latencyHint: "interactive" });
  ({ master: all, voice: out, output: mix } = bus(audio));
  // Only live instruments enter the orchestral compressor. The recorded
  // music, atmosphere and speech keep their measured balance throughout.
  music = gain(MUSIC, all);
  const even = new DynamicsCompressorNode(audio, { threshold: -34, knee: 20, ratio: 3, attack: 0.02, release: 0.5 });
  even.connect(music);
  dry = gain(1, even);
  const long = Math.floor(audio.sampleRate * 4.6);
  const echo = audio.createBuffer(2, long, audio.sampleRate);
  noise = audio.createBuffer(1, audio.sampleRate * 3, audio.sampleRate);
  const loose = noise.getChannelData(0);
  for (let i = 0; i < loose.length; i++) loose[i] = Math.random() * 2 - 1;
  // A large room of stone and water: dark, with a short breath before it answers.
  for (const k of [0, 1]) {
    const data = echo.getChannelData(k);
    let soft = 0;
    for (let i = 0; i < long; i++) {
      const t = i / audio.sampleRate;
      if (t < 0.018) continue;
      soft += (Math.random() * 2 - 1 - soft) * (0.12 + 0.55 * Math.exp(-t * 1.5));
      data[i] = soft * Math.exp(-t * 1.35) * (1 - i / long);
    }
  }
  const room = new ConvolverNode(audio, { buffer: echo });
  hall = gain(1, room);
  room.connect(gain(0.9, even));
  for (let i = 0; i < 7; i++) {
    const loud = gain(0, dry);
    loud.connect(gain(0.6, hall));
    const filter = new BiquadFilterNode(audio, { type: "lowpass", frequency: 500, Q: 0.3 });
    filter.connect(loud);
    const tones = [-6, 5].map((detune, k) => {
      const tone = new OscillatorNode(audio, { type: k ? "triangle" : "sawtooth", frequency: 110, detune });
      tone.connect(gain(k ? 0.9 : 0.42, filter));
      tone.start();
      return tone;
    });
    pad.push({ loud, filter, tones });
  }
  // The air of the place. It is always there, so that a rest in the music sounds like a rest and not like a fault.
  const place = new AudioBufferSourceNode(audio, { buffer: noise, loop: true });
  place.connect(new BiquadFilterNode(audio, { type: "lowpass", frequency: 650, Q: 0.2 })).connect(gain(0.072, all));
  place.start();
  setPad(0.05);
}

function setPad(seconds) {
  if (!audio) return;
  const notes = Array.isArray(mood.chord) ? mood.chord : CHORDS[mood.chord];
  pad.forEach((one, i) => {
    const note = notes[i];
    one.loud.gain.setTargetAtTime(note === undefined ? 0 : (mood.loud * 0.055) / (1 + i * 0.28), audio.currentTime, seconds);
    one.filter.frequency.setTargetAtTime(mood.open, audio.currentTime, seconds);
    if (note !== undefined) for (const tone of one.tones) tone.frequency.setTargetAtTime(hertz(note), audio.currentTime, 0.35);
  });
}

/** A string that is plucked: noise that runs in a circle and gets softer (Karplus and Strong). */
function stringOf(note, soft) {
  const key = `${note}:${soft}`;
  if (plucked.has(key)) return plucked.get(key);
  const rate = audio.sampleRate;
  const size = Math.round(rate / hertz(note));
  const buffer = audio.createBuffer(1, rate * 3, rate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < size; i++) data[i] = last += (Math.random() * 2 - 1 - last) * (1 - soft);
  for (let i = size; i < data.length; i++) data[i] = (data[i - size] * 0.5 + data[i - size + 1 >= 0 ? i - size + 1 : 0] * 0.5) * 0.9965;
  plucked.set(key, buffer);
  return buffer;
}

// Partials: [times the note, loudness, seconds it rings]
const BODIES = {
  glass: { partials: [[1, 0.6, 3.6], [2.76, 0.22, 2.0], [5.4, 0.1, 1.1], [8.9, 0.04, 0.6]], attack: 0.004 },
  bell: { partials: [[0.5, 0.26, 5.5], [1, 0.5, 4.4], [1.19, 0.2, 3.2], [1.5, 0.14, 2.4], [2, 0.26, 2.4], [2.74, 0.1, 1.4], [4.07, 0.06, 0.7]], attack: 0.003 },
  bowl: { partials: [[1, 0.6, 7], [1.004, 0.5, 7], [2.71, 0.24, 4.5], [5.15, 0.09, 2.2]], attack: 0.06 },
  gong: { partials: [[0.5, 0.5, 6], [1, 0.42, 5], [1.48, 0.22, 3.6], [2.09, 0.16, 2.8], [2.62, 0.12, 2], [3.4, 0.07, 1.4]], attack: 0.03 },
  wood: { partials: [[1, 0.7, 0.55], [3.93, 0.24, 0.14], [9.2, 0.08, 0.05]], attack: 0.002 },
  ice: { partials: [[1, 0.42, 1.5], [2.31, 0.3, 0.9], [4.17, 0.18, 0.5], [7.03, 0.12, 0.3]], attack: 0.002 },
  grain: { partials: [[1, 0.5, 0.32], [2.01, 0.2, 0.16], [6.3, 0.18, 0.02]], attack: 0.001 },
  piano: { partials: [[1, 0.6, 3.2], [2.001, 0.28, 2.2], [3.004, 0.13, 1.5], [4.01, 0.08, 1], [5.02, 0.04, 0.7]], attack: 0.004 },
  deep: { partials: [[0.25, 0.7, 5], [0.5, 0.6, 4], [1, 0.2, 2.6], [1.5, 0.05, 1.4]], attack: 0.02 },
};
const HELD = {
  organ: { waves: [["sine", 0.5, 0.5], ["sine", 1, 0.6], ["sine", 2, 0.3], ["sine", 3, 0.12], ["triangle", 4, 0.05]], cut: 2600, attack: 0.09 },
  string: { waves: [["sawtooth", 1, 0.22], ["sawtooth", 1.003, 0.2], ["sawtooth", 0.5, 0.1]], cut: 1700, attack: 0.16, shake: 5.2 },
  whistle: { waves: [["sine", 2, 0.5], ["triangle", 2, 0.06]], cut: 5000, attack: 0.07, shake: 5.6, air: 0.05 },
  horn: { waves: [["sawtooth", 0.5, 0.28], ["sawtooth", 0.502, 0.24], ["sine", 0.25, 0.3]], cut: 620, attack: 0.12 },
};
// The mouth of a singer: three hollows for "ah" and for "oo".
const MOUTHS = { ah: [[760, 1, 7], [1180, 0.5, 9], [2800, 0.22, 11]], oo: [[340, 1, 6], [820, 0.28, 9], [2500, 0.06, 11]] };

function output(at, loud, pan, wet) {
  const level = gain(loud);
  const side = new StereoPannerNode(audio, { pan: Math.max(-1, Math.min(1, pan)) });
  level.connect(side);
  side.connect(dry);
  side.connect(gain(wet, hall));
  return level;
}

export const sound = {
  /** Runs when the film begins and at every touch: Ascent lets a work sound at once, other places only after a touch. */
  wake() {
    if (!audio) start();
    if (!held && audio.state !== "running" && !document.hidden) void audio.resume();
  },
  hold(value) {
    held = value;
    if (!audio) return;
    if (held || document.hidden) void audio.suspend();
    else void audio.resume();
  },
  /** The river joins the two ends of the story. */
  async shore(returning = false) {
    const began = audio.currentTime;
    water ??= fetch("shore.mp3").then((response) => response.arrayBuffer())
      .then((bytes) => audio.decodeAudioData(bytes)).catch(() => undefined);
    const buffer = await water;
    const duration = returning ? 8 : 3.8;
    const elapsed = audio.currentTime - began;
    if (!buffer || elapsed >= duration - 1 || !sound.isAwake) return;
    const wave = new AudioBufferSourceNode(audio, { buffer });
    const level = gain(0, music);
    wave.connect(level);
    const now = audio.currentTime;
    const end = began + duration;
    level.gain.linearRampToValueAtTime(0.27, now + 0.45);
    level.gain.setTargetAtTime(0, Math.max(now + 0.45, end - 1.5), 0.28);
    wave.start(now, (returning ? 5 : 0) + elapsed, end - now);
  },
  load(name) {
    if (!recordings.has(name)) {
      recordings.set(name, fetch("sound/" + name + ".mp3").then((response) => {
        if (!response.ok) throw new Error("Missing cue " + name);
        return response.arrayBuffer();
      }).then((bytes) => audio.decodeAudioData(bytes)));
    }
    return recordings.get(name);
  },
  /** One local recording at its edit point. A late decoder joins in time. */
  async cue(name, { level = 1, late = 0, offset = 0, duration = Infinity, fade = 0.04, pan = 0 } = {}) {
    const start = audio.currentTime + late;
    const buffer = await sound.load(name);
    if (!sound.isAwake) return;
    const when = Math.max(start, audio.currentTime);
    const length = Math.min(buffer.duration - offset, duration) - (when - start);
    if (length <= 0) return;
    const source = new AudioBufferSourceNode(audio, { buffer });
    const fader = gain(0, all);
    if (pan) source.connect(new StereoPannerNode(audio, { pan })).connect(fader);
    else source.connect(fader);
    const edge = Math.min(length / 2, fade);
    fader.gain.setValueAtTime(0, when);
    fader.gain.linearRampToValueAtTime(level, when + Math.min(edge, 0.18));
    fader.gain.setValueAtTime(level, when + length - edge);
    fader.gain.linearRampToValueAtTime(0, when + length);
    source.start(when, offset + when - start, length);
  },
  get isAwake() {
    return Boolean(audio) && audio.state === "running";
  },
  /** For a work that builds a voice of its own: { audio, dry, hall, noise }, or nothing before the first touch. */
  get inside() {
    return audio ? { audio, out, mix, dry, hall, noise, gain } : undefined;
  },
  get muted() {
    return isMuted;
  },
  /** While the film clock is suspended the reader needs its own clock. */
  review() {
    if (!replay) {
      const context = new AudioContext({ latencyHint: "interactive" });
      replay = { context, ...bus(context) };
    }
    void replay.context.resume();
    return replay;
  },
  finishReview() {
    if (replay) void replay.context.close();
    replay = undefined;
  },
  toggle() {
    isMuted = !isMuted;
    all?.gain.setTargetAtTime(isMuted ? 0 : 1, audio.currentTime, 0.08);
    if (replay) replay.master.gain.setTargetAtTime(isMuted ? 0 : 1, replay.context.currentTime, 0.02);
    return !isMuted;
  },
  /** The bed under everything. chord: a name of CHORDS or notes. loud 0 to 1, open: how bright in hertz, seconds: how slowly. */
  mood(chord, { loud = 0.5, open = 700, seconds = 1.6 } = {}) {
    mood = { chord, loud, open };
    setPad(seconds);
  },
  /** Change the colour, never the gain, ahead of a reveal or a cut. */
  hush(seconds = 0.25) {
    mood = { ...mood, open: Math.min(mood.open, 440) };
    setPad(seconds);
  },
  rest() {
    mood = { ...mood, open: Math.min(mood.open, 510) };
    setPad(2.5);
  },
  /**
   * One note. voice: glass bell bowl gong wood ice grain piano deep / organ string whistle horn / pluck paper / voice.
   * late: seconds from now. long: for voices that are held.
   */
  note(voice, note, { loud = 0.3, pan = 0, late = 0, long = 1.2, wet = 0.5, mouth = "ah" } = {}) {
    if (!audio || audio.state !== "running") return;
    const now = audio.currentTime + late;
    if (voice in BODIES) {
      const { partials, attack } = BODIES[voice];
      const to = output(now, loud, pan, wet);
      for (const [times, part, seconds] of partials) {
        const frequency = hertz(note) * times;
        if (frequency > 15000) continue;
        const tone = new OscillatorNode(audio, { frequency });
        const level = gain(0, to);
        const rings = seconds * Math.min(1.4, (440 / hertz(note)) ** 0.35);
        level.gain.setValueAtTime(0, now);
        level.gain.linearRampToValueAtTime(part, now + attack);
        level.gain.exponentialRampToValueAtTime(0.0001, now + attack + rings);
        tone.connect(level);
        tone.start(now);
        tone.stop(now + attack + rings + 0.05);
      }
    } else if (voice === "pluck" || voice === "paper") {
      const to = output(now, loud * 1.5, pan, wet);
      const source = new AudioBufferSourceNode(audio, { buffer: stringOf(note, voice === "paper" ? 0.82 : 0.45) });
      source.connect(to);
      source.start(now);
    } else {
      const isSung = voice === "voice";
      const { waves, cut, attack, shake, air } = isSung ? { waves: [["sawtooth", 1, 0.5], ["sawtooth", 1.004, 0.35]], cut: 6000, attack: 0.14, shake: 5 } : HELD[voice];
      const to = output(now, loud * (isSung ? 1.4 : 1), pan, wet);
      const level = gain(0);
      level.gain.setValueAtTime(0, now);
      level.gain.linearRampToValueAtTime(1, now + attack);
      level.gain.setValueAtTime(1, now + Math.max(attack, long - 0.1));
      level.gain.setTargetAtTime(0, now + Math.max(attack, long - 0.1), 0.18);
      const filter = new BiquadFilterNode(audio, { type: "lowpass", frequency: cut, Q: 0.4 });
      if (isSung) for (const [frequency, part, Q] of MOUTHS[mouth]) filter.connect(new BiquadFilterNode(audio, { type: "bandpass", frequency, Q })).connect(gain(part, level));
      else filter.connect(level);
      level.connect(to);
      const end = now + long + 1.4;
      for (const [type, times, part] of waves) {
        const tone = new OscillatorNode(audio, { type, frequency: hertz(note) * times });
        tone.connect(gain(part, filter));
        if (shake) {
          const slow = new OscillatorNode(audio, { frequency: shake });
          const deep = gain(0, tone.detune);
          deep.gain.setValueAtTime(0, now);
          deep.gain.linearRampToValueAtTime(isSung ? 22 : 12, now + Math.min(0.7, long));
          slow.connect(deep);
          slow.start(now);
          slow.stop(end);
        }
        tone.start(now);
        tone.stop(end);
      }
      if (air) {
        const source = new AudioBufferSourceNode(audio, { buffer: noise, loop: true });
        source.connect(new BiquadFilterNode(audio, { type: "bandpass", frequency: hertz(note) * 2, Q: 4 })).connect(gain(air, level));
        source.start(now);
        source.stop(end);
      }
    }
  },
  /** The theme of the series. beat: seconds per note. Gives back how long it takes. */
  theme(voice, { beat = 0.62, loud = 0.34, answer = true, up = 0, late = 0, pan = 0, wet = 0.7 } = {}) {
    const notes = answer ? [...THEME, ...ANSWER] : THEME;
    const starts = notes.map((_, i) => i * beat + (i >= 4 ? beat * 0.5 : 0));
    notes.forEach((note, i) => sound.note(voice, note + up, { loud, pan, wet, late: late + starts[i], long: i % 4 === 3 ? beat * 2.2 : beat * 1.05 }));
    return late + starts.at(-1) + beat * 2.5;
  },
  /** A puff, a rustle, a wave: noise through a filter that moves from one pitch to another. */
  air({ from = 800, to = from, seconds = 0.5, loud = 0.2, pan = 0, late = 0, q = 0.8, attack = 0.02, type = "bandpass", wet = 0.35 } = {}) {
    if (!audio || audio.state !== "running") return;
    const now = audio.currentTime + late;
    const level = gain(0, output(now, 1, pan, wet));
    level.gain.setValueAtTime(0.0001, now);
    level.gain.exponentialRampToValueAtTime(loud, now + attack);
    level.gain.exponentialRampToValueAtTime(0.0001, now + attack + seconds);
    const filter = new BiquadFilterNode(audio, { type, frequency: from, Q: q });
    filter.frequency.setValueAtTime(from, now);
    filter.frequency.exponentialRampToValueAtTime(to, now + attack + seconds);
    const source = new AudioBufferSourceNode(audio, { buffer: noise, loop: true });
    source.connect(filter).connect(level);
    source.start(now, Math.random() * 2);
    source.stop(now + attack + seconds + 0.1);
  },
  /** A blow in the chest, for the great moment. */
  thump({ note = 38, loud = 0.8, seconds = 1.4, late = 0 } = {}) {
    if (!audio || audio.state !== "running") return;
    const now = audio.currentTime + late;
    const level = gain(0, output(now, isCalm ? loud * 0.5 : loud, 0, 0.3));
    const tone = new OscillatorNode(audio, { frequency: hertz(note) * 2.4 });
    tone.frequency.setValueAtTime(hertz(note) * 2.4, now);
    tone.frequency.exponentialRampToValueAtTime(hertz(note), now + 0.09);
    level.gain.setValueAtTime(1, now);
    level.gain.exponentialRampToValueAtTime(0.0001, now + seconds);
    tone.connect(level);
    tone.start(now);
    tone.stop(now + seconds);
  },
  /**
   * A sound that goes on (sea, wind, rain, a waterfall) and is changed while it runs: const sea = sound.bed({...}); sea.set({ loud, frequency, pan }).
   * It may be made before the first touch and begins with it.
   */
  bed({ frequency = 500, loud = 0, q = 0.5, type = "lowpass", breath = 0, wet = 0.15, pan = 0 } = {}) {
    let state = { frequency, loud, pan };
    let nodes;
    const make = () => {
      if (nodes || !audio) return;
      const side = new StereoPannerNode(audio, { pan });
      side.connect(dry);
      side.connect(gain(wet, hall));
      const level = gain(0, side);
      const filter = new BiquadFilterNode(audio, { type, frequency, Q: q });
      const source = new AudioBufferSourceNode(audio, { buffer: noise, loop: true });
      source.connect(filter).connect(level);
      source.start(0, Math.random() * 2);
      if (breath) {
        const slow = new OscillatorNode(audio, { frequency: breath });
        const swell = gain(1, side);
        level.disconnect();
        level.connect(swell);
        slow.connect(gain(0.45, swell.gain));
        slow.start();
      }
      nodes = { level, filter, side };
    };
    return {
      set(next, seconds = 0.15) {
        state = { ...state, ...next };
        make();
        if (!nodes) return;
        nodes.level.gain.setTargetAtTime(state.loud, audio.currentTime, seconds);
        nodes.filter.frequency.setTargetAtTime(state.frequency, audio.currentTime, seconds);
        nodes.side.pan.setTargetAtTime(state.pan, audio.currentTime, seconds);
      },
    };
  },
};

for (const kind of ["pointerdown", "pointerup", "keydown"]) addEventListener(kind, () => sound.wake(), { capture: true });
sound.wake();
document.addEventListener("visibilitychange", () => sound.hold(held));
