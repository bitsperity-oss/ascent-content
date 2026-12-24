// A quake is a blow you feel more than hear: a deep push from below, and the porcelain that rings after it.
const hertz = (note) => 440 * 2 ** ((note - 69) / 12);
const SCALE = [0, 2, 3, 7, 8]; // hirajoshi, over D
let audio;
let out;
let hall;
let noise;
let swell;
let isMuted = false;

const gain = (value, to) => {
  const node = new GainNode(audio, { gain: value });
  if (to) node.connect(to);
  return node;
};

function start() {
  audio = new AudioContext();
  const last = new DynamicsCompressorNode(audio, { threshold: -14, ratio: 6 });
  last.connect(audio.destination);
  out = gain(isMuted ? 0 : 0.9, last);
  const long = Math.round(audio.sampleRate * 3.2);
  const echo = audio.createBuffer(2, long, audio.sampleRate);
  noise = audio.createBuffer(1, long, audio.sampleRate);
  for (const data of [echo.getChannelData(0), echo.getChannelData(1)]) for (let i = 0; i < long; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / long) ** 4;
  const loose = noise.getChannelData(0);
  let brown = 0;
  for (let i = 0; i < long; i++) loose[i] = brown = (brown + (Math.random() * 2 - 1) * 0.06) / 1.004;
  const room = new ConvolverNode(audio, { buffer: echo });
  room.connect(gain(0.32, out));
  hall = gain(1, room);

  // The Earth hums. It really does, only far lower.
  for (const [note, loud] of [[26, 0.10], [38, 0.045], [45, 0.02]]) {
    const level = gain(loud, out);
    const slow = new OscillatorNode(audio, { frequency: 0.05 + note / 900 });
    slow.connect(gain(loud * 0.5, level.gain));
    slow.start();
    for (const detune of [-5, 5]) {
      const tone = new OscillatorNode(audio, { type: "triangle", frequency: hertz(note), detune });
      tone.connect(level);
      tone.start();
    }
  }
  const roll = new AudioBufferSourceNode(audio, { buffer: noise, loop: true });
  const low = new BiquadFilterNode(audio, { type: "lowpass", frequency: 90 });
  swell = { level: gain(0, out), low };
  roll.connect(low).connect(swell.level);
  roll.start();
}

function ring(note, loud, pan, seconds, late = 0) {
  const now = audio.currentTime + late;
  const place = new StereoPannerNode(audio, { pan });
  place.connect(out);
  place.connect(hall);
  for (const [times, share, last] of [[1, 1, 1], [2.76, 0.42, 0.55], [5.4, 0.2, 0.3], [8.93, 0.08, 0.16]]) {
    if (hertz(note) * times > 15000) continue;
    const level = gain(0, place);
    level.gain.setValueAtTime(0, now);
    level.gain.linearRampToValueAtTime(loud * share, now + 0.002);
    level.gain.exponentialRampToValueAtTime(0.00005, now + seconds * last);
    const tone = new OscillatorNode(audio, { frequency: hertz(note) * times });
    tone.connect(level);
    tone.start(now);
    tone.stop(now + seconds * last);
  }
}
const noteOf = (k, low) => low + 12 * Math.floor(k / 5) + SCALE[((k % 5) + 5) % 5];

export const sound = {
  wake() {
    if (!audio) start();
    if (audio.state !== "running" && !document.hidden) void audio.resume();
  },
  toggle() {
    isMuted = !isMuted;
    out?.gain.setTargetAtTime(isMuted ? 0 : 0.9, audio.currentTime, 0.06);
    return !isMuted;
  },
  /** The stronger, the lower and longer; the deeper below the ground, the darker the ring. */
  quake(size, depth, pan) {
    if (!audio) return;
    const force = Math.min(1, Math.max(0, size - 0.5) / 6);
    const now = audio.currentTime;
    if (size > 2.2) {
      const push = gain(0, out);
      push.gain.setValueAtTime(0, now);
      push.gain.linearRampToValueAtTime(0.18 + force * 0.9, now + 0.012);
      push.gain.exponentialRampToValueAtTime(0.0001, now + 0.25 + force * 1.3);
      const tone = new OscillatorNode(audio, { frequency: 95 - force * 30 });
      tone.frequency.exponentialRampToValueAtTime(32, now + 0.3 + force * 0.6);
      tone.connect(push);
      tone.start(now);
      tone.stop(now + 1.8);
    }
    if (size > 4.2) {
      const grit = new AudioBufferSourceNode(audio, { buffer: noise });
      const level = gain(0, hall);
      level.connect(out);
      level.gain.setValueAtTime(force * 0.9, now);
      level.gain.exponentialRampToValueAtTime(0.0001, now + 0.6 + force * 1.6);
      grit.connect(new BiquadFilterNode(audio, { type: "lowpass", frequency: 240 })).connect(level);
      grit.start(now, Math.random(), 2.2);
    }
    ring(noteOf(Math.round((1 - force) * 11 - Math.min(depth, 500) / 120), 62), 0.02 + force * 0.09, pan, 0.4 + force * 2.4, 0.004);
  },
  /** A finger on the porcelain. */
  tap(k, pan, isGold) {
    if (audio) ring(noteOf(k, isGold ? 50 : 74), isGold ? 0.10 : 0.05, pan, isGold ? 3.2 : 0.7);
  },
  /** The years fall like rain, and get a voice on the way. */
  years(k) {
    if (!audio) return;
    swell.level.gain.setTargetAtTime(k > 0 && k < 1 ? 0.25 + k * 0.9 : 0, audio.currentTime, k < 1 ? 0.3 : 1.2);
    swell.low.frequency.setTargetAtTime(70 + k * 260, audio.currentTime, 0.2);
  },
  year(i, pan) {
    if (audio) ring(noteOf(Math.floor((i / 56) * 14) + (i % 3), 50), 0.05, pan, 1.6);
  },
  end() {
    if (!audio) return;
    [38, 50, 57, 62, 65, 69, 74, 81].forEach((note, i) => ring(note, 0.09, (i % 2 ? 1 : -1) * i * 0.08, 6, i * 0.16));
  },
};
document.addEventListener("visibilitychange", () => audio && void (document.hidden ? audio.suspend() : audio.resume()));
