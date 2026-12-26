// Film clock and audio processor for frame-exact export. These hooks run
// only in the export browser, never in the distributed work.
export function setup({ rate, fps, seconds, gain, seed, captions }) {
  if (self === top) return;
  const stamp = performance.now.bind(performance);
  let live = false, number = 0, id = 0;
  let frames = new Map(), pending = new Map();
  const lines = [], changes = [], animations = new WeakMap(), reads = new Set();
  // Keep the decorative grain and the incidental movement from jumping on
  // a resumed export. Never touch secure randomness used for real keys.
  Math.random = function () {
    seed |= 0;
    seed = seed + 0x6d2b79f5 | 0;
    let x = Math.imul(seed ^ seed >>> 15, 1 | seed);
    x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x;
    return ((x ^ x >>> 14) >>> 0) / 4294967296;
  };
  window.requestAnimationFrame = (draw) => {
    frames.set(++id, draw);
    return id;
  };
  window.cancelAnimationFrame = (id) => { frames.delete(id); };
  // A slow opening is recognisably the same opening on every export.
  performance.now = () => live ? 4000 + number * 1000 / fps : 4000 + stamp();
  const run = async () => {
    const due = frames;
    frames = new Map();
    for (const fn of due.values()) {
      fn(1000 * number / fps);
      for (let k = 0; k < 18; k++) await null;
    }
  };
  const wait = setTimeout.bind(self);
  const clear = clearTimeout.bind(self);
  // A warm-up frame lets the GPU compile pipelines while time is held at
  // zero. It must also work in Chromium's manually stepped compositor.
  wait(async function warm() {
    if (live) return;
    await run();
    wait(warm, 20);
  }, 0);
  self.setTimeout = (fn, delay, ...args) => {
    if (!live || !delay || typeof fn !== "function") return wait(fn, delay, ...args);
    pending.set(-(++id), { until: number + Math.ceil(delay * fps / 1000), fn, args });
    return -id;
  };
  self.clearTimeout = (timer) => { if (!pending.delete(timer)) clear(timer); };

  let studio, render, samples, firstEnd, wordmark;
  const Native = OfflineAudioContext;
  const speechNodes = new WeakSet();
  const connect = AudioNode.prototype.connect;
  const begin = AudioBufferSourceNode.prototype.start;
  const fetchNative = fetch.bind(self);
  function track(task) {
    reads.add(task);
    task.then(() => reads.delete(task), () => reads.delete(task));
    return task;
  }
  self.fetch = (...args) => track(fetchNative(...args));
  const arrayBuffer = Response.prototype.arrayBuffer;
  Response.prototype.arrayBuffer = function (...args) { return track(arrayBuffer.apply(this, args)); };
  self.AudioContext = class extends Native {
    constructor() {
      super(2, Math.ceil(seconds * rate), rate);
      if (studio) throw Error("Multiple primary audio contexts");
      studio = this;
    }
    get state() { return "running"; }
    resume() { return Promise.resolve(); }
    decodeAudioData(...args) { return track(super.decodeAudioData(...args)); }
  };
  AudioNode.prototype.connect = function (node, ...args) {
    if (this instanceof AudioBufferSourceNode && node instanceof GainNode && Math.abs(node.gain.value - gain) < 0.0001 && this.buffer?.numberOfChannels === 1) speechNodes.add(this);
    return connect.call(this, node, ...args);
  };
  AudioBufferSourceNode.prototype.start = function (at = 0, offset = 0, ...args) {
    if (speechNodes.has(this)) {
      const key = document.getElementById("together-line")?.dataset.key;
      lines.push({ key, begin: Math.max(at, studio.currentTime), duration: this.buffer.duration, offset });
    }
    return begin.call(this, at, offset, ...args);
  };
  async function ready() {
    for (let i = 0; i < 4 || reads.size; i++) {
      if (i > 1200) throw new Error("Unresolved asset");
      await Promise.all(reads);
      await null;
    }
  }
  function css() {
    for (const motion of document.getAnimations()) {
      if (!animations.has(motion)) {
        motion.pause();
        animations.set(motion, number);
      }
      motion.currentTime = (number - animations.get(motion)) * 1000 / fps;
    }
  }

  window.shutter = {
    async lock(scale) {
      await film.wait(0);
      live = true;
      if (!studio) throw new Error("Missing audio output");
      await ready();
      await document.fonts.ready;
      await run();
      if (film.time > 0) throw new Error("Playback began before the first frame");
      film.sharpen(scale);
      await run();
      await ready();
      for (const selector of ["#together-tools", "#together-sound"]) {
        const node = document.querySelector(selector);
        if (node) node.style.setProperty("visibility", "hidden", "important");
      }
      if (!captions) document.documentElement.setAttribute("data-no-captions", "");
      css();
      const picture = document.querySelectorAll("canvas");
      return { w: innerWidth, h: innerHeight, ratio: devicePixelRatio, time: film.time, layers: [...picture].map((c) => [c.id, c.width, c.height]), now: studio.currentTime, count: frames.size };
    },
    async next() {
      number++;
      const to = number / fps;
      if (to + 2 >= seconds) throw new Error("The film exceeded " + seconds + " seconds");
      const at = Native.prototype.suspend.call(studio, to);
      if (!render) render = studio.startRendering();
      else await Native.prototype.resume.call(studio);
      await at;
      for (const [k, item] of pending) {
        if (item.until > number) continue;
        pending.delete(k);
        item.fn(...item.args);
      }
      await run();
      await ready();
      if (Math.abs(film.time - to) > 0.0001) throw new Error("Clock drift at " + number + " " + film.time + " expected " + to);
      css();
      const line = document.querySelector("#together-line.shown");
      const current = line?.dataset?.key ?? "";
      const text = (line?.querySelector("span:not([hidden])")?.textContent ?? line?.textContent ?? "").trim();
      const last = changes.at(-1);
      const event = current !== last?.key || text !== last.text;
      if (event) changes.push({ key: current, text, n: number });
      const end = document.querySelector("#together-end");
      if (end) {
        end.style.setProperty("visibility", "hidden", "important");
        if (!wordmark) {
          firstEnd = number;
          wordmark = document.createElement("div");
          wordmark.textContent = "bitsperity";
          Object.assign(wordmark.style, {
            position: "fixed", zIndex: "99", top: "61%", width: "100%", color: "#fcead2",
            textAlign: "center", font: "420 42px/1.3 Fraunces", letterSpacing: ".025em",
          });
          document.body.append(wordmark);
        }
        const u = Math.min(1, (number - firstEnd) / (fps * 0.8));
        wordmark.style.opacity = u * u * (3 - 2 * u);
        wordmark.style.transform = "translateY(" + 6 * (1 - u) ** 3 + "px)";
      }
      return { number, current, extra: event, to, end: firstEnd, complete: number >= firstEnd + fps * 2.6 };
    },
    async replay(till, warmFrom) {
      let state;
      try {
        while (number < till && !state?.complete) {
          film.deferPaint = number < warmFrom;
          state = await this.next();
        }
      } finally {
        film.deferPaint = false;
      }
      return state;
    },
    timing() {
      return { rate, fps, lines, changes, frames: number + 1, end: firstEnd };
    },
    async finish() {
      await Native.prototype.resume.call(studio);
      const data = await render;
      const n = Math.round((number + 1) * rate / fps);
      samples = new Float32Array(2 * n);
      for (let k = 0; k < 2; k++) {
        const raw = data.getChannelData(k);
        for (let i = 0; i < n; i++) samples[2 * i + k] = raw[i];
      }
      return { bytes: samples.byteLength, ...this.timing() };
    },
    part(i, count) {
      const data = new Uint8Array(samples.buffer, i, count);
      if (data.toBase64) return data.toBase64();
      let bytes = "";
      for (let j = 0; j < data.length; j += 8192) bytes += String.fromCharCode(...data.subarray(j, j + 8192));
      return btoa(bytes);
    },
  };
}
