// A street by ear: birds in the morning, steps and plates by day, bells in the evening, crickets, and the sea behind it.
const hertz = (note) => 440 * 2 ** ((note - 69) / 12);
let audio;
let out;
let room;
let noise;
let sea;
let glow = [];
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
  const length = audio.sampleRate * 3;
  noise = audio.createBuffer(1, length, audio.sampleRate);
  for (let i = 0; i < length; i++) noise.getChannelData(0)[i] = Math.random() * 2 - 1;
  const echo = audio.createBuffer(2, length, audio.sampleRate);
  for (const k of [0, 1]) for (let i = 0; i < length; i++) echo.getChannelData(k)[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 5;
  const walls = audio.createConvolver();
  walls.buffer = echo;
  walls.connect(gain(0.6, out));
  room = gain(1, walls);
  const source = audio.createBufferSource();
  source.buffer = noise;
  source.loop = true;
  const low = audio.createBiquadFilter();
  low.type = "lowpass";
  low.frequency.value = 420;
  sea = gain(0.03, out);
  source.connect(low).connect(sea);
  source.start();
  // The light itself: an open chord that gets warmer the lower the sun stands
  glow = [50, 57, 62, 66, 69, 74].map((note) => {
    const level = gain(0, room);
    level.connect(gain(0.4, out));
    const soft = audio.createBiquadFilter();
    soft.type = "lowpass";
    soft.frequency.value = 700;
    soft.connect(level);
    for (const detune of [-5, 5]) {
      const tone = audio.createOscillator();
      tone.type = "sawtooth";
      tone.frequency.value = hertz(note);
      tone.detune.value = detune;
      tone.connect(soft);
      tone.start();
    }
    return { level: level.gain, soft: soft.frequency };
  });
}
const isOn = () => audio?.state === "running";
function tone(from, to, seconds, loudness, late = 0, { type = "sine", attack = 0.005, wet = 1 } = {}) {
  const at = audio.currentTime + late;
  const one = audio.createOscillator();
  one.type = type;
  one.frequency.setValueAtTime(from, at);
  one.frequency.exponentialRampToValueAtTime(to, at + seconds);
  const level = gain(0, out);
  level.connect(gain(wet, room));
  level.gain.setValueAtTime(0, at);
  level.gain.linearRampToValueAtTime(loudness, at + attack);
  level.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
  one.connect(level);
  one.start(at);
  one.stop(at + seconds + 0.02);
}
const bell = (note, loudness, late = 0) => {
  for (const [times, much, seconds] of [[0.5, 0.5, 5], [1, 1, 4], [1.19, 0.4, 2.6], [1.5, 0.25, 2], [2, 0.35, 1.8], [2.74, 0.18, 1]]) tone(hertz(note) * times, hertz(note) * times * 0.999, seconds, loudness * much, late, { attack: 0.003 });
};
let next = 0;
let lastHour;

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
  /** Called with every picture. */
  street({ height, hour, warmth, moment, time }) {
    if (!isOn()) return;
    const at = audio.currentTime;
    sea.gain.setTargetAtTime(0.028 + 0.012 * Math.sin(time * 0.6), at, 0.5);
    const low = Math.max(0, 1 - Math.abs(height - 3) / 16);
    glow.forEach(({ level, soft }, i) => {
      level.setTargetAtTime((0.004 + 0.012 * low * (i > 2 ? 1 : 0.6) + moment * 0.018) * (height > -8 ? 1 : 0.4), at, 0.6);
      soft.setTargetAtTime(420 + low * 700 + moment * 900, at, 0.6);
    });
    // Every hour that goes by strikes once from the tower.
    const whole = Math.floor(hour);
    if (lastHour !== undefined && whole !== lastHour) bell(whole === 12 || whole === 0 ? 62 : 69, 0.014);
    lastHour = whole;
    if (at < next) return;
    next = at + 0.5 + Math.random() * 1.6;
    if (height < -5) for (let i = 0; i < 7; i++) tone(4400, 4350, 0.03, warmth * 0.012, i * 0.045, { wet: 0.4 });
    else if (Math.random() < 0.3 + warmth * 0.5) {
      const base = 2600 + Math.random() * 1500;
      for (let i = 0; i < 2 + Math.random() * 4; i++) tone(base * (1 + 0.3 * Math.random()), base * (0.8 + 0.3 * Math.random()), 0.09, 0.011, i * 0.12, { attack: 0.02, wet: 1.5 });
    } else tone(1900 + Math.random() * 1500, 1700, 0.12, 0.006, 0, { wet: 1.4 });
  },
  bells() {
    if (!isOn()) return;
    [62, 57, 66, 62, 69, 66, 74, 69, 62].forEach((note, i) => bell(note, 0.045, i * 0.62));
  },
};
document.addEventListener("visibilitychange", () => audio && !isMuted && void (document.hidden ? audio.suspend() : audio.resume()));
