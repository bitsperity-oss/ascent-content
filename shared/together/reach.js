// The same bend of the river, seen from Nora's side of the gorge. Three
// depths of painted rock, lit independently from the river and the village.
// The same coordinate system also places the high-water mark and both piers.
import { clamp, colors, glow, isCalm, line, mix, oval, plane, print, random, smooth, spark, tau, tooth } from "./print.js";
const { sin, cos, abs, min, max, floor, pow, PI } = Math;

export function fir(c, x, y, height, ink, light, dice) {
  const lean = (dice() - 0.5) * 0.13;
  c.save();
  c.translate(x, y);
  c.rotate(lean);
  c.scale(height / 100, height / 100);
  plane(c, [-1.6, 2, 0, -102, 1.8, 2], ink);
  for (let j = 0; j < 11; j++) {
    for (const side of [-1, 1]) {
      const row = -103 + j * 7.1 + dice() * 2;
      const r = (4 + 1.28 * j) * (0.72 + dice() * 0.46) * side;
      const b = row + 12 + dice() * 8;
      plane(c, [0, row, r * 0.62, b - 3, r, b, r * 0.72, b + 1, r * 1.15, b + 4, r * 0.65, b + 3, r * 0.78, b + 6, 0, b + 1], ink);
      if (light && dice() > 0.46) plane(c, [0, row, r * 0.65, b - 3, r, b, r * 0.56, b - 0.7], light);
    }
  }
  c.restore();
}

export function skyline(c, w, h, sun, dawn) {
  const dice = random(171);
  const gradient = colors(c.createLinearGradient(0, 0, 0, sun + 45), [
    [0, dawn ? "#193e55" : "#051429"], [0.27, dawn ? "#648fa0" : "#123850"],
    [0.62, dawn ? "#bed0c2" : "#367382"], [0.84, dawn ? "#ffc496" : "#be9990"], [1, "#ffcb8c"],
  ]);
  c.fillStyle = gradient;
  c.fillRect(-6, -6, w + 12, h + 12);
  for (let i = 0; i < w * sun / 800; i++) {
    const x = dice() * w;
    const y = dice() * sun * 0.8;
    oval(c, x, y, 0.2 + dice() ** 5, 0.7, "rgba(241,249,230," + dice() * (dawn ? 0.28 : 0.72) * (1 - y / sun) + ")");
  }
  const light = w * 0.565;
  glow(c, light, sun, w * 0.38, dawn ? "#fff0a8f3" : "#ffbc7e85", "#ffae6c00", h * 0.39);
  for (let i = 0; i < 44; i++) {
    const x = dice() * w;
    const y = sun - (0.04 + dice() * 0.52) * sun;
    const length = (0.01 + dice() ** 2 * 0.24) * w;
    const thick = (0.4 + dice() * 2.8) * (0.35 + y / sun);
    const gold = y > sun * 0.69 ? "#ffe3b32e" : "#e0e6db22";
    for (let k = 0; k < 5; k++) {
      const a = x + (dice() - 0.5) * length;
      const b = y + dice() * thick * 2.3;
      plane(c, [a - length * 0.4, b, a - length * 0.13, b - thick * dice(), a + length * 0.62, b - thick, a + length * 0.3, b + thick * 0.6], gold);
    }
  }
  const moonX = w * 0.324, moonY = sun * 0.34;
  glow(c, moonX, moonY, 62, "#fffad12b");
  c.beginPath();
  const r = min(19, w * 0.015);
  c.arc(moonX, moonY, r, 0.32, PI * 1.4);
  c.quadraticCurveTo(moonX - r * 0.54, moonY + r * 0.44, moonX + r * 0.95, moonY + r * 0.31);
  c.fillStyle = dawn ? "#fff4daba" : "#fff3c8";
  c.fill();
  if (dawn) {
    glow(c, light, sun - 14, 122, "#fff9c6eb", "#ffce7000");
    oval(c, light, sun - 14, 23, 23, "#fffde6");
  } else {
    spark(c, w * 0.616, sun * 0.26, 4.5, "#ffe9ad");
    glow(c, w * 0.616, sun * 0.26, 17, "#ffdc8c44");
  }
  // Fine, broken ridgelines. Below each summit two sides catch different light.
  for (let row = 0; row < 3; row++) {
    const width = w / (row ? 8.6 : 12);
    const peaks = [];
    for (let i = -1; i < 14; i++) {
      const x = width * (i + dice() * 0.58);
      let y = sun - (abs(x / w - 0.565) * 0.42 + 0.11 * dice()) * h + row * h * 0.059;
      if (row === 0 && abs(x / w - 0.55) < 0.07) y = sun + 5;
      if (i % 2 === 0) y += h * 0.047;
      peaks.push({ x, y, base: x + (dice() - 0.5) * width * 0.84 + Math.sign(light - x) * w * 0.055 });
    }
    const ink = (dawn ? ["#a19191", "#687883", "#415c68"] : ["#706078", "#3c5167", "#233f52"])[row];
    const side = (dawn ? ["#f1ba94", "#ab9290", "#65818a"] : ["#c18a7e", "#6a707b", "#42606c"])[row];
    const frost = (dawn ? ["#fff4c9", "#dae3d8", "#a9c5c6"] : ["#f3c8ac", "#c0c6c1", "#77a0aa"])[row];
    for (let i = 0; i < peaks.length - 1; i++) {
      const a = peaks[i], b = peaks[i + 1];
      const bright = (b.y - a.y) * (light - a.x) > 0;
      const ridge = [];
      let jitter = 0;
      for (let j = 0; j <= 39; j++) {
        const f = j / 39;
        jitter = jitter * 0.7 + (dice() - 0.5) * 6;
        ridge.push(mix(a.x, b.x, f), mix(a.y, b.y, f) + jitter * sin(PI * f));
      }
      const shade = colors(c.createLinearGradient(0, min(a.y, b.y), 0, sun + h * 0.137), [[0, bright ? side : ink], [1, ink]]);
      plane(c, [...ridge, b.base + 2, sun + h * 0.149, b.x + 3, h + 42, a.x - 3, h + 42, a.base - 2, sun + h * 0.149], shade);
      for (let j = 0; j < ridge.length - 2; j += 2) {
        const x = ridge[j], y = ridge[j + 1];
        const fall = (sun - y + 32) * dice();
        const drift = (x > light ? -1 : 1) * (0.4 + dice() * 0.7);
        if (fall > 1 && row < 2) {
          plane(c, [x, y, ridge[j + 2], ridge[j + 3], x + fall * drift * 0.65, y + fall, x + fall * drift * 0.3, y + fall * 0.57], dice() < 0.4 ? ink + "b9" : side + "90");
          if (y < sun - h * 0.056 && dice() > 0.14) {
            const size = min(fall * 0.7, 42 * dice());
            plane(c, [x, y, ridge[j + 2] + 1, ridge[j + 3], x + drift * size, y + size], bright ? frost : frost + "65");
          }
        }
      }
      line(c, ridge, frost + "9e", 0.9);
    }
    glow(c, light, sun + 4, width * (4 - row), dawn ? "#ffd495be" : "#fea58888", "#ffdca000", h * 0.16);
  }
  const mist = colors(c.createLinearGradient(0, sun - 74, 0, h * 0.62), [[0, "#afc3b600"], [0.6, "#9abac076"], [1, "#5e8692da"]]);
  c.fillStyle = mist;
  c.fillRect(0, sun - 74, w, h);
  for (let layer = 0; layer < 4; layer++) {
    const base = h * (0.493 + layer * 0.041);
    const ridge = [];
    const ink = (dawn ? ["#6e8784", "#486e6d", "#214d57", "#113544"] : ["#3b5f70", "#24475b", "#17364b", "#0e273a"])[layer];
    for (let x = -6; x <= w + 10; x += 3) {
      const u = x / w;
      const d = abs(u - 0.49 - 0.13 * sin(layer * 3.5 + 2.8));
      const y = base - d * h * (0.43 + layer * 0.064) - sin(19 * u + layer * 3.8) * 10 - cos(7 * u - 3 * layer) * 6;
      ridge.push(x, y);
      const high = (0.2 + dice()) * (6 + layer * 4);
      plane(c, [x - high * 0.22, y + 4, x, y - high, x + high * 0.21, y + 3], ink);
    }
    plane(c, [...ridge, w + 10, h, -10, h], ink);
    glow(c, light, base, w * 0.47, (dawn ? "#ffdaa0" : "#b5d4cb") + "43", "#bbd0c600", 63);
  }
  tooth(c, w, h, 0.058);
}

export function lodge(c, x, y, size, lit, dice, oven = false) {
  c.save();
  c.translate(x, y);
  c.scale(size / 108, size / 108);
  plane(c, [-73, 1, -32, -6, 74, -9, 88, -3, 5, 6], "#23394b");
  plane(c, [-80, 2, -13, -3, 84, -7, 68, 3, -31, 11], "#bcd2d3");
  const shine = lit ? "#ffd689" : "#9bc5cb";
  // A low stone base and weathered beams. The gable looks into the gorge.
  plane(c, [-52, -63, 23, -72, 72, -58, 72, -7, 18, 0, -52, -5], "#392f37");
  plane(c, [-52, -60, -16, -99, 22, -58, 22, 0, -52, -4], "#775044");
  plane(c, [-52, -13, 22, -8, 72, -13, 72, -6, 22, 1, -52, -3], "#2a2731");
  for (let r = -53; r < -12; r += 5) {
    line(c, [-51, r - 2, 22, r + 2, 71, r - 4], "#11142780", 1.1);
    line(c, [-50, r - 3, 21, r + 1], "#ffd59b3b", 0.55);
  }
  const window = (tx, ty, a, b, split = true) => {
    c.fillStyle = "#201e2b";
    c.fillRect(tx - 2.3, ty - 2.4, a + 4.6, b + 5);
    c.fillStyle = colors(c.createLinearGradient(tx, ty, tx, ty + b), [[0, shine], [1, lit ? "#ff8c35" : "#64878f"]]);
    c.fillRect(tx, ty, a, b);
    if (split) {
      line(c, [tx + a / 2, ty, tx + a / 2, ty + b], "#412632", 0.92);
      line(c, [tx, ty + b * 0.46, tx + a, ty + b * 0.46], "#412632", 1.2);
    }
    line(c, [tx - 3, ty + b + 2, tx + a + 3, ty + b + 2], "#bcd2cf", 1.2);
    if (lit) glow(c, tx + a * 0.5, ty + b * 0.45, b * 1.6, "#ffb13b71", "#ff8b1800");
  };
  window(-25, -69, 13, 13);
  window(-43, -37, 18, 15);
  window(-12, -38, 17, 33, false);
  window(32, -40, 10, 16);
  window(55, -41, 9, 15);
  plane(c, [-72, -51, -17, -112, 38, -111, 85, -61, 31, -52, -17, -99, -61, -47], "#152538");
  plane(c, [-73, -53, -18, -113, 36, -113, 85, -64, 34, -57, -17, -106], "#87aebc");
  plane(c, [-72, -54, -18, -115, 36, -115, 40, -110, -18, -108], "#f7e1be");
  for (let i = 0; i < 25; i++) {
    const u = dice();
    line(c, [-17 + 50 * u, -111, 35 + 48 * u, -57 - 7 * u], dice() < 0.5 ? "#47657d52" : "#e6eee453", dice() * 1.6);
  }
  plane(c, [26, -91, 26, -127, 37, -126, 37, -92], "#413640");
  line(c, [24, -127, 39, -127], "#92adba", 3);
  line(c, [-54, -4, 21, 0, 73, -8], "#dbe6dd", 2);
  if (oven) {
    line(c, [-43, -53, -78, -53, -78, -49], "#181c27", 2.4);
    line(c, [-53, -44, -62, -53], "#181c27", 2);
    line(c, [-63, -51, -63, -44, -74, -44, -74, -51], "#8f603c", 1.6);
    oval(c, -68, -36, 12.5, 12.5, "#312432");
    oval(c, -68, -36, 11.6, 11.6, "#e29c57");
    oval(c, -68, -36, 10.7, 10.7, "#56332d");
    oval(c, -68, -36, 8.5, 4.7, "#ffda8b", -0.5);
    for (let j = -1; j <= 1; j++) {
      line(c, [-70 + j * 3, -39.5 - j * 1.5, -68 + j * 3, -36 - j * 1.5], "#9d502a", 1.15);
    }
    // Striped canvas above the display window and the small brass handle.
    for (let i = 0; i < 7; i++) {
      const a = -47 + i * 4;
      plane(c, [a, -43, a + 4, -43, a + 3, -37, a - 1, -37], i % 2 ? "#aa4633" : "#fad59e");
      oval(c, a + 1, -37, 2, 1.6, i % 2 ? "#8f3c2b" : "#efb97e");
    }
    for (let i = 0; i < 3; i++) oval(c, -40 + i * 5, -24, 3.2, 2, "#89421f", -0.2);
    line(c, [-12, -17, 5, -17, 5, -5, -12, -5, -12, -17], "#593832", 1.2);
    line(c, [-11, -16, 4, -16, 4, -6, -11, -6, -11, -16], "#864d31", 1.1);
    c.fillStyle = "#794237";
    c.fillRect(-10.5, -15.6, 14.5, 9.2);
    line(c, [-7, -37, -7, -18], "#694332", 1.2);
    line(c, [-1, -37, -1, -18], "#694332", 1.2);
    line(c, [-12, -29, 5, -29], "#694332", 1.2);
    oval(c, -10, -19, 1, 1, "#972f18");
    for (let j = 0; j < 5; j++) {
      line(c, [21 + j, -10 + j * 2, 70, -16 + j * 2], "#513e3b", 1.1);
    }
  }
  if (lit) {
    plane(c, [-13, -4, 5, -4, -26, 11, -78, 13], "#ffca7048");
    glow(c, -10, -5, 79, "#ffbf5d7c", "#ff842300", 21);
  }
  c.restore();
}

function cliff(c, shape, right) {
  const { w, h, lip, ledge, unit, dawn } = shape;
  const dice = random(right ? 61 : 31);
  c.save();
  if (right) {
    c.translate(w, 0);
    c.scale(-1, 1);
  }
  const bank = (u) => ledge - (1 - u) * h * (0.092 + (right ? 0.021 : 0)) +
    sin(u * 13 + (right ? -0.5 : 1)) * sin(u * PI) * 14;
  const points = [];
  for (let i = 0; i <= 80; i++) {
    const u = i / 80;
    points.push(lip * u - 2, bank(u) - dice() * 2);
  }
  // The cut bank softens into a sloping ledge and falls away in columns.
  const path = [...points];
  const layers = right ? [0.98, 1.06, 1.04, 0.99, 1.13, 1.14, 1.07, 1.11, 1.09, 1.01, 1.02, 0.92, 0.97, 0.87] :
    [1, 1.03, 1.01, 1.07, 1.07, 1.02, 1.13, 1.14, 1.07, 1.06, 1.03, 1.13, 1.17, 1.1];
  for (const [i, factor] of layers.entries()) path.push(lip * factor, ledge + i * (h - ledge) / 17);
  path.push(0.94 * lip, h + 18, -10, h + 50);
  const slab = colors(c.createLinearGradient(0, ledge - 32, 0, h), [[0, "#385364"], [0.4, "#112c3c"], [1, "#071727"]]);
  plane(c, path, slab);
  c.save();
  c.clip();
  const rock = ["#173144", "#0f2436", "#406072", "#253c50", "#1a3846", "#496473"];
  for (let i = 0; i < 170; i++) {
    const a = dice() * lip * 1.2;
    const b = bank(a / lip) + dice() * h * 0.45;
    const length = h * 0.2 * (0.25 + dice());
    const face = (dice() + 0.24) * unit * 0.25;
    const lean = -length * 0.14;
    const j = floor(dice() * rock.length);
    plane(c, [a - face, b + 3, a + 0.5 * face, b - 11, a + face, b, a + lean + face, b + length * 0.8, a + lean, b + length, a + lean - face, b + length * 0.75], rock[j]);
    plane(c, [a + face * 0.5, b - 11, a + face, b, a + lean + face, b + length * 0.8, a + lean + 0.38 * face, b + length * 0.88], dawn ? "#f8cea635" : "#c2efee20");
    if (dice() > 0.4) line(c, [a - face, b + 2, a + face * 0.5, b - 11, a + face, b], "#e7f2e965", 1.1);
    for (let k = 0; k < 4; k++) {
      const o = face * (dice() - 0.55);
      line(c, [a + o, b + 4, a + o + 0.8 * lean, b + length * dice()], "#03112252", 0.5 + dice() * 2);
    }
  }
  const shadow = colors(c.createLinearGradient(0, 0, lip * 1.2, 0), [[0, "#051726fa"], [0.53, "#0b1c2dd4"], [1, "#183a5000"]]);
  c.fillStyle = shadow;
  c.fillRect(-10, 0, w, h);
  c.restore();
  // Dusting of snow. The path is laid over the same contour as the trees.
  plane(c, [...points, lip - 6, ledge + 7, ...Array.from({ length: 60 }, (_, j) => {
    const u = 1 - j / 59;
    return [lip * u, bank(u) + (0.08 + 0.05 * dice()) * unit];
  }).flat(), -7, bank(0)], dawn ? "#dce5d8" : "#81a8b7");
  line(c, points, dawn ? "#ffe9ca" : "#d1e8e3", 1.5);
  for (let i = 0; i < 44; i++) {
    const u = dice() ** 1.6;
    if (u > 0.53) continue;
    const size = unit * (0.36 + dice() * (1.3 - u));
    fir(c, u * lip, bank(u) + 1, size, dawn ? "#163a40" : "#122938", "#91b6b661", dice);
  }
  for (let i = 0; i < 30; i++) {
    const u = dice() * 0.45;
    fir(c, u * lip, bank(u) + 11, unit * (0.4 + (0.46 - u) * (1.7 + dice() * 3.4)), "#091f2c", "#8faca844", dice);
  }
  for (const [u, s] of [[0.38, 1.32], [0.29, 1.86], [0.44, 0.87], [0.86, 0.33]]) {
    fir(c, u * lip, bank(u) + 2, s * unit, "#112a35", "#c5e0dc75", dice);
  }
  c.restore();
}

function river(c, shape, t, cache) {
  const { w, h, ledge, dawn, unit } = shape;
  const start = ledge - h * 0.085;
  const length = h - start;
  const width = w * 0.195;
  const middle = (k) => w * (0.5 + sin(k * 12 + 0.85) * k ** 0.7 * 0.064 + cos(k * 26) * 0.006);
  const radius = (v) => width * (0.023 + v ** 1.24 * 1.5 + sin(25 * v + 1.7) * v * 0.12);
  const g = colors(c.createLinearGradient(0, start, 0, h), [[0, dawn ? "#b3c5bc" : "#577884"], [0.24, dawn ? "#77abba" : "#295866"], [0.63, "#123847"], [1, "#0c2532"]]);
  const path = Array.from({ length: 99 }, (_, i) => {
    const v = i / 98;
    return [middle(v), start + length * v, radius(v)];
  });
  c.save();
  cache("shores", (c) => {
    const dice = random(183);
    for (const dir of [-1, 1]) {
      const bank = path.flatMap(([x, y, a]) => [x + a * dir + sin(y * 0.35) * 2, y]);
      const wash = colors(c.createLinearGradient(0, start, 0, ledge + unit), [
        [0, dawn ? "#607768" : "#27475a"], [1, "#071f29"],
      ]);
      plane(c, [...bank, w * (0.5 + dir), h, w * (0.5 + dir * 0.27), ledge], wash);
      line(c, bank, "#78989b", 1.1);
      for (let i = 1; i < path.length; i++) {
        const [x, y, a] = path[i];
        const r = (0.3 + i * 0.092) * (1.3 + sin(i * 5.41) * 0.72);
        oval(c, x + (a + r) * dir, y, r * 2, 0.63 * r, "#304954");
        for (let j = 0; j < 17 && i < 65; j++) {
          const u = dice();
          const high = (i * 0.53 + 0.9) * (0.35 + dice() * 0.77) * (1.2 + u);
          const tx = x + dir * (a + high * 0.43 + w * 0.31 * u);
          const ty = y - u * high * 1.6;
          const tree = i > 24 ? "#0a2330" : i > 10 ? "#1c3842" : "#31505b";
          plane(c, [tx - high * 0.23, ty, tx - high * 0.1, ty - high * 0.39, tx - high * 0.15, ty - high * 0.35, tx, ty - high, tx + high * 0.15, ty - high * 0.39, tx + high * 0.1, ty - high * 0.43, tx + high * 0.235, ty], tree);
          line(c, [tx, ty - high, tx + high * 0.23, ty], "#60888547", 0.78);
        }
      }
    }
    glow(c, w * 0.5, start + 15, w * 0.29, "#b2ccc76e", "#cfc89700", h * 0.081);
  });
  const points = path.flatMap(([x, y, a]) => [x - a, y]);
  points.push(...path.reverse().flatMap(([x, y, a]) => [x + a, y]));
  plane(c, points, g);
  c.clip();
  const dice = random(167);
  for (let i = 0; i < 570; i++) {
    const v = (dice() + t * 0.07) % 1;
    const u = v ** 1.42;
    const y = start + length * u;
    const free = dice();
    const x = middle(u) + radius(u) * (free - 0.5) * 1.9;
    const r = (0.1 + dice() ** 2 * 1.35) * (1 + u * 13);
    const a = (1 - 0.75 * u) * (0.09 + 0.42 * dice()) * sin(PI * v) ** 0.4;
    oval(c, x, y, r, min(r, 0.32 + u * 1.3), "rgba(165,233,227," + a + ")", 0.03 * sin(t + i));
  }
  c.restore();
  glow(c, w * 0.5, start + 14, width, dawn ? "#ffd39078" : "#a8cbce47", "#bed7c200", 35);
}

function span(c, shape, fraction, built = false) {
  if (!fraction) return;
  const { w, lip, ledge, unit } = shape;
  const left = lip * 0.942, right = w - left, height = 0.235 * unit;
  const n = Math.ceil((right - left) / (height * 1.65));
  const deck = (k) => ledge - 2 - sin(k * PI) * unit * 0.033;
  const timber = built ? "#7a4530" : "#ffda8b";
  const top = built ? "#f5c984" : "#fff3c1";
  c.save();
  c.beginPath();
  c.rect(left - 17, ledge - height * 2, fraction * (right - left + 32), height * 4);
  c.clip();
  if (!built) c.setLineDash([6.7, 3.5]);
  for (let i = 0; i < n; i++) {
    const a = i / n, b = (i + 1) / n;
    const x = mix(left, right, a), X = mix(left, right, b);
    const y = deck(a), Y = deck(b);
    if (built) {
      plane(c, [x, y - 1, X, Y - 1, X, Y + 8, x, y + 8], "#4f342a");
      line(c, [x, y - 2, X, Y - 2], top, 2.8);
      line(c, [x, y + 4, X, Y + 4], "#bc8051", 1.2);
    }
    for (const points of [[x, y, X, Y], [x, y - height, X, Y - height], [x, y, x, y - height - 3], [x, y, X, Y - height]]) {
      line(c, points, timber, built ? 3.3 : 1.5);
      if (built) line(c, points.map((p, i) => i % 2 ? p - 1 : p), top, 0.9);
    }
    if (built && (i === 0 || i === n - 1)) {
      line(c, [x, y + 32, X, Y + 7], timber, 5);
      line(c, [X, Y + 33, x, y + 7], timber, 5);
    }
  }
  line(c, [right, deck(1) - 3 - height, right, deck(1)], timber, 3);
  c.restore();
  if (!built && fraction < 1) {
    const x = mix(left, right, fraction), y = deck(fraction) - height / 2;
    glow(c, x, y, 44, "#ffd36780");
    spark(c, x, y, 9);
  }
}

// A pocket-sized figure, weighted over the planted boot. The swing foot,
// coat, scarf and basket lag the trunk by different amounts.
export function nora(c, x, y, size, step, walking, t, turn = 0) {
  const phase = step * tau;
  const facing = cos(turn * PI);
  const pivot = sin(turn * PI);
  const gaze = cos(smooth(turn * 1.37) * PI);
  const bend = sin(phase) * walking;
  const rise = 1.5 * abs(bend) + 0.29 * sin(2.2 * t);
  c.save();
  c.translate(x, y);
  c.scale(size / 66, size / 66);
  oval(c, -3, 0, 13, 2, "#00122470");
  for (const side of [-1, 1]) {
    const lift = max(0, side * cos(phase)) * walking + 0.49 * pivot * max(0, side * facing);
    const heel = (2.1 + 3.2 * pivot + facing * bend * 12) * side;
    const top = -25 - rise;
    const knee = heel * 0.43 + lift * facing * 4.2;
    line(c, [side * (2 + 2.4 * pivot), top, knee, -13 - lift * 4, heel, -3 - lift * 6], side === 1 ? "#28374e" : "#1d2535", 5.2);
    line(c, [heel - facing, -2 - lift * 6, heel + 4 * facing, -1.85 - lift * 6], "#281f24", 3.8);
    line(c, [heel - facing, -0.5 - lift * 6, heel + 4 * facing, -0.5 - lift * 6], "#513424", 0.7);
  }
  c.translate(0, -rise);
  c.rotate(walking * facing * 0.05);
  const fore = 4.8 + pivot * 4.5;
  line(c, [fore, -44, fore + bend * 3, -33, fore + bend * 7, -25], "#9a5c1f", 5.2);
  plane(c, [-6.7, -45, -1, -50, 5.8, -46, 9.6 + pivot + (1 - facing) * walking, -23, -10 - pivot - (1 + facing) * walking, -24], "#d48927");
  plane(c, [-6.7, -44, 1, -46, -3, -26, -10 - pivot - (1 + facing) * walking, -24], "#a75821");
  line(c, [5, -45, 9.5 + pivot, -23, -8, -23.5], "#ffc773", 1.45);
  line(c, [-7.3, -35, 7.3, -35.6], "#9d5922", 0.88);
  oval(c, gaze * 1.2, -55, 6.85, 8, "#f5b27c");
  oval(c, -1.15 * gaze, -58, 7.24, 6.28, "#633927");
  oval(c, -gaze * 4.53, -54.7, 3.23 + (1 - abs(gaze)) * 4.4, 5.66, "#633927");
  oval(c, -gaze * 6.5, -60, 4.7, 4.4, "#6b4126");
  if (abs(gaze) > 0.49) {
    c.save();
    if (gaze < 0) c.scale(-1, 1);
    c.globalAlpha *= smooth((abs(gaze) - 0.49) * 2.5);
    plane(c, [6.4, -57.2, 9.3, -52.8, 6.4, -52.1], "#edac76");
    oval(c, 4.9, -53.06, 1.45, 0.89, "#e6905c");
    oval(c, 5.54, -55.32, 0.61, 0.94, "#462925");
    line(c, [5.4, -50.82, 6.58, -51.2], "#773635", 0.45);
    line(c, [2.4, -57.4, 1.6, -55.3, -0.55, -53.1], "#633927", 1.84);
    oval(c, -0.5, -53.26, 1.4, 1.86, "#f8b989");
    c.restore();
  }
  line(c, [-7, -62.4, -3, -64, 0, -64.4, 5, -62.5], "#ffca7e", 1.26);
  line(c, [-5, -47, 5, -48], "#f2dfbe", 3.4);
  // The scarf catches up after the shoulders turn.
  const wind = cos(PI * smooth((turn - 0.12) / 0.88));
  const drop = 14 * (1 - abs(wind));
  plane(c, [-4, -47, -11 * wind, -42, -23 * wind - 3, -44 + drop + 2 * sin(t * 3),
    -29 * wind + 2, -41 + drop + 2 * sin(t * 3), -16 * wind + 2, -40 + 0.57 * drop, -8 * wind, -41, 0, -46], "#efd5a1");
  const hand = -2 - bend * 8 - pivot * 7;
  line(c, [-fore, -42, -fore - 1 - bend * 3, -34, hand, -27], "#f1a339", 5);
  oval(c, hand, -26, 2, 2.5, "#fac088");
  line(c, [hand - 6, -19, hand - 3, -25, hand + 3, -25, hand + 6, -19], "#865225", 1.2);
  plane(c, [hand - 8, -20, hand + 8, -20, hand + 5, -12, hand - 5, -12], "#884e2f");
  line(c, [hand - 8, -20, hand + 8, -20], "#f4c38d", 2);
  c.restore();
}

function detour(c, shape, state) {
  const { w, h, lip, ledge, unit } = shape;
  const { way, ink, minutes } = state;
  if (!way) return;
  const route = [lip - unit * 0.19, ledge - 7,
    w * 0.185, ledge - unit * 0.12, w * 0.23, h * 0.45, w * 0.343, h * 0.44,
    w * 0.409, h * 0.43, w * 0.393, h * 0.379, w * 0.479, h * 0.38,
    w * 0.592, h * 0.38, w * 0.589, h * 0.43, w * 0.672, h * 0.426,
    w * 0.758, h * 0.42, w * 0.665, ledge - unit * 0.42, w * 0.756, ledge - unit * 0.12];
  const sample = (u) => {
    const j = min(3, floor(u * 4)) * 6;
    const k = 4 * u - j / 6;
    const b = 1 - k;
    const bez = (i) => route[i] * b ** 3 + 3 * route[i + 2] * k * b * b + 3 * route[i + 4] * b * k * k + route[i + 6] * k ** 3;
    return [bez(j), bez(j + 1)];
  };
  c.save();
  c.globalAlpha *= 1 - smooth(ink * 2);
  const dots = floor(w / 9);
  c.shadowBlur = 7;
  c.shadowColor = "#091727";
  for (let i = 0; i < dots * way; i++) {
    const [x, y] = sample(i / dots);
    oval(c, x, y, 1.65, 1.65, "#ffdf9a");
  }
  const [x, y] = sample(way);
  glow(c, x, y, 32, "#ffd464d9");
  spark(c, x, y, 9.5, "#ffffe6");
  if (minutes) {
    c.globalAlpha *= smooth((way - 0.58) * 4.5);
    c.textAlign = "center";
    c.font = "500 " + (w < h ? 36 : 24) + "px Plex Sans";
    c.shadowBlur = 0;
    c.font = "540 " + (w < h ? 36 : 24) + "px Plex Sans";
    const measured = c.measureText("40 min").width * 0.57;
    const half = w < h ? 26 : 18;
    const x = w * 0.49, y = h * 0.38 - half * 1.88;
    c.fillStyle = "#132937d6";
    c.beginPath();
    c.roundRect(x - measured - 6, y - half, 2 * measured + 12, 2 * half, 2 * half);
    c.fill();
    c.textBaseline = "middle";
    c.shadowBlur = 4;
    c.fillStyle = "#fff6dc";
    c.fillText("40 min", x, y);
  }
  c.restore();
}

function geometry(w, h, dawn) {
  const ledge = h * 0.586;
  const lip = w * (w < h ? 0.336 : 0.366);
  const unit = min(0.165 * w, 0.154 * h);
  const bakery = { x: w - 0.627 * lip, y: ledge - h * 0.042, size: unit };
  return { w, h, lip, ledge, unit, dawn, bakery };
}

export function painting({ c, w, h, t, cache }, state) {
  const { dawn, close, walk, built, ink, flood, friends } = state;
  const now = isCalm ? 0.7 : t;
  const shape = geometry(w, h, dawn);
  const { lip, ledge, unit, bakery } = shape;
  const sun = h * 0.362;
  const scale = isCalm ? 1 : 1 + close * (w > h ? 1.3 : 1.21);
  const anchor = (depth) => {
    const zoom = 1 + (scale - 1) * depth;
    c.translate(w * 0.5, h * 0.485);
    c.scale(zoom, zoom);
    c.translate(-w * mix(0.5, 0.747, isCalm ? 0 : close * depth), -mix(h * 0.485, bakery.y - unit * 0.45, isCalm ? 0 : close * depth));
  };
  c.save();
  anchor(0.5);
  cache("sky", (g) => skyline(g, w, h, sun, dawn));
  c.restore();
  c.save();
  anchor(1);
  river(c, shape, now, cache);
  for (let i = 0; i < 10; i++) {
    const x = w * (0.25 + 0.52 * i / 10 + 0.03 * sin(now * 0.1 + i * 7.3));
    glow(c, x, ledge - unit * 0.65 + sin(i) * unit * 0.7, 0.145 * w, "#b8e4de1f", "#aec6c900", unit * 0.32);
  }
  cache("pines", (g) => {
    cliff(g, shape, false);
    cliff(g, shape, true);
    const dice = random(807);
    lodge(g, lip * 0.629, ledge - h * 0.036, unit * 0.79, !dawn, dice);
    lodge(g, bakery.x, bakery.y, bakery.size, true, dice, true);
    for (let j = 0; j < 80; j++) {
      const side = j % 2;
      const u = dice() * 0.81;
      const length = h * (0.095 + 0.28 * dice());
      const x = (0.06 + 0.8 * u) * lip;
      fir(g, side ? w - x : x, h * (0.88 + dice() * 0.35), length * (0.72 + 0.65 * (1 - u)), "#071c2a", "#50838f47", dice);
    }
    for (const [u, mult] of [[0.08, 0.39], [0.2, 0.27], [0.815, 0.32], [0.94, 0.44], [0.987, 0.5]]) {
      fir(g, u * w, h * 1.04, h * mult, "#071724", "#7c9f9e50", dice);
    }
  }, 0, 1.6);
  // White vapour bends and thins off the chimney.
  const wind = unit * 0.13;
  for (let i = 0; i < 20; i++) {
    const f = (i / 20 + now * 0.165) % 1;
    const x = bakery.x + unit * 0.28 - wind * f * (4 + 0.85 * cos(f * 9 + now * 0.5));
    const y = bakery.y - unit * (1.17 + f * 1.17);
    glow(c, x, y, (0.07 + 0.25 * f) * unit, "rgba(255,230,196," + (1 - f) * 0.16 + ")", "#ffffef00");
  }
  const lamp = bakery.x - 0.09 * unit;
  glow(c, lamp, bakery.y - unit * 0.25, 0.71 * unit, "rgba(255,156,56," + (0.36 + 0.02 * sin(now * 8)) + ")", "#ffbb5300");
  if (!built) spark(c, lamp + 5, bakery.y - 0.24 * unit, (5 + sin(now * 2)) * (0.42 + close), "#fffed0");
  // A pale mineral line at the same elevation on both walls.
  const { tide } = waterline(w, h);
  c.save();
  c.globalAlpha = 0.23 + 0.77 * flood;
  for (const dir of [-1, 1]) {
    const edge = w * 0.5 + dir * (w * 0.5 - lip * 1.03);
    line(c, [edge, tide, edge + 0.09 * dir * unit, tide + 0.02 * unit, edge + 0.22 * unit * dir, tide - 4, edge + 0.32 * unit * dir, tide + 1, edge + unit * 0.48 * dir, tide], "#e5e9d8", 3);
    if (flood) glow(c, edge + 0.1 * unit * dir, tide, 100, "#ffdf7b9d", "#ffeeaa00", 9);
  }
  c.restore();
  if (flood) {
    c.save();
    c.globalAlpha = flood;
    c.setLineDash([6, 8]);
    line(c, [lip, tide, w - lip, tide], "#ffe391", 2);
    c.restore();
  }
  detour(c, shape, state);
  span(c, shape, built ? 1 : ink, built);
  if (friends) {
    const start = lip - unit * 0.22, end = bakery.x - unit * 0.36;
    const x = mix(start, end, walk);
    const along = clamp((x - lip) / (w - 2 * lip));
    const y = ledge - 3 - sin(along * PI) * unit * 0.033 - smooth((x - (w - lip)) / (end - (w - lip))) * h * 0.027;
    const size = unit * 0.413;
    const gait = isCalm ? 0 : min(1, walk * 18, (1 - walk) * 18);
    nora(c, x, y, size, (x - start) / (size * 0.84), gait, now);
  }
  for (let k = 0; k < 4; k++) {
    glow(c, w * (0.35 + k * 0.09 + sin(now * 0.12 + k) * 0.06), h * (0.722 + k * 0.026), w * 0.19, "#8bc4ce18", "#bbdbee00", h * 0.06);
  }
  c.restore();
  const dice = random(1205);
  for (let i = 0; i < w * h / 4200; i++) {
    const d = 0.14 + dice() ** 3;
    const v = (dice() + now * 0.039 * d) % 1;
    const x = (dice() * w + now * (10 + 14 * d) + sin(i + now * d) * 11) % w;
    const y = v * h;
    oval(c, x, y, d * 1.56, d * 2.3, "rgba(245,253,237," + (0.16 + dice() * 0.43) * sin(v * PI) + ")", -0.5);
  }
  c.fillStyle = colors(c.createRadialGradient(w / 2, h * 0.42, min(w, h) * 0.19, w / 2, h * 0.47, Math.hypot(w, h) * 0.55), [[0, "#07182800"], [0.68, "#07182821"], [1, "#03102193"]]);
  c.fillRect(0, 0, w, h);
}

export function reach(film, options = {}) {
  const state = { dawn: false, close: 0, ink: 0, walk: 0, way: 0, minutes: false, built: false, flood: 0, friends: true, ...options };
  const page = print(film, "gorge", (frame) => painting(frame, state), state.opacity ?? 0);
  return Object.assign(page, {
    state,
    pan(key, to, seconds, ease = smooth) {
      const from = state[key];
      return film.during(seconds, (k) => (state[key] = mix(from, to, ease(k))));
    },
    light() {
      const { w, h, unit } = page.size;
      const { bakery } = geometry(w, h, state.dawn);
      const near = isCalm ? 0 : state.close;
      const scale = 1 + near * (w > h ? 1.3 : 1.21);
      const x = w * 0.5 + scale * (bakery.x - bakery.size * 0.09 - w * mix(0.5, 0.747, near));
      const y = h * 0.485 + scale * (bakery.y - bakery.size * 0.24 - mix(h * 0.485, bakery.y - bakery.size * 0.45, near));
      return { x: x * unit, y: y * unit, size: 15 * unit * scale };
    },
  });
}

// Both the rescue and the model review use this exact view, including the
// time of day and the coordinates of the light mark on the stone.
export function summerPhoto() {
  const panel = document.createElement("canvas");
  const w = panel.width = 1296, h = panel.height = 744;
  const c = panel.getContext("2d");
  c.lineCap = c.lineJoin = "round";
  const cache = (_, paint) => {
    c.save();
    paint(c);
    c.restore();
  };
  painting({ c, w, h, cache, t: 4.4 }, { flood: 1, dawn: true, close: 0, way: 0, ink: 0, walk: 0, friends: false });
  return panel;
}
export function waterline(w, h) {
  const { lip, ledge, unit } = geometry(w, h, true);
  return { left: lip, right: w - lip, deck: ledge, tide: ledge + unit * 0.68 };
}
