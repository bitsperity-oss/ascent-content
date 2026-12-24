// Every sound is made here: the sea, the engine of the boat, the bell, the horns and the slow strings under it all.
const hertz = (note) => 440 * 2 ** ((note - 69) / 12);
const BELL = [[0.5, 0.3, 5.5], [1, 0.5, 4.2], [1.19, 0.28, 3.4], [1.5, 0.14, 2.4], [2, 0.3, 2.2], [2.52, 0.12, 1.3], [3.01, 0.1, 0.9], [4.2, 0.07, 0.5]];

let audio;
let out;
let hall;
let noise;
let motor;
let strings = [];
let surf;
let isMuted = false;

const gain = (value, to) => {
  const node = new GainNode(audio, { gain: value });
  if (to) node.connect(to);
  return node;
};
const placed = (pan, to) => {
  const node = new StereoPannerNode(audio, { pan: Math.max(-1, Math.min(1, pan)) });
  node.connect(to);
  return node;
};

function start() {
  audio = new AudioContext();
  const last = new DynamicsCompressorNode(audio);
  last.connect(audio.destination);
  out = gain(isMuted ? 0 : 0.8, last);
  const long = audio.sampleRate * 4;
  const echo = audio.createBuffer(2, long, audio.sampleRate);
  noise = audio.createBuffer(1, long, audio.sampleRate);
  for (const k of [0, 1]) {
    const data = echo.getChannelData(k);
    let soft = 0;
    for (let i = 0; i < long; i++) {
      soft += (Math.random() * 2 - 1 - soft) * 0.35;
      data[i] = soft * (1 - i / long) ** 2.6;
    }
  }
  const loose = noise.getChannelData(0);
  for (let i = 0; i < long; i++) loose[i] = Math.random() * 2 - 1;
  const room = new ConvolverNode(audio, { buffer: echo });
  room.connect(gain(0.55, out));
  hall = gain(1, room);

  // The sea breathes in two long waves that never quite meet.
  surf = gain(1, out);
  for (const [frequency, loudness, every] of [[240, 0.11, 0.09], [700, 0.035, 0.13]]) {
    const source = new AudioBufferSourceNode(audio, { buffer: noise, loop: true });
    const level = gain(loudness, surf);
    source.connect(new BiquadFilterNode(audio, { type: "lowpass", frequency })).connect(level);
    const slow = new OscillatorNode(audio, { frequency: every });
    slow.connect(gain(loudness * 0.6, level.gain));
    slow.start();
    source.start(0, Math.random() * 3);
  }

  // The engine: a low thump that beats faster with the speed.
  const pan = placed(0, out);
  const level = gain(0, pan);
  const tone = new OscillatorNode(audio, { type: "triangle", frequency: 52 });
  const beat = new OscillatorNode(audio, { type: "square", frequency: 5 });
  const soft = new BiquadFilterNode(audio, { type: "lowpass", frequency: 190 });
  const chop = gain(0.5, soft);
  beat.connect(gain(0.5, chop.gain));
  tone.connect(chop);
  soft.connect(level);
  tone.start();
  beat.start();
  motor = { level, beat, pan };

  strings = [38, 45, 50, 53, 57, 60, 64].map((note) => {
    const loud = gain(0, out);
    loud.connect(hall);
    const filter = new BiquadFilterNode(audio, { type: "lowpass", frequency: 620, Q: 0.4 });
    filter.connect(loud);
    const tones = [-7, 0, 6].map((detune) => {
      const tone = new OscillatorNode(audio, { type: "sawtooth", frequency: hertz(note), detune });
      tone.connect(filter);
      tone.start();
      return tone;
    });
    return { loud, filter, tones };
  });
  sound.mood(mood);
}

const MOODS = {
  night: { notes: [38, 45, 50, 53, 57, 60, 64], loud: [0.02, 0.014, 0.010, 0.006, 0, 0, 0], open: 420 },
  found: { notes: [38, 45, 50, 53, 57, 60, 64], loud: [0.02, 0.016, 0.013, 0.012, 0.008, 0, 0], open: 640 },
  dark: { notes: [37, 44, 49, 52, 56, 59, 64], loud: [0.026, 0.008, 0, 0.005, 0, 0, 0], open: 260 },
  heard: { notes: [34, 46, 50, 53, 58, 62, 65], loud: [0.022, 0.016, 0.014, 0.012, 0.008, 0, 0], open: 620 },
  lane: { notes: [41, 48, 53, 57, 60, 65, 69], loud: [0.022, 0.018, 0.016, 0.014, 0.012, 0.009, 0.004], open: 900 },
  home: { notes: [38, 45, 50, 54, 57, 62, 66], loud: [0.024, 0.02, 0.018, 0.017, 0.015, 0.012, 0.009], open: 1500 },
};
let mood = "night";

export const sound = {
  wake() {
    if (!audio) start();
    if (audio.state !== "running" && !document.hidden) void audio.resume();
  },
  toggle() {
    isMuted = !isMuted;
    out?.gain.setTargetAtTime(isMuted ? 0 : 0.8, audio.currentTime, 0.08);
    return !isMuted;
  },
  mood(name) {
    mood = name;
    if (!audio) return;
    const { notes, loud, open } = MOODS[name];
    strings.forEach((one, i) => {
      one.loud.gain.setTargetAtTime(loud[i], audio.currentTime, 2.2);
      one.filter.frequency.setTargetAtTime(open, audio.currentTime, 2.5);
      for (const tone of one.tones) tone.frequency.setTargetAtTime(hertz(notes[i]), audio.currentTime, 0.5);
    });
  },
  engine(speed, pan) {
    if (!audio) return;
    motor.level.gain.setTargetAtTime(Math.min(1, speed / 5) * 0.16, audio.currentTime, 0.3);
    motor.beat.frequency.setTargetAtTime(3.4 + speed * 0.9, audio.currentTime, 0.3);
    motor.pan.pan.setTargetAtTime(Math.max(-1, Math.min(1, pan)), audio.currentTime, 0.2);
  },
  bell(step = 0) {
    if (!audio) return;
    const now = audio.currentTime;
    const base = hertz(62 + [0, 0, 3, 5, 7][step % 5]);
    const to = gain(0.5, placed(-0.45, out));
    to.connect(hall);
    for (const [times, loud, seconds] of BELL) for (const detune of [-3, 4]) {
      const tone = new OscillatorNode(audio, { frequency: base * times, detune });
      const level = gain(0, to);
      level.gain.setValueAtTime(0, now);
      level.gain.linearRampToValueAtTime(loud * 0.34, now + 0.004);
      level.gain.exponentialRampToValueAtTime(0.0001, now + seconds);
      tone.connect(level);
      tone.start(now);
      tone.stop(now + seconds);
    }
    this.hit(1900, 0.05, 0.16, -0.45);
  },
  /** A puff of noise: a lamp that bursts, a hull on stone. */
  hit(frequency, seconds, loud, pan = 0) {
    if (!audio) return;
    const now = audio.currentTime;
    const source = new AudioBufferSourceNode(audio, { buffer: noise });
    const level = gain(0, placed(pan, out));
    level.connect(hall);
    level.gain.setValueAtTime(loud, now);
    level.gain.exponentialRampToValueAtTime(0.0001, now + seconds);
    source.connect(new BiquadFilterNode(audio, { type: "bandpass", frequency, Q: 1.2 })).connect(level);
    source.start(now, Math.random() * 2, seconds);
  },
  horn(note, pan, loud = 0.09, late = 0) {
    if (!audio) return;
    const now = audio.currentTime + late;
    const level = gain(0, placed(pan, out));
    level.connect(hall);
    level.gain.setValueAtTime(0, now);
    level.gain.linearRampToValueAtTime(loud, now + 0.12);
    level.gain.setValueAtTime(loud, now + 0.85);
    level.gain.exponentialRampToValueAtTime(0.0001, now + 1.7);
    const filter = new BiquadFilterNode(audio, { type: "lowpass", frequency: 520 });
    filter.connect(level);
    for (const [times, detune] of [[1, 0], [1, 9], [1.5, -4]]) {
      const tone = new OscillatorNode(audio, { type: "sawtooth", frequency: hertz(note) * times, detune });
      tone.connect(filter);
      tone.start(now);
      tone.stop(now + 1.8);
    }
  },
  /** One soft note, for a window that lights up or a boat that is ready. */
  chime(note, pan, loud = 0.06) {
    if (!audio) return;
    const now = audio.currentTime;
    const level = gain(0, placed(pan, out));
    level.connect(hall);
    level.gain.setValueAtTime(0, now);
    level.gain.linearRampToValueAtTime(loud, now + 0.01);
    level.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
    for (const times of [1, 2.01]) {
      const tone = new OscillatorNode(audio, { type: "sine", frequency: hertz(note) * times });
      tone.connect(gain(times === 1 ? 1 : 0.25, level));
      tone.start(now);
      tone.stop(now + 1.7);
    }
  },
};
document.addEventListener("visibilitychange", () => audio && void (document.hidden ? audio.suspend() : audio.resume()));
