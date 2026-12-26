// One quiet lake behind the star. The sky and its shores are a single painting.
// Below the waterline we sample it backwards, a ripple at a time.
const { abs, sin, cos, min, max, floor } = Math;

function colour(g, stops) {
  for (const [at, ink] of stops) g.addColorStop(at, ink);
  return g;
}

function sky(c, w, h, rand) {
  const x = w / 2, y = h * 0.94, u = min(w, h);
  c.fillStyle = colour(c.createLinearGradient(0, 0, 0, h), [
    [0, "#030919"], [0.34, "#0a2036"], [0.62, "#194155"], [0.8, "#517078"], [1, "#f5b879"],
  ]);
  c.fillRect(0, 0, w, h);
  c.fillStyle = colour(c.createRadialGradient(x, y, 0, x, y, max(w * 0.43, h * 0.8)), [
    [0, "#fff3ba"], [0.13, "#ffbd70df"], [0.32, "#ef88585a"], [0.58, "#d28a6122"], [1, "#dc734400"],
  ]);
  c.fillRect(0, 0, w, h);
  // A pale arm of the Milky Way winding up from the left of the valley.
  for (let i = 0; i < 140; i++) {
    const k = rand(), px = (0.32 + k * 0.44 - 0.09 * sin(k * 3) + (rand() - 0.5) * 0.11) * w;
    const py = h * (1 - k), radius = u * (0.033 + rand() * 0.16);
    c.fillStyle = colour(c.createRadialGradient(px, py, 0, px, py, radius), [
      [0, i % 4 ? "#7eb9fe06" : "#c5e0dc0b"], [1, "#7ca6f200"],
    ]);
    c.fillRect(px - radius, py - radius, 2 * radius, 2 * radius);
  }
  for (let i = 0; i < 3200; i++) {
    const k = rand();
    const t = i < 1900 ? 0.32 + k * 0.44 - 0.09 * sin(k * 3)
      + (rand() + rand() + rand() - 1.5) * 0.14 : rand();
    const radius = rand() ** 6 * (i < 1900 ? 1.1 : 1.68) * u / 640 + 0.66;
    const px = t * w, py = h * (1 - k);
    c.globalAlpha = min(0.9, k * rand() * (i < 1900 ? 0.73 : 1.25));
    c.fillStyle = i % 4 === 1 ? "#ffe8b7" : "#c3e3f7";
    c.fillRect(px, py, radius, radius);
    if (i > 1900 && radius > 1.8 && rand() < 0.3) {
      c.globalAlpha *= 0.52;
      c.fillRect(px + radius * 0.5, py - radius * 1.5, 0.85, radius * 4);
      c.fillRect(px - radius * 1.5, py + radius * 0.5, radius * 4, 0.85);
    }
  }
  c.globalAlpha = 1;
}

// A midpoint displacement between the high points. Each ridge has a different
// silhouette, with its lowest saddle close to the reflection of the star.
function contour(peaks, width, roughness, rand) {
  const y = new Float32Array(width + 1);
  function split(a, b, noise) {
    if (b - a < 2) return;
    const m = (a + b) >> 1;
    y[m] = (y[a] + y[b]) * 0.5 + (rand() - 0.5) * noise;
    split(a, m, noise * 0.62);
    split(m, b, noise * 0.62);
  }
  let a = 0;
  for (const [px, py] of peaks) {
    const x = floor(px * width);
    y[x] = py;
    split(a, x, roughness * Math.sqrt((x - a) / width));
    a = x;
  }
  return y;
}

function fir(c, x, y, height, rand) {
  c.beginPath();
  const tip = x + (rand() - 0.5) * height * 0.074;
  const tiers = min(18, 3 + floor(height / 6));
  for (const side of [-1, 1]) {
    c.moveTo(x, y);
    c.lineTo(tip, y - height);
    for (let j = 1; j <= tiers; j++) {
      const t = j / tiers;
      const b = y - height * (1 - t);
      const base = x + (1 - t) * (tip - x);
      const l = height * side * Math.sqrt(t) * (0.04 + rand() * 0.11);
      c.lineTo(base + l * 0.55, b - 0.31 * abs(l));
      c.lineTo(base + l, b + (rand() - 0.2) * abs(l) * 0.44);
      c.lineTo(base + l * 0.2, b - height * 0.045);
    }
  }
  c.fill();
}

function alpine(c, w, h, rand) {
  const u = min(w * 0.74, h);
  const ranges = [
    [[0, 0.31], [0.15, 0.44], [0.27, 0.21], [0.34, 0.26], [0.39, 0.13], [0.54, 0.076], [0.65, 0.26], [0.74, 0.18], [0.83, 0.39], [1, 0.44]],
    [[0, 0.54], [0.085, 0.62], [0.155, 0.39], [0.22, 0.46], [0.32, 0.206], [0.42, 0.106], [0.48, 0.05], [0.65, 0.13], [0.765, 0.4], [0.84, 0.35], [0.94, 0.58], [1, 0.51]],
    [[0, 0.22], [0.17, 0.325], [0.28, 0.14], [0.4, 0.09], [0.57, 0.025], [0.69, 0.13], [0.86, 0.29], [1, 0.34]],
    [[0, 0.39], [0.12, 0.24], [0.31, 0.06], [0.5, 0.017], [0.61, 0.036], [0.75, 0.14], [0.91, 0.24], [1, 0.2]],
    [[0, 0.23], [0.16, 0.094], [0.34, 0.016], [0.55, 0], [0.67, 0.013], [0.85, 0.082], [1, 0.24]],
    [[0, 0.13], [0.1, 0.063], [0.29, -0.02], [0.69, -0.04], [0.94, 0.09], [1, 0.09]],
  ];
  const fills = ["#9b7772", "#433e56", "#253449", "#14293a", "#0b1c2b", "#06101c"];
  ranges.forEach((range, i) => {
    const ridge = contour(range, w, [0.16, 0.23, 0.081, 0.06, 0.045, 0.032][i], rand);
    if (i >= 4) {
      // Keep the central channel of the lake open even at very narrow widths.
      for (let x = 0; x <= w; x++) ridge[x] *= min(1, max(0, (abs(x / w - 0.5) - 0.06) * 17));
    }
    c.fillStyle = fills[i];
    c.beginPath();
    c.moveTo(0, h);
    for (let x = 0; x <= w; x++) c.lineTo(x, h - ridge[x] * u);
    c.lineTo(w, h);
    c.fill();
    if (i <= 1) {
      // Broken faces of snow catch the low light on the slopes facing the pass.
      for (let x = 1; x < w; x += 2) {
        const d = x < w / 2 ? 1 : -1;
        const slope = ridge[x] - ridge[min(w, max(0, x + d * floor(0.047 * u)))];
        if (ridge[x] < 0.22) continue;
        const y = h - ridge[x] * u;
        const l = u * (0.1 + abs(slope)) * (0.19 + rand() * 0.82);
        const dx = -d * l * (0.29 + 0.17 * sin(x * 65 / w));
        c.fillStyle = slope > 0.028 ? "#ffb67315" : "#160c2912";
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x + d * 1.8, y + 3);
        c.lineTo(x + dx * 0.47 + d * 3, y + l * 0.3);
        c.lineTo(x + dx, y + l);
        c.lineTo(x + dx * 0.74, y + l * 0.38);
        c.fill();
      }
    } else {
      for (let x = 0; x < w; x += max(1, floor((0.35 + rand()) * u * 0.0043 * (i - 1)))) {
        if (ridge[x] <= 0.002 || abs(x / w - 0.5) < 0.062) continue;
        const scale = i === 5 ? (0.045 + 0.67 * (2 * abs(x / w - 0.5)) ** 12) : 0.005 * (i - 1) ** 2;
        const height = u * scale * (0.23 + rand() ** 2);
        fir(c, x, h - ridge[x] * u + height * 0.19, height, rand);
      }
    }
    if (i >= 4) return;
    // Mist settles between the layers. Warm at the pass, blue in the shadows.
    c.fillStyle = colour(c.createLinearGradient(0, h - u * 0.27, 0, h), [
      [0, "#7594a300"], [0.68, "#a8c0b825"], [1, "#d9dcc585"],
    ]);
    c.fillRect(0, h - u * 0.27, w, u * 0.27);
    const r = min(w * 0.39, h * 0.68) * (1 - i * 0.14);
    c.fillStyle = colour(c.createRadialGradient(w / 2, h, 0, w / 2, h, r), [
      [0, "#ffd389b3"], [0.54, "#ffa75333"], [1, "#ffad5c00"],
    ]);
    c.fillRect(w / 2 - r, h - r, 2 * r, r);
  });
}

export function paint(canvas, w, h) {
  canvas.width = w;
  canvas.height = h;
  const c = canvas.getContext("2d", { alpha: false });
  let seed = 35634;
  const rand = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
  const shore = floor(h * 0.599);
  sky(c, w, shore, rand);
  alpine(c, w, shore, rand);
  const mirror = document.createElement("canvas");
  const water = h - shore;
  mirror.width = w;
  mirror.height = water;
  const reflection = mirror.getContext("2d");
  reflection.translate(0, water);
  reflection.scale(1, -1);
  reflection.drawImage(canvas, 0, shore - water, w, water, 0, 0, w, water);
  const depth = colour(c.createLinearGradient(0, shore, 0, h), [
    [0, "#0b122633"], [0.15, "#06142abc"], [0.31, "#040f20e6"], [1, "#010713f3"],
  ]);
  const glitter = Array.from({ length: 490 }, () => {
    const v = rand() ** 2;
    const bright = rand() < 0.56;
    const x = bright ? w / 2 + (rand() + rand() - 1) * min(w, h) * (0.045 + v * 0.46) : rand() * w;
    return { x, v, bright, phase: rand() * 6.28, length: min(w, h) * (0.004 + v * 0.11) * rand() };
  });
  return (time) => {
    const u = min(w, h);
    for (let y = 0; y < water;) {
      const v = y / water;
      const strip = min(water - y, 1 + floor(v * u * 0.015));
      const crest = cos(y * 0.41 + time * 1.8) + sin(y * 1.85 - time * 1.3);
      const dx = crest * (1 + u * v * 0.021);
      const sy = min(water - strip, max(0, y + floor(crest * (1 + v * u * 0.009))));
      const margin = 1 + u * v * 0.043;
      c.drawImage(mirror, 0, sy, w, strip, dx - margin, shore + y, w + margin * 2, strip);
      y += strip;
    }
    c.fillStyle = depth;
    c.fillRect(0, shore, w, water);
    for (const { x, v, bright, phase, length } of glitter) {
      const shine = bright ? 0.045 + 0.8 * (1 - v) ** 14 : 0.115;
      c.globalAlpha = (0.4 + 0.36 * cos(time * 1.7 + phase)) * shine;
      c.fillStyle = bright ? "#ffdb87" : "#78959f";
      c.fillRect(x + u * 0.014 * sin(time + phase), shore + water * v, length, 1 + v * u * 0.002);
    }
    c.globalAlpha = 1;
  };
}

export function dusk(night) {
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;";
  canvas.setAttribute("aria-hidden", "true");
  night.append(canvas);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let clock = 0, frame = 0, before = 0, water;
  function draw(now) {
    if (now - before >= 32) {
      clock += min(0.05, (now - before) / 1000);
      before = now;
      water(clock);
    }
    frame = requestAnimationFrame(draw);
  }
  function visible() {
    if (!night.isConnected || document.hidden || night.hidden || night.style.opacity === "0") return false;
    const style = getComputedStyle(night);
    return style.opacity !== "0" && style.display !== "none" && style.visibility !== "hidden";
  }
  function check() {
    const showing = visible();
    const paused = document.documentElement.hasAttribute("data-paused");
    if (showing) {
      const ratio = min(2, devicePixelRatio, Math.sqrt(1800000 / (innerWidth * innerHeight)));
      const w = max(1, floor(innerWidth * ratio)), h = max(4, floor(innerHeight * ratio));
      if (!water || canvas.width !== w || canvas.height !== h) {
        water = paint(canvas, w, h);
        water(clock);
      }
    }
    if (!showing || paused || calm.matches) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else if (!frame) {
      before = performance.now();
      frame = requestAnimationFrame(draw);
    }
  }
  const changes = new MutationObserver(check);
  changes.observe(night, { attributeFilter: ["style", "class", "hidden"] });
  changes.observe(document.body, { attributeFilter: ["class"] });
  changes.observe(document.documentElement, { attributeFilter: ["data-paused"] });
  addEventListener("resize", check);
  document.addEventListener("visibilitychange", check);
  calm.addEventListener("change", check);
  check();
}
