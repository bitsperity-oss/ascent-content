// Every sound is made here. Each thing rings with its own partials: [times the note, loudness, seconds].
const VOICES = {
  tin: [[1, 0.9, 0.5], [2.4, 0.35, 0.22], [3.9, 0.22, 0.14], [6.1, 0.12, 0.08]],
  copper: [[1, 0.8, 0.9], [2.02, 0.3, 0.6], [3.1, 0.2, 0.35], [5.2, 0.08, 0.2]],
  clay: [[1, 0.9, 0.55], [3.95, 0.22, 0.12], [9.6, 0.06, 0.05]],
  jar: [[1, 0.7, 0.7], [2.71, 0.2, 0.3], [5.1, 0.07, 0.12]],
  glass: [[1, 0.55, 2.4], [2.005, 0.16, 1.5], [3.02, 0.06, 0.8]],
  bell: [[0.5, 0.18, 2.6], [1, 0.4, 2.2], [1.19, 0.14, 1.4], [2, 0.16, 1.1], [2.74, 0.1, 0.7], [4.1, 0.05, 0.4]],
};
const hertz = (note) => 440 * 2 ** ((note - 69) / 12);

let audio;
let out;
let room;
let noise;
let pad = [];
let isMuted = false;

function gain(value, to) {
  const node = audio.createGain();
  node.gain.value = value;
  if (to) node.connect(to);
  return node;
}

function start() {
  audio = new AudioContext();
  const last = audio.createDynamicsCompressor();
  last.connect(audio.destination);
  out = gain(0.75, last);
  const seconds = 3;
  const length = audio.sampleRate * seconds;
  const echo = audio.createBuffer(2, length, audio.sampleRate);
  noise = audio.createBuffer(1, length, audio.sampleRate);
  for (const data of [echo.getChannelData(0), echo.getChannelData(1)]) for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3.4;
  const loose = noise.getChannelData(0);
  for (let i = 0; i < length; i++) loose[i] = Math.random() * 2 - 1;
  const attic = audio.createConvolver();
  attic.buffer = echo;
  attic.connect(gain(0.38, out));
  room = gain(1, attic);

  // The rain on the roof, far away and close.
  for (const [type, frequency, loudness] of [["lowpass", 420, 0.05], ["bandpass", 2600, 0.012]]) {
    const source = audio.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = audio.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    source.connect(filter).connect(gain(loudness, out));
    source.start(0, Math.random() * seconds);
  }
  // A chord that comes with every leak that is caught.
  pad = [38, 45, 50, 57, 60, 65].map((note) => {
    const level = gain(0, out);
    level.connect(room);
    const filter = audio.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 520;
    filter.connect(level);
    for (const detune of [-6, 5]) {
      const tone = audio.createOscillator();
      tone.type = "sawtooth";
      tone.frequency.value = hertz(note);
      tone.detune.value = detune;
      tone.connect(filter);
      tone.start();
    }
    return level;
  });
}

function burst(at, { type, from, to, seconds, loudness, pan = 0 }) {
  const source = audio.createBufferSource();
  source.buffer = noise;
  const filter = audio.createBiquadFilter();
  filter.type = type;
  filter.Q.value = 2;
  filter.frequency.setValueAtTime(from, at);
  filter.frequency.exponentialRampToValueAtTime(to, at + seconds);
  const level = gain(0);
  level.gain.setValueAtTime(loudness, at);
  level.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
  const side = audio.createStereoPanner();
  side.pan.value = pan;
  source.connect(filter).connect(level).connect(side);
  side.connect(out);
  side.connect(room);
  source.start(at, Math.random() * 2, seconds);
}

export const sound = {
  /** A browser gives sound only after a touch, so this is called with each. */
  wake() {
    if (!audio) start();
    if (!isMuted) void audio.resume();
  },
  toggle() {
    isMuted = !isMuted;
    if (audio) void (isMuted ? audio.suspend() : audio.resume());
    return !isMuted;
  },
  /** A drop hits a thing in `late` seconds. `rim` means it hit the edge. */
  ring({ voice }, note, { late, loudness, pan, rim }) {
    if (audio?.state !== "running") return;
    const at = audio.currentTime + late;
    const side = audio.createStereoPanner();
    side.pan.value = pan;
    side.connect(out);
    side.connect(room);
    for (const [times, partial, seconds] of VOICES[voice]) {
      const tone = audio.createOscillator();
      const base = hertz(rim ? note + 12 : note) * times;
      // Water gives way under the drop, which bends the tone a little.
      tone.frequency.setValueAtTime(base * (rim ? 1 : 1.035), at);
      tone.frequency.exponentialRampToValueAtTime(base, at + 0.05);
      const level = gain(0, side);
      level.gain.setValueAtTime(0, at);
      level.gain.linearRampToValueAtTime(partial * loudness * 0.26, at + 0.003);
      level.gain.exponentialRampToValueAtTime(0.0001, at + seconds * 1.6);
      tone.connect(level);
      tone.start(at);
      tone.stop(at + seconds * 1.7);
    }
    burst(at, { type: "bandpass", from: 3800, to: 1500, seconds: 0.03, loudness: 0.07 * loudness, pan });
  },
  /** A drop that nobody caught. */
  splash(late, pan) {
    if (audio?.state !== "running") return;
    burst(audio.currentTime + late, { type: "lowpass", from: 900, to: 260, seconds: 0.07, loudness: 0.1, pan });
  },
  pour(pan, howMuch) {
    if (audio?.state !== "running") return;
    burst(audio.currentTime, { type: "bandpass", from: 500, to: 1900, seconds: 0.35 + howMuch * 0.7, loudness: 0.3 * howMuch, pan });
  },
  /** How many leaks are caught, and whether all of them are. */
  fill(caught, isWhole) {
    if (!audio) return;
    pad.forEach((level, i) => level.gain.setTargetAtTime(i < caught ? (isWhole ? 0.022 : 0.011) : 0, audio.currentTime, 1.8));
  },
};
document.addEventListener("visibilitychange", () => audio && !isMuted && void (document.hidden ? audio.suspend() : audio.resume()));
