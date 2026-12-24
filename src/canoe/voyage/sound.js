// The sea along the hulls, wind, creaking cord, and a low humming that comes clear when the course is right.
const hertz = (note) => 440 * 2 ** ((note - 69) / 12);
let audio;
let out;
let room;
let sea;
let wash;
let wind;
let hum = [];
let isMuted = false;

const gain = (value, to) => {
  const node = audio.createGain();
  node.gain.value = value;
  if (to) node.connect(to);
  return node;
};
function start() {
  audio = new AudioContext();
  const last = audio.createDynamicsCompressor();
  last.connect(audio.destination);
  out = gain(0.9, last);
  const length = audio.sampleRate * 5;
  const buffer = audio.createBuffer(2, length, audio.sampleRate);
  const echo = audio.createBuffer(2, length, audio.sampleRate);
  for (const k of [0, 1]) {
    const [data, tail] = [buffer.getChannelData(k), echo.getChannelData(k)];
    let brown = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      brown = (brown + white * 0.03) / 1.03;
      data[i] = brown * 3 * 0.6 + white * 0.12;
      tail[i] = white * (1 - i / length) ** 3;
    }
    // The end runs into the beginning, so nothing clicks.
    for (let i = 0; i < 4000; i++) data[length - 4000 + i] = data[length - 4000 + i] * (1 - i / 4000) + data[i] * (i / 4000);
  }
  const open = audio.createConvolver();
  open.buffer = echo;
  open.connect(gain(0.55, out));
  room = gain(1, open);
  const noise = (type, frequency, q, level) => {
    const source = audio.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    const filter = audio.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const loud = gain(level, out);
    source.connect(filter).connect(loud);
    source.start(0, Math.random() * 4);
    return { loud: loud.gain, filter };
  };
  sea = noise("lowpass", 320, 0.4, 0.3);
  wash = noise("bandpass", 1300, 0.5, 0.05);
  wind = noise("bandpass", 520, 1.6, 0.04);
  hum = [38, 45, 50, 53, 57, 60, 64].map((note, i) => {
    const level = gain(0, room);
    level.connect(gain(0.35, out));
    const voice = audio.createBiquadFilter();
    voice.type = "bandpass";
    voice.frequency.value = 340 + i * 90;
    voice.Q.value = 0.8;
    voice.connect(level);
    for (const detune of [-7, 0, 6]) {
      const tone = audio.createOscillator();
      tone.type = "sawtooth";
      tone.frequency.value = hertz(note);
      tone.detune.value = detune + Math.random() * 3;
      tone.connect(voice);
      tone.start();
    }
    return level.gain;
  });
}
const isOn = () => audio?.state === "running";

export const sound = {
  wake() {
    if (!audio) start();
    if (!isMuted) void audio.resume();
  },
  toggle() {
    isMuted = !isMuted;
    if (audio) void (isMuted ? audio.suspend() : audio.resume());
    return !isMuted;
  },
  /** Called with every picture: how fast, how right, and where in the swell. */
  sail({ speed, right, heave, voices }) {
    if (!isOn()) return;
    const at = audio.currentTime;
    sea.loud.setTargetAtTime(0.24 + 0.1 * heave, at, 0.2);
    wash.loud.setTargetAtTime(0.012 + speed * (0.05 + 0.045 * Math.max(0, heave)), at, 0.15);
    wash.filter.frequency.setTargetAtTime(900 + 700 * speed + 300 * heave, at, 0.2);
    wind.loud.setTargetAtTime(0.03 + 0.035 * (1 - right), at, 0.5);
    hum.forEach((level, i) => level.setTargetAtTime(i < voices ? (0.012 + 0.03 * right) * (i < 2 ? 1 : 0.62) : 0, at, 1.4));
  },
  /** Cord under load. */
  creak() {
    if (!isOn()) return;
    const at = audio.currentTime;
    const tone = audio.createOscillator();
    tone.type = "sawtooth";
    const from = 70 + Math.random() * 60;
    tone.frequency.setValueAtTime(from, at);
    tone.frequency.linearRampToValueAtTime(from * 1.5, at + 0.35);
    const filter = audio.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 700 + Math.random() * 500;
    filter.Q.value = 7;
    const level = gain(0);
    level.gain.setValueAtTime(0, at);
    level.gain.linearRampToValueAtTime(0.05, at + 0.08);
    level.gain.exponentialRampToValueAtTime(0.0001, at + 0.42);
    tone.connect(filter).connect(level).connect(out);
    level.connect(room);
    tone.start(at);
    tone.stop(at + 0.45);
  },
  /** A star that answers. */
  star(note, loudness = 0.05) {
    if (!isOn()) return;
    const at = audio.currentTime;
    for (const [times, much, seconds] of [[1, 1, 5], [2.003, 0.4, 3.4], [3.01, 0.12, 1.8]]) {
      const tone = audio.createOscillator();
      tone.frequency.value = hertz(note) * times;
      const level = gain(0, room);
      level.gain.setValueAtTime(0, at);
      level.gain.linearRampToValueAtTime(loudness * much, at + 0.04);
      level.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
      tone.connect(level);
      tone.start(at);
      tone.stop(at + seconds);
    }
  },
  /** The shell that is blown when land is in sight. */
  shell() {
    if (!isOn()) return;
    const at = audio.currentTime;
    const level = gain(0, room);
    level.connect(gain(0.5, out));
    level.gain.setValueAtTime(0, at);
    level.gain.linearRampToValueAtTime(0.11, at + 0.7);
    level.gain.setValueAtTime(0.11, at + 3.2);
    level.gain.linearRampToValueAtTime(0, at + 4.6);
    const filter = audio.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(260, at);
    filter.frequency.linearRampToValueAtTime(900, at + 1);
    filter.frequency.linearRampToValueAtTime(300, at + 4.5);
    filter.connect(level);
    for (const [times, much] of [[1, 1], [2, 0.5], [3, 0.3]]) {
      const tone = audio.createOscillator();
      tone.type = "triangle";
      tone.frequency.setValueAtTime(hertz(50) * times * 0.94, at);
      tone.frequency.linearRampToValueAtTime(hertz(50) * times, at + 0.6);
      tone.connect(gain(much, filter));
      tone.start(at);
      tone.stop(at + 4.7);
    }
  },
};
document.addEventListener("visibilitychange", () => audio && !isMuted && void (document.hidden ? audio.suspend() : audio.resume()));
