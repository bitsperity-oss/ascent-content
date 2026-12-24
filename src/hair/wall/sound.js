// Every light sings as high as it stands. Two in the same place are one voice.
const hertz = (note) => 440 * 2 ** ((note - 69) / 12);
export const VOICES = 7;
let audio;
let out;
let voices = [];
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
  out = gain(0.85, last);
  const length = audio.sampleRate * 4;
  const echo = audio.createBuffer(2, length, audio.sampleRate);
  for (const k of [0, 1]) for (let i = 0; i < length; i++) echo.getChannelData(k)[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3.2;
  const hall = audio.createConvolver();
  hall.buffer = echo;
  hall.connect(gain(0.7, out));
  voices = Array.from({ length: VOICES }, () => {
    const tone = audio.createOscillator();
    tone.type = "triangle";
    const over = audio.createOscillator();
    over.type = "sine";
    const soft = audio.createBiquadFilter();
    soft.type = "lowpass";
    soft.frequency.value = 1500;
    const level = gain(0);
    const side = audio.createStereoPanner();
    tone.connect(soft);
    over.connect(gain(0.22, soft));
    soft.connect(level).connect(side);
    side.connect(gain(0.5, out));
    side.connect(hall);
    tone.start();
    over.start();
    return { tone, over, soft, level: level.gain, pan: side.pan };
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
  /** `lights` are { x, y, speed } of up to VOICES lights. */
  sing(lights, loudness) {
    if (!isOn()) return;
    const at = audio.currentTime;
    voices.forEach(({ tone, over, soft, level, pan }, i) => {
      const one = lights[i];
      if (!one) return void level.setTargetAtTime(0, at, 0.12);
      const pitch = hertz(57 + one.y * 9.5);
      tone.frequency.setTargetAtTime(pitch, at, 0.018);
      over.frequency.setTargetAtTime(pitch * 3, at, 0.018);
      soft.frequency.setTargetAtTime(500 + one.speed * 330, at, 0.04);
      level.setTargetAtTime((loudness * Math.min(1, 0.12 + one.speed / 7) * 0.2) / Math.sqrt(lights.length), at, 0.04);
      pan.setTargetAtTime(Math.max(-0.8, Math.min(0.8, one.x * 0.4)), at, 0.04);
    });
  },
  /** The catch opens, the shutter closes. */
  click(low = false) {
    if (!isOn()) return;
    const at = audio.currentTime;
    for (const [late, from] of low ? [[0, 900], [0.09, 600]] : [[0, 2100]]) {
      const tone = audio.createOscillator();
      tone.type = "square";
      tone.frequency.setValueAtTime(from, at + late);
      tone.frequency.exponentialRampToValueAtTime(from / 9, at + late + 0.03);
      const level = gain(0, out);
      level.gain.setValueAtTime(0.09, at + late);
      level.gain.exponentialRampToValueAtTime(0.0001, at + late + 0.05);
      tone.connect(level);
      tone.start(at + late);
      tone.stop(at + late + 0.06);
    }
  },
};
document.addEventListener("visibilitychange", () => audio && !isMuted && void (document.hidden ? audio.suspend() : audio.resume()));
