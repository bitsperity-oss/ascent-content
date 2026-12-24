// Wind, wings and a low string. Nothing is recorded.
let audio;
let out;
let parts;
let isOn = true;

function hiss(seconds = 3) {
  const buffer = audio.createBuffer(1, audio.sampleRate * seconds, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

function layer(noise, type, frequency, q) {
  const source = audio.createBufferSource();
  source.buffer = noise;
  source.loop = true;
  const filter = audio.createBiquadFilter();
  Object.assign(filter, { type });
  filter.frequency.value = frequency;
  filter.Q.value = q;
  const gain = audio.createGain();
  gain.gain.value = 0;
  source.connect(filter).connect(gain).connect(out);
  source.start(0, Math.random() * 2);
  return { filter, gain };
}

function build() {
  audio = new (globalThis.AudioContext ?? globalThis.webkitAudioContext)();
  const soft = audio.createDynamicsCompressor();
  out = audio.createGain();
  out.gain.value = isOn ? 0.8 : 0;
  out.connect(soft).connect(audio.destination);
  const noise = hiss();
  const echo = audio.createConvolver();
  const room = audio.createBuffer(2, audio.sampleRate * 3.4, audio.sampleRate);
  for (const side of [0, 1]) {
    const data = room.getChannelData(side);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3.2);
  }
  echo.buffer = room;
  const wet = audio.createGain();
  wet.gain.value = 0.34;
  echo.connect(wet).connect(out);

  // The string: open fifths that change with the evening.
  const bow = audio.createGain();
  bow.gain.value = 0;
  const dark = audio.createBiquadFilter();
  dark.type = "lowpass";
  dark.frequency.value = 420;
  dark.connect(bow);
  bow.connect(out);
  bow.connect(echo);
  const strings = [0, 0, 7, 12, 15].map((step, i) => {
    const tone = audio.createOscillator();
    tone.type = "sawtooth";
    tone.frequency.value = 55 * 2 ** (step / 12);
    tone.detune.value = [-6, 6, 3, -4, 5][i];
    const part = audio.createGain();
    part.gain.value = [0.16, 0.16, 0.09, 0.05, 0.03][i];
    tone.connect(part).connect(dark);
    tone.start();
    return { tone, step };
  });
  parts = {
    noise,
    echo,
    dark,
    bow,
    strings,
    wind: layer(noise, "bandpass", 420, 0.7),
    rush: layer(noise, "highpass", 2600, 0.4),
    wings: layer(noise, "bandpass", 1500, 0.9),
  };
}

export function wake() {
  if (!audio) build();
  if (audio.state !== "running" && !document.hidden) audio.resume();
}
export function setOn(value) {
  isOn = value;
  if (audio) out.gain.setTargetAtTime(isOn ? 0.8 : 0, audio.currentTime, 0.1);
}
document.addEventListener("visibilitychange", () => {
  if (audio) document.hidden ? audio.suspend() : audio.resume();
});

const CHORDS = { hunt: [0, 0, 7, 12, 15], giant: [-4, -4, 3, 8, 15], pour: [-7, -7, 0, 9, 12], sleep: [0, 0, 7, 12, 16] };
/** `speed` of the falcon from 0 to 1, `close` how near the flock is, `chatter` of the sleeping birds. */
export function sound({ speed, close, act, isFolded, chatter }) {
  if (!audio) return;
  const now = audio.currentTime;
  const to = (param, value, slow = 0.12) => param.setTargetAtTime(value, now, slow);
  to(parts.wind.gain.gain, 0.05 + speed * 0.26);
  to(parts.wind.filter.frequency, 260 + speed * 900);
  to(parts.rush.gain.gain, isFolded ? speed * 0.05 : speed * 0.012);
  to(parts.wings.gain.gain, close * close * 0.40);
  to(parts.wings.filter.frequency, 900 + close * 1500);
  to(parts.bow.gain, act === "sleep" ? 0.16 : 0.13 + speed * 0.12, 0.8);
  to(parts.dark.frequency, 260 + speed * 520 + (act === "giant" ? 260 : 0), 0.6);
  for (const [i, { tone }] of parts.strings.entries()) to(tone.frequency, 55 * 2 ** (CHORDS[act][i] / 12), 0.7);
  if (Math.random() < chatter * 0.35) chirp(chatter);
}

function puff({ from, to, seconds, loud, q = 0.8, type = "bandpass" }) {
  if (!audio) return;
  const now = audio.currentTime;
  const source = audio.createBufferSource();
  source.buffer = parts.noise;
  const filter = audio.createBiquadFilter();
  filter.type = type;
  filter.Q.value = q;
  filter.frequency.setValueAtTime(from, now);
  filter.frequency.exponentialRampToValueAtTime(to, now + seconds);
  const gain = audio.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(loud, now + seconds * 0.35);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + seconds);
  source.connect(filter).connect(gain);
  gain.connect(out);
  gain.connect(parts.echo);
  source.start(now, Math.random() * 1.4, seconds);
}
/** A flock gives way, all at once. */
export const burst = () => {
  puff({ from: 380, to: 3400, seconds: 0.9, loud: 0.75 });
  puff({ from: 2600, to: 240, seconds: 1.5, loud: 0.5, q: 0.5 });
};
export const beatOne = (loud) => puff({ from: 34 + loud * 40, to: 26, seconds: 1.0, loud: loud * 1.6, q: 1.2, type: "lowpass" });
export const flap = () => puff({ from: 240, to: 130, seconds: 0.22, loud: 0.10 });

function chirp(loud) {
  const now = audio.currentTime;
  const tone = audio.createOscillator();
  const gain = audio.createGain();
  const high = 2300 + Math.random() * 2600;
  const long = 0.05 + Math.random() * 0.16;
  tone.frequency.setValueAtTime(high, now);
  tone.frequency.exponentialRampToValueAtTime(high * (0.6 + Math.random() * 0.9), now + long);
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.010 * loud * (0.3 + Math.random()), now + 0.012);
  gain.gain.linearRampToValueAtTime(0, now + long);
  tone.connect(gain);
  gain.connect(out);
  gain.connect(parts.echo);
  tone.start(now);
  tone.stop(now + long + 0.02);
}
