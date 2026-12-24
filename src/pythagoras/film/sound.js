// All music and noise is made in the browser: pads, hits, risers. There is no sound file.
let a,
  out,
  wet,
  pad = [],
  mute = false,
  hum,
  humG;
const g = (v, d) => {
  const n = a.createGain();
  n.gain.value = v;
  if (d) n.connect(d);
  return n;
};
const noise = () => {
  const b = a.createBuffer(1, a.sampleRate * 2, a.sampleRate),
    d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = a.createBufferSource();
  s.buffer = b;
  s.loop = true;
  return s;
};
export const snd = {
  start() {
    if (a) {
      if (a.state === "suspended" && !mute) a.resume();
      return;
    }
    a = new AudioContext();
    const c = a.createDynamicsCompressor();
    c.connect(a.destination);
    out = g(0.7, c);
    const v = a.createConvolver(),
      b = a.createBuffer(2, a.sampleRate * 3.5, a.sampleRate);
    for (let k = 0; k < 2; k++) {
      const d = b.getChannelData(k);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3.2);
    }
    v.buffer = b;
    v.connect(g(0.5, out));
    wet = g(1, v);
    humG = g(0, out);
    humG.connect(wet);
    hum = a.createOscillator();
    hum.type = "sawtooth";
    const f = a.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = 420;
    hum.connect(f).connect(humG);
    hum.start();
    snd.chord();
  },
  toggle() {
    mute = !mute;
    if (a) mute ? a.suspend() : a.resume();
    return !mute;
  },
  chord(n = snd.last || [55, 110, 164.8, 220]) {
    snd.last = n;
    if (!a) return;
    const t = a.currentTime;
    pad.forEach((p) => {
      p.e.gain.cancelScheduledValues(t);
      p.e.gain.setTargetAtTime(0, t, 0.9);
      p.o.forEach((o) => o.stop(t + 6));
    });
    pad = n.map((hz, i) => {
      const e = g(0),
        f = a.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.value = 260 + i * 210;
      e.connect(out);
      e.connect(wet);
      f.connect(e);
      const o = [-5, 4].map((c) => {
        const o = a.createOscillator();
        o.type = "sawtooth";
        o.frequency.value = hz;
        o.detune.value = c;
        o.connect(f);
        o.start();
        return o;
      });
      e.gain.setTargetAtTime(0.06 / (1 + i * 0.25), t, 1.3);
      return { e, o };
    });
  },
  boom(v = 1) {
    if (!a) return;
    const t = a.currentTime,
      o = a.createOscillator(),
      e = g(0, out);
    e.connect(wet);
    o.frequency.setValueAtTime(130, t);
    o.frequency.exponentialRampToValueAtTime(28, t + 0.55);
    e.gain.setValueAtTime(0.95 * v, t);
    e.gain.exponentialRampToValueAtTime(0.001, t + 1.7);
    o.connect(e);
    o.start();
    o.stop(t + 1.8);
    const n = noise(),
      f = a.createBiquadFilter(),
      k = g(0, wet);
    f.type = "lowpass";
    f.frequency.setValueAtTime(5000, t);
    f.frequency.exponentialRampToValueAtTime(120, t + 0.8);
    k.gain.setValueAtTime(0.5 * v, t);
    k.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
    n.connect(f).connect(k);
    k.connect(out);
    n.start();
    n.stop(t + 1);
  },
  rise(d = 1.2, v = 0.3) {
    if (!a) return;
    const t = a.currentTime,
      n = noise(),
      f = a.createBiquadFilter(),
      k = g(0, out);
    k.connect(wet);
    f.type = "bandpass";
    f.Q.value = 1.4;
    f.frequency.setValueAtTime(200, t);
    f.frequency.exponentialRampToValueAtTime(6500, t + d);
    k.gain.setValueAtTime(0.001, t);
    k.gain.exponentialRampToValueAtTime(v, t + d);
    k.gain.linearRampToValueAtTime(0, t + d + 0.06);
    n.connect(f).connect(k);
    n.start();
    n.stop(t + d + 0.1);
  },
  ping(hz = 660, v = 0.25) {
    if (!a) return;
    const t = a.currentTime;
    [1, 2.01, 3.98].forEach((m, i) => {
      const o = a.createOscillator(),
        e = g(0, out);
      e.connect(wet);
      o.frequency.value = hz * m;
      e.gain.setValueAtTime(v / (1 + i * 2), t);
      e.gain.exponentialRampToValueAtTime(0.0005, t + 1.5 / (1 + i));
      o.connect(e);
      o.start();
      o.stop(t + 1.6);
    });
  },
  hum(p, on) {
    if (!a) return;
    const t = a.currentTime;
    hum.frequency.setTargetAtTime(48 + p * 150, t, 0.06);
    humG.gain.setTargetAtTime(on ? 0.05 + p * 0.16 : 0, t, 0.08);
  },
};
// Nobody wants to hear a film they do not see.
document.addEventListener("visibilitychange", () => a && !mute && (document.hidden ? a.suspend() : a.resume()));
