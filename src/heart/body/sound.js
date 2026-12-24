// Two dull beats, blood that rushes, and a chord that gathers voices as the light gets further.
const hertz = (note) => 440 * 2 ** ((note - 69) / 12);
let audio;
let out;
let room;
let noise;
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
  out = gain(0.95, last);
  const length = audio.sampleRate * 3;
  noise = audio.createBuffer(1, length, audio.sampleRate);
  const echo = audio.createBuffer(2, length, audio.sampleRate);
  for (let i = 0; i < length; i++) noise.getChannelData(0)[i] = Math.random() * 2 - 1;
  for (const k of [0, 1]) for (let i = 0; i < length; i++) echo.getChannelData(k)[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3;
  const body = audio.createConvolver();
  body.buffer = echo;
  const dull = audio.createBiquadFilter();
  dull.type = "lowpass";
  dull.frequency.value = 900;
  body.connect(dull).connect(gain(0.5, out));
  room = gain(1, body);
  hum = [33, 40, 45, 52, 57, 61, 64, 69].map((note) => {
    const level = gain(0, room);
    level.connect(gain(0.4, out));
    const soft = audio.createBiquadFilter();
    soft.type = "lowpass";
    soft.frequency.value = hertz(note) * 3;
    soft.connect(level);
    for (const detune of [-5, 4]) {
      const tone = audio.createOscillator();
      tone.type = "sawtooth";
      tone.frequency.value = hertz(note);
      tone.detune.value = detune;
      tone.connect(soft);
      tone.start();
    }
    return level.gain;
  });
}
const isOn = () => audio?.state === "running";
function thump(late, from, to, seconds, loudness) {
  const at = audio.currentTime + late;
  const tone = audio.createOscillator();
  tone.frequency.setValueAtTime(from, at);
  tone.frequency.exponentialRampToValueAtTime(to, at + seconds * 0.7);
  const level = gain(0, out);
  level.connect(gain(0.35, room));
  level.gain.setValueAtTime(0, at);
  level.gain.linearRampToValueAtTime(loudness, at + 0.008);
  level.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
  tone.connect(level);
  tone.start(at);
  tone.stop(at + seconds + 0.02);
}
function rush(late, from, to, seconds, loudness) {
  const at = audio.currentTime + late;
  const source = audio.createBufferSource();
  source.buffer = noise;
  const filter = audio.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.value = 1.1;
  filter.frequency.setValueAtTime(from, at);
  filter.frequency.exponentialRampToValueAtTime(to, at + seconds);
  const level = gain(0, out);
  level.connect(gain(0.3, room));
  level.gain.setValueAtTime(0, at);
  level.gain.linearRampToValueAtTime(loudness, at + seconds * 0.25);
  level.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
  source.connect(filter).connect(level);
  source.start(at, Math.random() * 2, seconds + 0.05);
}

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
  press(force) {
    if (!isOn()) return;
    thump(0, 92, 44, 0.24, 0.55 * (0.35 + force));
    rush(0.02, 240, 620, 0.32, 0.16 * force);
  },
  loose() {
    if (!isOn()) return;
    thump(0, 128, 74, 0.13, 0.24);
    rush(0.02, 420, 190, 0.26, 0.05);
  },
  /** A beat of its own: both sounds, as a doctor hears them. */
  beat(force) {
    if (!isOn()) return;
    thump(0, 84, 41, 0.26, 0.75 * force);
    thump(0.3, 122, 66, 0.15, 0.4 * force);
    rush(0.04, 230, 560, 0.3, 0.1 * force);
  },
  /** A very small and very quick one, as it sounds through a wall of water. */
  small(force) {
    if (!isOn()) return;
    rush(0, 700, 1500, 0.11, 0.12 * force);
    rush(0.15, 1000, 600, 0.09, 0.06 * force);
    thump(0, 190, 120, 0.08, 0.12 * force);
  },
  choir(voices, loudness) {
    if (!isOn()) return;
    hum.forEach((level, i) => level.setTargetAtTime(i < voices ? loudness * (i < 2 ? 0.05 : 0.026) : 0, audio.currentTime, 0.9));
  },
};
document.addEventListener("visibilitychange", () => audio && !isMuted && void (document.hidden ? audio.suspend() : audio.resume()));
