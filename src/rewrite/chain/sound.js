// Stone, iron and air, made of noise and a few low tones.
let audio;
let out;
let parts;
let isOn = true;

function build() {
  audio = new (globalThis.AudioContext ?? globalThis.webkitAudioContext)();
  out = audio.createGain();
  out.gain.value = isOn ? 0.85 : 0;
  const soft = audio.createDynamicsCompressor();
  out.connect(soft).connect(audio.destination);
  const noise = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const room = audio.createBuffer(2, audio.sampleRate * 4.5, audio.sampleRate);
  for (const side of [0, 1]) {
    const tail = room.getChannelData(side);
    let low = 0;
    for (let i = 0; i < tail.length; i++) {
      low += (Math.random() * 2 - 1 - low) * 0.35;
      tail[i] = low * Math.pow(1 - i / tail.length, 2.6);
    }
  }
  const hall = audio.createConvolver();
  hall.buffer = room;
  const wet = audio.createGain();
  wet.gain.value = 0.9;
  hall.connect(wet).connect(out);
  const layer = (type, frequency, q) => {
    const source = audio.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = audio.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = audio.createGain();
    gain.gain.value = 0;
    source.connect(filter).connect(gain).connect(out);
    gain.connect(hall);
    source.start();
    return { filter, gain };
  };
  const hum = audio.createGain();
  hum.gain.value = 0;
  hum.connect(out);
  hum.connect(hall);
  const tones = [41.2, 61.7, 82.6, 123.5].map((frequency, i) => {
    const tone = audio.createOscillator();
    tone.type = i ? "sine" : "triangle";
    tone.frequency.value = frequency;
    const part = audio.createGain();
    part.gain.value = [0.5, 0.22, 0.12, 0.05][i];
    tone.connect(part).connect(hum);
    tone.start();
    return tone;
  });
  parts = { noise, hall, hum, tones, air: layer("bandpass", 300, 0.5), grind: layer("bandpass", 190, 2.2), fire: layer("bandpass", 1300, 0.8) };
}
export function wake() {
  if (!audio) build();
  if (audio.state !== "running" && !document.hidden) audio.resume();
}
export function setOn(value) {
  isOn = value;
  if (audio) out.gain.setTargetAtTime(isOn ? 0.85 : 0, audio.currentTime, 0.1);
}
document.addEventListener("visibilitychange", () => {
  if (audio) document.hidden ? audio.suspend() : audio.resume();
});

export function sound({ grind, fire, wind, high }) {
  if (!audio) return;
  const to = (param, value) => param.setTargetAtTime(value, audio.currentTime, 0.08);
  to(parts.grind.gain.gain, Math.min(1.4, grind));
  to(parts.fire.gain.gain, fire * 0.10);
  to(parts.air.gain.gain, 0.02 + wind * 0.5);
  to(parts.air.filter.frequency, 240 + wind * 900);
  to(parts.hum.gain, 0.10 + fire * 0.16 + high * 0.05);
  parts.tones.forEach((tone, i) => to(tone.frequency, [41.2, 61.7, 82.6, 123.5][i] * (1 + fire * 0.06)));
}
function hit({ from, to, seconds, loud, hiss = 0, cut = 900, far = 1 }) {
  if (!audio) return;
  const now = audio.currentTime;
  const gain = audio.createGain();
  gain.gain.setValueAtTime(loud, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + seconds);
  gain.connect(out);
  const send = audio.createGain();
  send.gain.value = far;
  gain.connect(send).connect(parts.hall);
  const tone = audio.createOscillator();
  tone.frequency.setValueAtTime(from, now);
  tone.frequency.exponentialRampToValueAtTime(to, now + seconds * 0.6);
  tone.connect(gain);
  tone.start(now);
  tone.stop(now + seconds);
  if (hiss) {
    const source = audio.createBufferSource();
    source.buffer = parts.noise;
    const filter = audio.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = cut;
    const part = audio.createGain();
    part.gain.setValueAtTime(hiss, now);
    part.gain.exponentialRampToValueAtTime(0.0001, now + seconds * 0.5);
    source.connect(filter).connect(part).connect(gain);
    source.start(now, Math.random(), seconds);
  }
}
/** A block lands, on every tower. */
export const thud = (near) => hit({ from: 74, to: 29, seconds: 1.7, loud: 0.35 + near * 0.6, hiss: 1.2, cut: 320 + near * 500, far: 1.5 });
export const crack = (k) => hit({ from: 210 + k * 260, to: 60 + k * 60, seconds: 0.20, loud: 0.34, hiss: 2.4, cut: 2600, far: 0.5 });
export const snap = (k) => hit({ from: 330 - k * 120, to: 160, seconds: 0.12, loud: 0.20, hiss: 1.4, cut: 3600, far: 0.4 });
export const free = () => hit({ from: 130, to: 32, seconds: 1.1, loud: 0.8, hiss: 2, cut: 1400 });
export function home() {
  hit({ from: 96, to: 41, seconds: 2.6, loud: 1, hiss: 2, cut: 1800, far: 1.4 });
  [164.8, 246.9, 329.6, 415.3].forEach((from, i) => setTimeout(() => hit({ from, to: from, seconds: 4.2, loud: 0.11, far: 1.2 }), 120 + i * 90));
}
/** One hammer blow of the forge. */
export const strike = () => hit({ from: 900 + Math.random() * 500, to: 620, seconds: 0.09, loud: 0.05, hiss: 1.5, cut: 7000, far: 0.5 });
