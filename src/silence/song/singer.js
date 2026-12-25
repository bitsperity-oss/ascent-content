// A singer, made of nothing but arithmetic: vocal folds (a sum of overtones), a mouth (five hollows that move from vowel to vowel),
// breath, slides from note to note, and all the small things a throat does without being asked.
//
// Overtones are added up one by one instead of filtering a sharp wave: nothing can alias, and each one stands exactly where it belongs.

/** The hollows of a grown man's mouth in hertz. `size` of a singer moves them: 1.17 for a woman, 1.36 for a child. */
const VOWELS = {
  a: [740, 1150, 2480], o: [530, 960, 2480], u: [370, 1080, 2350], e: [450, 1880, 2520], i: [300, 2180, 2950], ø: [420, 1420, 2250], m: [260, 900, 2150],
};
/** What the tongue and the lips do before a vowel: hollows, how loud, how long before the note and after it. */
const ONSETS = {
  l: { at: [340, 1080, 2650], loud: 0.42, before: 0.055, after: 0.045 },
  n: { at: [270, 1450, 2350], loud: 0.3, before: 0.06, after: 0.035 },
  m: { at: [250, 950, 2150], loud: 0.28, before: 0.065, after: 0.035 },
  y: { at: [280, 2150, 2900], loud: 0.62, before: 0.05, after: 0.085 },
  w: { at: [300, 640, 2250], loud: 0.5, before: 0.055, after: 0.08 },
  d: { at: [270, 1650, 2550], loud: 0.02, before: 0.035, after: 0.012 },
};
const P = 1 / 200; // seconds between two looks at the throat
const smooth = (t) => (t = Math.min(1, Math.max(0, t))) * t * (3 - 2 * t);
const luck = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/**
 * notes: [seconds, long, note, syllable, loud?] in order. seconds: how long the piece is; what rings longer is laid over its beginning when `loops`.
 * who: { size, soft, shake, depth, breath, late, off, seed, slide, bright }
 */
export function sing(notes, { rate = 24000, seconds, loops = true, tail = 1, who = {} }) {
  const { size = 1, soft = 0.4, shake = 5.4, depth = 0.32, breath = 0.05, late = 0, off = 0, seed = 1, slide = 0.6, bright = 0.5, top = 5600, attack = 0.075, release = 0.16, inhale = 0.5 } = who;
  const random = luck(seed * 7919 + 13);
  const total = seconds + tail;
  const frames = Math.ceil(total / P) + 2;
  const sung = notes.map(([t, long, note, syllable, loud = 0.8]) => {
    const [, onset, vowel, coda] = /^([lnmywdh]?)([aoueiøm])(m?)$/.exec(syllable) ?? [undefined, "", "a", ""];
    const t0 = Math.max(0.02, t + late + (random() - 0.5) * 0.016);
    return { t: t0, end: t + long + late + (random() - 0.5) * 0.02, note: note + off + (random() - 0.5) * 0.05, onset, vowel, coda, loud: loud * (0.95 + random() * 0.1), long };
  });
  // A phrase is what goes on one breath.
  sung.forEach((one, i) => {
    one.isFirst = i === 0 || one.t - sung[i - 1].end > 0.045;
    one.isLast = i === sung.length - 1 || sung[i + 1].t - one.end > 0.045;
    if (!one.isLast) one.end = sung[i + 1].t;
  });

  const [pitch, level, air] = [0, 1, 2].map(() => new Float32Array(frames));
  const hollow = [0, 1, 2].map(() => new Float32Array(frames));
  const open = new Float32Array(frames); // how much of the loudness comes from pressing, which makes the voice brighter
  let [x, v, turn, wander, tremble, uneasy] = [sung[0]?.note ?? 60, 0, 0, 0, 0, 0];
  let k = 0;
  const now = VOWELS[sung[0]?.vowel ?? "a"].slice();
  for (let i = 0; i < frames; i++) {
    const t = i * P;
    while (k < sung.length - 1 && t >= sung[k + 1].t - (sung[k + 1].isFirst ? 0.12 : ONSETS[sung[k + 1].onset]?.before ?? 0)) k++;
    const one = sung[k];
    if (!one) break;
    const next = sung[k + 1];
    const since = t - one.t;
    // The pitch is a weight on a spring: it sets off a little early, arrives on the beat and goes a hair too far.
    const target = next && !one.isLast && t > next.t - 0.055 ? next.note : one.note;
    if (one.isFirst && since < -0.1) [x, v] = [one.note - slide * (0.8 + random() * 0.5), 0];
    if (since > -0.07 || !one.isFirst) {
      v += ((target - x) * 1250 - v * 50) * P;
      x += v * P;
    }
    wander += (random() - 0.5) * 0.016 - wander * 0.012;
    tremble += ((random() - 0.5) * 0.1 - tremble) * 0.3;
    uneasy += (random() - 0.5) * 0.05 - uneasy * 0.02;
    turn += (shake + uneasy * 1.6 + 0.35 * smooth(since / 1.6)) * P * 2 * Math.PI;
    const isLong = one.end - one.t > 0.5;
    const swing = isLong ? depth * smooth((since - 0.3) / 0.55) * (1 - 0.5 * smooth((t - one.end + 0.12) / 0.12)) : depth * 0.06;
    const flutter = 0.02 * (Math.sin(t * 79.8 + seed) + Math.sin(t * 44.6 + seed * 2) + Math.sin(t * 29.5 + seed * 3));
    pitch[i] = x + wander + tremble + flutter + swing * Math.sin(turn);

    // Loudness: the breath sets in, swells a little on long notes and runs out.
    const span = one.end - one.t;
    let loud = one.loud * (1 + (isLong ? 0.16 * Math.sin(Math.PI * Math.min(1, Math.max(0, since / span)) ** 0.7) : 0));
    if (one.isFirst) loud *= smooth((since + attack * 0.6) / attack);
    if (one.isLast) loud *= 1 - smooth((t - one.end + release * 0.55) / release);
    else if (next) loud = loud + (next.loud - loud) * smooth((t - one.end + 0.05) / 0.05) * 0.5;
    const mouth = ONSETS[one.onset];
    let goal = VOWELS[one.vowel];
    let speed = 0.16;
    if (mouth && since > -mouth.before && since < mouth.after) {
      goal = mouth.at;
      speed = 0.42;
      const dip = smooth((since + mouth.before) / 0.03) * (1 - smooth((since - mouth.after * 0.2) / (mouth.after * 0.8 + 0.02)));
      loud *= 1 - (1 - mouth.loud) * dip;
    }
    if (one.coda && t > one.end - 0.16) {
      goal = VOWELS.m;
      loud *= 1 - 0.55 * smooth((t - one.end + 0.16) / 0.07);
    }
    if (one.vowel === "m") loud *= 0.5;
    for (let j = 0; j < 3; j++) hollow[j][i] = now[j] += (goal[j] - now[j]) * speed;
    level[i] = Math.max(0, loud) * (1 + wander * 0.7 + tremble * 0.5);
    open[i] = one.loud * (0.75 + 0.25 * smooth(since / 0.25));
    air[i] = breath * (1 + 1.2 * (one.isFirst ? 1 - smooth(since / 0.2) : 0) + 1.4 * (one.isLast ? smooth((t - one.end + 0.25) / 0.25) : 0));
  }

  const samples = Math.ceil(total * rate);
  const out = new Float32Array(samples);
  const step = Math.round(P * rate);
  const MOST = 160;
  let [re, im, reNext, imNext] = [0, 1, 2, 3].map(() => new Float64Array(MOST + 1));
  const widths = [78, 92, 125, 165, 230, 330, 420];
  const hollows = top > 6500 ? 7 : 5;
  /** What throat and mouth let through of every overtone, in size and in time. */
  const shape = (i, toRe, toIm) => {
    const f0 = 440 * 2 ** ((pitch[i] - 69) / 12);
    toRe.fill(0);
    toIm.fill(0);
    if (level[i] < 1e-5) return f0;
    const high = Math.min(rate * 0.46, top * (0.75 + 0.4 * open[i]));
    // High notes open the mouth: the first hollow never lies under the note itself.
    const F = [Math.max(hollow[0][i] * size, f0 * 1.06), hollow[1][i] * size, hollow[2][i] * size, 3250 * size, 3900 * size, 4850 * size, 5900 * size];
    F[1] = Math.max(F[1], F[0] * 1.25);
    const corner = (2300 + 6500 * bright) * (0.4 + open[i] * (1.1 - soft * 0.6));
    const count = Math.min(MOST, Math.floor(high / f0));
    for (let n = 1; n <= count; n++) {
      const f = n * f0;
      // The hollows above the fifth are not worked out one by one; together they lift the top a little.
      let a = (level[i] / n ** 0.92 / Math.sqrt(1 + (f / corner) ** 2)) * (1 + (f / 2600) ** 2);
      if (n === 1) a *= 1 + soft * 0.9;
      a *= 1 - smooth((f / high - 0.72) / 0.28);
      let [r, m] = [0, -a];
      for (let j = 0; j < hollows; j++) {
        const w = widths[j] * (0.85 + 0.35 * size) * (1 + air[i] * 2);
        const F2 = F[j] * F[j];
        // one hollow: F² / (F² - f² + i f w)
        const [p, q] = [F2 - f * f, f * w];
        const d = F2 / (p * p + q * q);
        [r, m] = [d * (r * p + m * q), d * (m * p - r * q)];
      }
      toRe[n] = r;
      toIm[n] = m;
    }
    return f0;
  };
  let phase = random() * 6;
  let f = shape(0, re, im);
  const noise = [0, 1, 2].map(() => [0, 0]);
  let quiet = 0;
  for (let i = 0; i + 1 < frames && (i + 1) * step <= samples; i++) {
    const fNext = shape(i + 1, reNext, imNext);
    if (level[i] < 1e-5 && level[i + 1] < 1e-5) {
      if (++quiet > 20) {
        phase += (f / rate) * step * 2 * Math.PI;
        [re, reNext, im, imNext, f] = [reNext, re, imNext, im, fNext];
        continue;
      }
    } else quiet = 0;
    let count = MOST;
    while (count > 0 && re[count] === 0 && im[count] === 0 && reNext[count] === 0 && imNext[count] === 0) count--;
    const puffs = [0, 1, 2].map((j) => {
      const w = [140, 190, 320][j] * size;
      const r = Math.exp((-Math.PI * w) / rate);
      return [2 * r * Math.cos((2 * Math.PI * hollow[j][i] * size) / rate), -r * r, (1 - r) * [1, 0.8, 1.1][j]];
    });
    for (let s = 0; s < step; s++) {
      const mix = s / step;
      phase += ((f + (fNext - f) * mix) / rate) * 2 * Math.PI;
      const [c, d] = [Math.cos(phase), Math.sin(phase)];
      let [c1, d1, c0, d0, y] = [c, d, 1, 0, 0];
      for (let n = 1; n <= count; n++) {
        y += (re[n] + (reNext[n] - re[n]) * mix) * c1 - (im[n] + (imNext[n] - im[n]) * mix) * d1;
        const c2 = 2 * c * c1 - c0;
        const d2 = 2 * c * d1 - d0;
        c0 = c1;
        d0 = d1;
        c1 = c2;
        d1 = d2;
      }
      // Breath comes in puffs, once for every opening of the folds.
      const puff = (random() * 2 - 1) * (level[i] + (level[i + 1] - level[i]) * mix) * air[i] * (0.55 + 0.45 * c) * 9;
      let hiss = 0;
      for (let j = 0; j < 3; j++) {
        const [z1, z2] = noise[j];
        const z = puff * puffs[j][2] + puffs[j][0] * z1 + puffs[j][1] * z2;
        noise[j][1] = z1;
        noise[j][0] = z;
        hiss += z;
      }
      out[i * step + s] = y + hiss;
    }
    [re, reNext, im, imNext, f] = [reNext, re, imNext, im, fNext];
  }

  // The breath one hears before a phrase.
  if (inhale) {
    for (const one of sung) {
      if (!one.isFirst) continue;
      const long = 0.34;
      const from = Math.floor((one.t - long - 0.1) * rate);
      if (from < 0) continue;
      let [z1, z2, w1, w2] = [0, 0, 0, 0];
      const r = Math.exp((-Math.PI * 700) / rate);
      for (let s = 0; s < long * rate; s++) {
        const q = s / (long * rate);
        const n = (random() * 2 - 1) * Math.sin(Math.PI * q ** 1.5) ** 2 * inhale * 0.035;
        const [g, h] = [2 * r * Math.cos((2 * Math.PI * (1150 + 350 * q) * size) / rate), 2 * r * Math.cos((2 * Math.PI * 2500 * size) / rate)];
        const z = n + g * z1 - r * r * z2;
        z2 = z1; z1 = z;
        const w = n * 0.6 + h * w1 - r * r * w2;
        w2 = w1; w1 = w;
        if (from + s < samples) out[from + s] += (z + w) * 0.55;
      }
    }
  }

  if (!loops) return out;
  const whole = Math.round(seconds * rate);
  const loop = out.slice(0, whole);
  for (let s = whole; s < samples; s++) loop[s - whole] += out[s];
  return loop;
}

/** Brings a voice to an even loudness, measured only where it sings. */
export function even(data, to = 0.1) {
  let [sum, count] = [0, 0];
  for (let i = 0; i < data.length; i += 3) if (Math.abs(data[i]) > 1e-4) [sum, count] = [sum + data[i] * data[i], count + 1];
  const by = to / Math.sqrt(sum / Math.max(1, count) || 1);
  for (let i = 0; i < data.length; i++) data[i] *= by;
  return data;
}
