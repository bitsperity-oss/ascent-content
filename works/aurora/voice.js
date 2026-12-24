// Hearing and singing: finds the note in a voice, and answers with a choir that is made of nothing but tones.
export const hertz = (note) => 440 * 2 ** ((note - 69) / 12);
export const noteOf = (frequency) => 69 + 12 * Math.log2(frequency / 440);

let audio;
let out;
let hall;
let ear;
let heard;
let pad = [];
let lead;
let isMuted = false;
const LOUD = 0.85;

const gain = (value, to) => {
  const node = new GainNode(audio, { gain: value });
  if (to) node.connect(to);
  return node;
};

function start() {
  audio = new AudioContext();
  const last = new DynamicsCompressorNode(audio, { threshold: -16, ratio: 5 });
  last.connect(audio.destination);
  out = gain(isMuted ? 0 : LOUD, last);
  const long = Math.round(audio.sampleRate * 5.5);
  const echo = audio.createBuffer(2, long, audio.sampleRate);
  const loose = audio.createBuffer(1, long, audio.sampleRate);
  for (const k of [0, 1]) {
    const data = echo.getChannelData(k);
    let soft = 0;
    for (let i = 0; i < long; i++) {
      const t = i / long;
      soft += (Math.random() * 2 - 1 - soft) * (0.5 - 0.4 * t);
      data[i] = soft * (1 - t) ** 2.4 * Math.min(1, i / 900);
    }
  }
  const air = loose.getChannelData(0);
  for (let i = 0; i < long; i++) air[i] = Math.random() * 2 - 1;
  const room = new ConvolverNode(audio, { buffer: echo });
  room.connect(gain(0.9, out));
  hall = gain(1, room);

  // Wind over the snow
  const wind = new AudioBufferSourceNode(audio, { buffer: loose, loop: true });
  const hollow = new BiquadFilterNode(audio, { type: "bandpass", frequency: 340, Q: 2.2 });
  const slow = new OscillatorNode(audio, { frequency: 0.07 });
  slow.connect(gain(150, hollow.frequency));
  slow.start();
  wind.connect(hollow).connect(gain(0.022, out));
  wind.start();

  // The night hums a fifth, so low that a microphone does not mistake it for a voice.
  pad = [0, 7, 12].map((step, i) => {
    const level = gain([0.030, 0.018, 0.010][i], out);
    level.connect(hall);
    const tones = [-4, 4].map((detune) => {
      const tone = new OscillatorNode(audio, { type: "triangle", frequency: hertz(38 + step), detune });
      tone.connect(level);
      tone.start();
      return tone;
    });
    return { step, tones };
  });
  lead = choir(0.0);
}

/** One singer of the sky: three soft tones, the breath of a vowel and a long hall. */
function choir(pan, bright = 1) {
  const level = gain(0);
  const place = new StereoPannerNode(audio, { pan });
  level.connect(place);
  place.connect(gain(0.55, out));
  place.connect(hall);
  const vowels = [[620, 5, 1], [1180, 7, 0.5], [2600, 8, 0.16 * bright]].map(([frequency, Q, loud]) => {
    const vowel = new BiquadFilterNode(audio, { type: "bandpass", frequency, Q });
    vowel.connect(gain(loud, level));
    return vowel;
  });
  const soft = gain(0.5, level);
  const shake = new OscillatorNode(audio, { frequency: 4.7 + pan });
  const depth = gain(7);
  shake.connect(depth);
  shake.start();
  const tones = [["sawtooth", 1, -6, 0.34], ["sawtooth", 1, 7, 0.34], ["sine", 1, 0, 0.8], ["sine", 2, 3, 0.22]].map(([type, times, detune, loud]) => {
    const tone = new OscillatorNode(audio, { type, frequency: 220, detune });
    depth.connect(tone.detune);
    const level = gain(loud);
    tone.connect(level);
    if (type === "sine") level.connect(soft);
    else for (const vowel of vowels) level.connect(vowel);
    tone.start();
    return { tone, times };
  });
  return {
    level,
    glide(note, at, seconds = 0.045) {
      for (const { tone, times } of tones) tone.frequency.setTargetAtTime(hertz(note) * times, at, seconds);
    },
    stop(at) {
      for (const { tone } of tones) tone.stop(at);
      shake.stop(at);
      tones[0].tone.onended = () => place.disconnect();
    },
  };
}

export const voice = {
  wake() {
    if (!audio) start();
    if (audio.state !== "running" && !document.hidden) void audio.resume();
  },
  get isAwake() {
    return audio?.state === "running";
  },
  toggle() {
    isMuted = !isMuted;
    out?.gain.setTargetAtTime(isMuted ? 0 : LOUD, audio.currentTime, 0.08);
    return !isMuted;
  },
  async listen() {
    this.wake();
    ear = new AnalyserNode(audio, { fftSize: 4096, smoothingTimeConstant: 0 });
    heard = new Float32Array(2048);
    // Without the rumble of a room and the hiss above every voice.
    const low = new BiquadFilterNode(audio, { type: "highpass", frequency: 75 });
    const high = new BiquadFilterNode(audio, { type: "lowpass", frequency: 1900 });
    (await ascent.microphone(audio)).connect(low).connect(high).connect(ear);
  },
  /** What it hears now: how loud, and which note, if it is one. */
  hear() {
    if (!ear) return { loud: 0 };
    ear.getFloatTimeDomainData(whole);
    // Every second sample is enough for a voice, and four times faster.
    const n = heard.length;
    let power = 0;
    for (let i = 0; i < n; i++) power += (heard[i] = (whole[i * 2] + whole[i * 2 + 1]) / 2) ** 2;
    const loud = Math.sqrt(power / n);
    if (loud < 0.006) return { loud };
    const rate = audio.sampleRate / 2;
    const [from, to] = [Math.floor(rate / 1700), Math.min(n / 2, Math.ceil(rate / 75))];
    // How little the sound differs from itself a moment later, against the average so far (YIN).
    let sum = 0;
    let found = 0;
    let least = 1;
    const differs = curve;
    for (let lag = 1; lag <= to; lag++) {
      let d = 0;
      for (let i = 0; i < n / 2; i++) d += (heard[i] - heard[i + lag]) ** 2;
      sum += d;
      differs[lag] = sum > 0 ? (d * lag) / sum : 1;
    }
    for (let lag = from; lag < to; lag++) {
      if (differs[lag] < 0.16 && differs[lag] <= differs[lag + 1]) {
        found = lag;
        least = differs[lag];
        break;
      }
    }
    if (!found) return { loud };
    const [a, b, c] = [differs[found - 1], differs[found], differs[found + 1]];
    const exact = found + (a - c) / (2 * (a - 2 * b + c) || 1);
    return { loud, note: noteOf(rate / exact), sure: 1 - least };
  },
  /** The tone under the finger. */
  touch(note, loud) {
    if (!audio) return;
    lead.glide(note, audio.currentTime, 0.03);
    lead.level.gain.setTargetAtTime(loud, audio.currentTime, loud > 0 ? 0.04 : 0.18);
  },
  tune(root) {
    if (!audio) return;
    while (root > 43) root -= 12;
    for (const { step, tones } of pad) for (const tone of tones) tone.frequency.setTargetAtTime(hertz(root + step), audio.currentTime, 0.9);
  },
  /** Sings a line of [seconds, note, loudness]. */
  sing(line, { late = 0, pan = 0, loud = 0.3, shift = (note) => note, bright = 1 } = {}) {
    if (!audio || line.length === 0) return;
    const now = audio.currentTime + 0.05 + late;
    const one = choir(pan, bright);
    let before;
    for (const [seconds, note, strength] of line) {
      const to = shift(note);
      if (to !== before) one.glide(to, now + seconds, before === undefined ? 0.001 : 0.05);
      before = to;
      one.level.gain.setTargetAtTime(loud * (0.35 + 0.65 * strength), now + seconds, 0.09);
    }
    const end = now + line.at(-1)[0] + 0.25;
    one.level.gain.setTargetAtTime(0, end, 0.4);
    one.stop(end + 3);
  },
  /** The sky breaks open. */
  bloom(root) {
    if (!audio) return;
    const now = audio.currentTime;
    for (const [i, step] of [-12, 0, 7, 12, 16, 19, 24, 28].entries()) {
      const level = gain(0, hall);
      level.connect(gain(0.5, out));
      level.gain.setValueAtTime(0, now);
      level.gain.linearRampToValueAtTime(0.05 / (1 + i * 0.12), now + 2.5 + i * 0.35);
      level.gain.setTargetAtTime(0, now + 8 + i * 0.2, 1.8);
      for (const detune of [-8, 0, 8]) {
        const tone = new OscillatorNode(audio, { type: i < 3 ? "triangle" : "sine", frequency: hertz(root + step), detune });
        tone.connect(level);
        tone.start(now);
        tone.stop(now + 18);
      }
    }
  },
};
const whole = new Float32Array(4096);
const curve = new Float32Array(1100);
document.addEventListener("visibilitychange", () => audio && void (document.hidden ? audio.suspend() : audio.resume()));
