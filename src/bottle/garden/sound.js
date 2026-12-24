// Glass, drops, birds in the morning and crickets at night. All of it is made here.
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const hertz = (note) => 440 * 2 ** ((note - 69) / 12);
let audio;
let out;
let room;
let air;
let isMuted = false;
let nightly = 0;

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
  out = gain(0.8, last);
  const length = audio.sampleRate * 2.6;
  const echo = audio.createBuffer(2, length, audio.sampleRate);
  for (const data of [echo.getChannelData(0), echo.getChannelData(1)]) for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 4;
  const hall = audio.createConvolver();
  hall.buffer = echo;
  hall.connect(gain(0.5, out));
  room = gain(1, hall);
  const wind = audio.createBufferSource();
  wind.buffer = echo;
  wind.loop = true;
  const low = audio.createBiquadFilter();
  low.type = "lowpass";
  low.frequency.value = 380;
  air = gain(0.05, out);
  wind.connect(low).connect(air);
  wind.start();
  setTimeout(call, 1500);
}
function tone({ from, to = from, seconds, loudness, late = 0, attack = 0.004, type = "sine", pan = 0, wet = 1 }) {
  const at = audio.currentTime + late;
  const one = audio.createOscillator();
  one.type = type;
  one.frequency.setValueAtTime(from, at);
  one.frequency.exponentialRampToValueAtTime(to, at + seconds);
  const level = gain(0);
  level.gain.setValueAtTime(0, at);
  level.gain.linearRampToValueAtTime(loudness, at + attack);
  level.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
  const side = audio.createStereoPanner();
  side.pan.value = pan;
  one.connect(level).connect(side);
  side.connect(out);
  side.connect(gain(wet, room));
  one.start(at);
  one.stop(at + seconds + 0.05);
}
/** A bird by day, a cricket by night, never quite the same and never on time. */
function call() {
  if (audio.state === "running") {
    const pan = Math.random() * 1.6 - 0.8;
    if (nightly > 0.6) for (let i = 0; i < 9; i++) tone({ from: 4300, seconds: 0.028, loudness: 0.011, late: i * 0.043, pan, wet: 0.3 });
    else if (nightly < 0.3) {
      const base = 2300 + Math.random() * 1500;
      const many = 2 + Math.floor(Math.random() * 5);
      for (let i = 0; i < many; i++) tone({ from: base * (1 + 0.24 * Math.random()), to: base * (0.8 + 0.3 * Math.random()), seconds: 0.08 + Math.random() * 0.08, loudness: 0.016, late: i * 0.13, attack: 0.02, pan, wet: 1.6 });
    }
  }
  setTimeout(call, nightly > 0.6 ? 900 + Math.random() * 500 : 1800 + Math.random() * 4800);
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
  /** A finger against the glass. The fuller the bottle the lower it rings. */
  ting(pan, full) {
    if (!isOn()) return;
    const base = 1250 - full * 330;
    for (const [times, loudness, seconds] of [[1, 0.09, 1.3], [2.71, 0.035, 0.7], [5.2, 0.014, 0.3]]) tone({ from: base * times, seconds, loudness, pan });
  },
  drop(pan) {
    if (isOn()) tone({ from: 520 + Math.random() * 240, to: 1150, seconds: 0.09, loudness: 0.06, pan });
  },
  /** A new leaf. */
  leaf(height) {
    if (!isOn()) return;
    const note = hertz(62 + SCALE[Math.floor(height * (SCALE.length - 1))]);
    tone({ from: note, seconds: 1.5, loudness: 0.034, attack: 0.01 });
    tone({ from: note * 3, seconds: 0.4, loudness: 0.007, attack: 0.004 });
  },
  chord(notes) {
    if (isOn()) notes.forEach((note, i) => tone({ from: hertz(note), seconds: 6, loudness: 0.032, late: i * 0.13, attack: 0.5, type: "triangle" }));
  },
  night(value) {
    nightly = value;
  },
};
document.addEventListener("visibilitychange", () => audio && !isMuted && void (document.hidden ? audio.suspend() : audio.resume()));
