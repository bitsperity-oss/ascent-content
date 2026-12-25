// Hands on skins, on wood and on each other. Every blow is worked out once and then only played.
const TAU = Math.PI * 2;
const RATE = 32000;

/** A round skin: its overtones are no whole multiples, that is why a drum is a drum and not a string. */
function skin({ note, long, drop = 0.12, slap = 0.3, bright = 1800, body = 1, seconds = long * 3.4 }) {
  const f0 = 440 * 2 ** ((note - 69) / 12);
  const data = new Float32Array(Math.ceil(seconds * RATE));
  const modes = [[1, 1, 1], [1.59, 0.42, 0.62], [2.14, 0.26, 0.42], [2.3, 0.18, 0.36], [2.65, 0.14, 0.28], [2.92, 0.1, 0.24], [3.6, 0.07, 0.18]];
  modes.forEach(([times, loud, rings], k) => {
    let phase = 0;
    for (let i = 0; i < data.length; i++) {
      const t = i / RATE;
      phase += (TAU * f0 * times * (1 + drop * Math.exp(-t * 38))) / RATE;
      data[i] += Math.sin(phase + k) * loud * (k ? 1 : body) * Math.exp(-t / (long * rings)) * Math.min(1, t * 900);
    }
  });
  rub(data, { loud: slap, at: bright, wide: 0.9, long: 0.012 });
  return tidy(data);
}
/** Noise through one hollow, laid over what is there. */
function rub(data, { loud, at, wide, long, from = 0, attack = 0.0006 }) {
  const w = (TAU * at) / RATE;
  const alpha = Math.sin(w) * wide * 0.5;
  const [b0, a1, a2] = [alpha / (1 + alpha), (-2 * Math.cos(w)) / (1 + alpha), (1 - alpha) / (1 + alpha)];
  let [x1, x2, y1, y2] = [0, 0, 0, 0];
  for (let i = Math.floor(from * RATE); i < data.length; i++) {
    const t = i / RATE - from;
    const x = (Math.random() * 2 - 1) * Math.exp(-t / long) * Math.min(1, t / attack);
    const y = b0 * (x - x2) - a1 * y1 - a2 * y2;
    [x2, x1, y2, y1] = [x1, x, y1, y];
    data[i] += y * loud * 4;
  }
}
function tidy(data) {
  const most = data.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
  const end = data.length;
  for (let i = 0; i < end; i++) data[i] = (data[i] / most) * Math.min(1, (end - i) / 300);
  return data;
}
const wood = (note, long) => {
  const data = new Float32Array(Math.ceil(0.22 * RATE));
  const f = 440 * 2 ** ((note - 69) / 12);
  for (let i = 0; i < data.length; i++) {
    const t = i / RATE;
    data[i] = Math.sin(TAU * f * t) * Math.exp(-t / long) + 0.4 * Math.sin(TAU * f * 2.71 * t) * Math.exp(-t / (long * 0.4));
    data[i] *= Math.min(1, t * 2500);
  }
  rub(data, { loud: 0.22, at: 2600, wide: 1.2, long: 0.004 });
  return tidy(data);
};
const claps = (seed) => {
  const data = new Float32Array(Math.ceil(0.3 * RATE));
  for (let k = 0; k < 6; k++) rub(data, { loud: 0.5 + ((k * seed) % 3) * 0.2, at: 950 + ((k * 7 + seed * 5) % 6) * 210, wide: 0.9, long: 0.011 + (k % 3) * 0.004, from: ((k * 5 + seed * 3) % 7) * 0.0032 });
  rub(data, { loud: 0.12, at: 1300, wide: 1.4, long: 0.05, from: 0.012 });
  return tidy(data);
};
const seeds = (long) => {
  const data = new Float32Array(Math.ceil(0.16 * RATE));
  rub(data, { loud: 1, at: 7200, wide: 0.9, long, attack: 0.012 });
  return tidy(data);
};
/** A paper shutter that falls to: a soft blow with a flutter. */
const flap = () => {
  const data = new Float32Array(Math.ceil(0.18 * RATE));
  rub(data, { loud: 0.8, at: 520, wide: 1.6, long: 0.03, attack: 0.002 });
  rub(data, { loud: 0.35, at: 2300, wide: 1.4, long: 0.012, from: 0.002 });
  rub(data, { loud: 0.2, at: 1500, wide: 1.4, long: 0.016, from: 0.045 });
  return tidy(data);
};

/** D2, A2, D3, A3, D4: the drums stand in the key of the song. */
export const makeDrums = () => ({
  rate: RATE,
  deep: skin({ note: 38, long: 0.3, drop: 0.55, slap: 0.16, bright: 700, body: 1.5, seconds: 0.9 }),
  low: skin({ note: 45, long: 0.2, drop: 0.25, slap: 0.2, bright: 900, body: 1.2 }),
  mid: skin({ note: 50, long: 0.17, slap: 0.26, bright: 1300 }),
  high: skin({ note: 57, long: 0.12, slap: 0.34, bright: 1900 }),
  slap: skin({ note: 62, long: 0.045, slap: 0.95, bright: 2100, body: 0.6, seconds: 0.22 }),
  wood: wood(81, 0.03),
  clap: claps(1),
  clap2: claps(2),
  seeds: seeds(0.028),
  flap: flap(),
});
