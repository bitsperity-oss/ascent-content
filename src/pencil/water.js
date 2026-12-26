// The same mountain pass, first for the delivery and then for the
// people downstream. A counterfactual, with no numerical water data.
import { colors, glow, isCalm, line, oval, plane, random, smooth, tau, tooth } from "../../shared/together/print.js";
import { box, letter, sans } from "../../shared/together/typeset.js";
import { fir, lodge, skyline } from "../../shared/together/reach.js";

const { sin, cos, min } = Math;
const sun = "#ffda8b", cream = "#fff2cc", moss = "#98ebcb", coral = "#ffb78d";

function landscape(c, w, h, river) {
  skyline(c, w, h, h * 0.369, false);
  const randomAt = random(896);
  // Terraces further back catch the last light through a curtain of rain.
  for (let i = 0; i < 5; i++) {
    const ink = ["#4a7880", "#245364", "#25495a", "#213e4a", "#1a303e"][i];
    const off = randomAt() * 6;
    const y = (v) => h * (0.36 + i * 0.06 + 0.074 * sin(off + v * 3.7) + 0.012 * sin(v * 16));
    const ring = [0, h + 5];
    for (let j = 0; j <= 126; j++) {
      const t = j / 126;
      ring.push(w * t, y(t));
      const size = min(w, h) * (0.027 + i * 0.013) * (0.22 + randomAt());
      fir(c, w * t, y(t) + 3, size, ink, "#aac6bb38", randomAt);
    }
    plane(c, [...ring, w, h + 5], ink);
  }
  const shade = colors(c.createLinearGradient(0, 0, 0, h), [[0, "#0b1828ff"], [0.214, "#13293877"], [0.35, "#323d4300"], [0.524, "#32595933"], [0.67, "#17333e9a"], [0.89, "#0c1727ed"], [1, "#0c1323ff"]]);
  c.fillStyle = shade;
  c.fillRect(0, 0, w, h);
  for (let j = 0; j < 202; j++) {
    const x = w * randomAt(), y = (0.463 + randomAt() * 0.28) * h;
    line(c, [x, y, x + randomAt() * 50, y - 6 - 4 * randomAt()], j % 3 ? "#aad5ac12" : "#f7e6ac19", 1.6);
  }
  if (!river) {
    const y = h * 0.533, u = w / 1150;
    for (const [dy, color, width] of [[6, "#102133", 43], [2, "#7b6952", 43], [0, "#c7a779", 33]]) {
      line(c, [-4, y + dy, w + 4, y + dy], color, width * u);
    }
    for (let i = 0; i < 192; i++) {
      const x = w * randomAt(), fy = y + u * (randomAt() - 0.5) * 28;
      line(c, [x, fy, x + u * randomAt() * 41, fy], "#43353360", 1.48 * u);
    }
    const p = min(w * 0.106, h * 0.144);
    lodge(c, w * 0.888, y - u * 19, p * 0.88, true, randomAt, true);
    for (const k of [0.071, 0.725, 0.779, 0.961]) {
      fir(c, w * k, y - u * 14, p * (0.62 + randomAt() * 0.54), "#102c36", "#76c3ab65", randomAt);
    }
  }
  const rnd = random(69);
  for (const dir of [-1, 1]) {
    const x = dir < 0 ? 0 : w;
    for (let i = 0; i < 12; i++) {
      const dx = i * 0.019 * w, start = h * (0.82 + rnd() * 0.11);
      const size = h * (0.08 + 0.18 * rnd()) * (1 - 0.5 * i / 12);
      fir(c, x - dir * dx, start, size, "#0a1e2b", "#6db3b54a", rnd);
    }
  }
  tooth(c, w, h, 0.053);
}

function delivery(c, x, y, unit) {
  c.save();
  c.translate(x, y);
  c.scale(unit, unit);
  oval(c, -9, -1, 102, 9.5, "#4c2b21b2");
  box(c, -104, -23, 167, 10, 4, "#1c2834");
  for (let i = 0; i < 5; i++) {
    const j = -34 - 8.6 * i;
    box(c, -103, j, 119, 8.7, 1, i % 2 ? "#c27f42" : "#e4aa64");
    line(c, [-99, j, 15, j], "#ffd288", 1.58);
    line(c, [10, j, 10, j + 8], "#4f2c23", 2);
  }
  for (const px of [-79, -8]) box(c, px, -69, 5, 50, 1, "#745034");
  plane(c, [18, -73, 52, -73, 73, -45, 80, -42, 80, -18, 18, -18], "#ee8052");
  plane(c, [28, -67, 51, -67, 68, -43, 28, -43], "#142e43");
  plane(c, [34, -64, 49, -64, 51, -59, 33, -50], "#a3d8d8a1");
  box(c, 21, -79, 35, 7, 2, "#fdbc77");
  box(c, 23, -38, 12, 4, 1, "#622c26");
  box(c, 74, -36, 8, 11, 1, "#fff09a");
  for (const x of [-80, -48, 47]) {
    oval(c, x, -12, 15, 15, "#1d1b27");
    oval(c, x, -12, 9.2, 9.2, "#936345");
    oval(c, x, -12, 5.3, 5.3, "#eeb36c");
  }
  glow(c, 86, -32, 54, "#ffc97091");
  plane(c, [81, -28, 196, -67, 236, 1, 81, -34], "#ffdf8c33");
  c.restore();
}

export function gale({ c, w, h, cache, tall, t }, s, de) {
  const mid = w / 2;
  const u = min(w / 961, h / 810);
  const y = h * 0.531;
  cache("pass", (g) => landscape(g, w, h, false));
  const dist = isCalm ? 1 : smooth(t / 4.3);
  delivery(c, w * (0.22 + 0.107 * dist), y, u);
  const lean = isCalm ? 0 : sin(t * 3.81) * 0.071 * (1 - s.tree);
  c.save();
  c.translate(w * 0.66, y + 23 * u);
  c.rotate(-0.15 - s.tree ** 2 * 1.27 + lean);
  line(c, [0, 0, 0, -166 * u], "#553523", 26 * u);
  line(c, [-7 * u, -5, -6 * u, -154 * u], "#edb261", 6 * u);
  fir(c, 0, -40 * u, 154 * u, "#112934", "#7bb5ae", random(530));
  c.restore();
  if (s.tree > 0) {
    glow(c, w * 0.655, y + 17 * u, 46 * u, "#d3975588");
    oval(c, w * 0.66, y + 22 * u, 12 * u, 21 * u, "#f2ae66", -0.07);
    oval(c, w * 0.66, y + 22 * u, 8 * u, 12 * u, "#946143", -0.07);
  }
  const wind = random(4010);
  for (let i = 0; i < 295; i++) {
    const speed = 0.22 + wind() * 0.19;
    const d = isCalm ? 0 : t * speed;
    const x = w * ((wind() + d * 1.5) % 1);
    const y = h * ((wind() + d * 0.91) % 1);
    const r = wind() * 17;
    line(c, [x, y, x + 1.8 * r, y + r], "#bcd2d92c", 1.32);
  }
  letter(c, de ? "Der Pass ist gesperrt" : "The pass is blocked", mid, h * 0.119, tall ? 55 : 48, cream, w * 0.878);
  if (s.sign > 0) {
    c.save();
    c.globalAlpha *= s.sign;
    const price = de ? "1 Brett   ·   10 €   →   18 €" : "1 board   ·   €10   →   €18";
    letter(c, price, mid, h * 0.653, tall ? 54 : 47, sun, w * 0.918);
    c.restore();
  }
  if (s.ask > 0) {
    c.save();
    c.globalAlpha *= s.ask;
    letter(c, de ? "2 Bretter   ·   ? " : "2 boards   ·   ?", mid, h * 0.741, tall ? 42 : 36, cream, w * 0.87, sans);
    c.restore();
  }
}

function wheel(c, x, y, radius, angle) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  for (const [r, ink] of [[1, "#623a2a"], [0.94, "#dea05c"], [0.81, "#182736"]]) oval(c, 0, 0, radius * r, radius * r, ink);
  for (let i = 0; i < 12; i++) {
    c.rotate(tau / 12);
    line(c, [0, radius * 0.1, 0, radius], "#9e562b", radius * 0.087);
    line(c, [0, radius * 0.72, radius * 0.23, radius * 0.88], "#ffca7e", radius * 0.117);
  }
  oval(c, 0, 0, radius * 0.25, radius * 0.25, sun);
  oval(c, 0, 0, radius * 0.128, radius * 0.128, "#684333");
  c.restore();
}
function run(h, u) {
  return h * (0.508 + 0.094 * u + 0.027 * sin(11 * u));
}
function bed(c, w, h, k) {
  landscape(c, w, h, true);
  const pts = [];
  for (let i = 0; i <= 160; i++) {
    const u = (i - 4) / 152;
    pts.push(w * u, run(h, u));
  }
  for (const [width, ink] of [[107, "#0b2232"], [101, "#46665e"], [95, "#a29f79"], [89, "#14536d"], [70, "#14809a"], [40, "#42a9b5"]]) {
    line(c, pts, ink, k * width);
  }
  const dice = random(4771);
  for (let i = 0; i < 668; i++) {
    const u = dice();
    const dy = (dice() > 0.5 ? 1 : -1) * (44 + dice() ** 3 * 44);
    const r = (2 + 5.3 * dice()) * k;
    const x = w * u, y = run(h, u) + dy * k;
    oval(c, x, y, r, r * 0.41, "#102333ab", -0.07);
    oval(c, x - 0.1, y - 1.1, r, r * 0.38, ["#74837b", "#384e58", "#b8a47f", "#25434d"][i % 4], -0.12);
  }
  // Workshop and sluice near the head of the valley.
  const gate = 0.218 * w, bank = run(h, 0.218);
  lodge(c, gate - 51 * k, bank - 53 * k, k * 109, true, dice, true);
  const x = 0.785 * w, y = run(h, 0.785);
  for (const [dx, dy, size] of [[73, -86, 70], [-71, -82, 71], [22, -52, 94]]) lodge(c, x + dx * k, y + dy * k, size * k, true, dice);
  line(c, [gate + 27 * k, bank - 75 * k, gate + 61 * k, bank - 75 * k, gate + 61 * k, bank - 23 * k], "#5c4034", 21 * k);
  line(c, [gate + 27 * k, bank - 80 * k, gate + 65 * k, bank - 80 * k, gate + 65 * k, bank - 25 * k], "#e7b577", 4 * k);
  for (const dx of [-28, 8, 41]) line(c, [x + dx * k, y - 63 * k, x + dx * k, y - 11 * k], "#663e2b", 6 * k);
  for (let j = 0; j < 5; j++) box(c, x - 42 * k, y - 51 * k + j * 7 * k, 92 * k, 6 * k, k, j % 2 ? "#d99750" : "#b47f46");
}

function filter(c, x, y, size, installed) {
  c.save();
  c.translate(x, y);
  c.scale(size, size);
  c.globalAlpha *= installed;
  c.shadowBlur = 12;
  c.shadowColor = "#102332aa";
  box(c, -24, -31, 48, 62, 3, "#ffda8b");
  box(c, -18, -25, 36, 50, 1, "#20364a");
  for (let j = -2; j < 3; j++) {
    line(c, [j * 6, -23, j * 6, 23], "#aedcd4", 1.45);
    line(c, [-16, j * 8, 16, j * 8], "#aedcd4", 1.45);
  }
  for (const j of [-1, 1]) box(c, -30, j * 31 - 4, 60, 8, 1, "#966339");
  c.restore();
}

function ledger(c, x, y, u, title, caption, ink, right, strong) {
  if (strong <= 0) return;
  c.save();
  c.globalAlpha *= strong;
  c.translate(x, y);
  c.rotate(right ? 0.037 : -0.046);
  c.scale(u, u);
  c.shadowColor = "#0e141b66";
  c.shadowBlur = 15;
  box(c, -169, -55, 338, 110, 4, "#ffe8b7");
  c.shadowBlur = 0;
  box(c, -162, -48, 324, 96, 2, "#875334af", 1.4);
  line(c, [-143, 0, 143, 0], "#72472461", 1);
  letter(c, title, 0, -23, 30, "#362c36", 298, sans);
  letter(c, caption, 0, 24, 31, ink, 304, sans, "center", 590);
  c.restore();
}

export function banks({ c, w, h, tall, cache, t }, s, de) {
  const mid = w / 2;
  const u = min(h / 839, w / 838);
  const size = min(h / 780, w / 817);
  const clock = isCalm ? 4.12 : t;
  const outletX = 0.218 * w + 61 * u, first = outletX / w;
  cache("brook", (g) => bed(g, w, h, u));
  const d = random(1134);
  // Individual flecks follow the current; the first coloured one
  // reaches the village at the word "downstream".
  for (let i = 0; i < 184; i++) {
    const x = (d() + clock * (0.073 + 0.042 * d())) % 1;
    const length = (0.004 + d() ** 2 * 0.023);
    const dy = (d() - 0.5) * 73 * u;
    line(c, [w * x, run(h, x) + dy, w * (x + length), run(h, x + length) + dy], "#e0f6da83", (0.95 + d() * 1.67) * u);
  }
  if (s.plume > 0) {
    for (let i = 0; i < 264; i++) {
      const flow = (d() + clock * (0.073 + 0.042 * d())) % 1;
      const x = first + flow * (1 - first);
      const dx = x - first;
      const side = (d() - 0.5) * min(68, 6 + dx * 280);
      const cy = run(h, x) + u * (side - 21 * Math.exp(-dx * 33));
      const length = d() * 26 + 8;
      c.save();
      const plume = smooth((s.plume - flow) * 11);
      c.globalAlpha *= plume * (1 - 0.93 * smooth((s.clean - flow) * 13)) * 0.81;
      oval(c, x * w, cy, length * u, u * (4 + d() * 6), i % 4 ? "#a75828b5" : "#c282418c", 0.202 * cos(x * 11));
      c.restore();
    }
  }
  const gate = 0.218 * w;
  const y = run(h, 0.218);
  wheel(c, gate - u * 13, y - 52 * u, 49 * u, clock * 0.73);
  filter(c, outletX, y - 48 * u, u * (1.22 - 0.22 * s.filter), s.filter);
  const tag = s.named || s.shared > 0.2 ? de ? "Externe Kosten" : "External costs"
    : de ? "Wer hört die Pumpe?" : "Who hears the pump?";
  letter(c, tag, mid, h * 0.113, tall ? 55 : 47, cream, w * 0.9);
  const bill = s.filter > 0.24;
  if (s.receipt) {
    const gap = min(w * 0.244, 323 * size);
    const at = h * (tall ? 0.255 : 0.25);
    for (const dir of [-1, 1]) {
      const after = dir > 0;
      const x = mid + gap * dir;
      const root = after ? w * 0.79 : w * 0.192;
      c.save();
      c.globalAlpha *= s.receipt;
      c.setLineDash([5, 6]);
      line(c, [x, at + size * 45, root, run(h, root / w) - 109 * u], "#fff3bf8a", 1.9);
      c.restore();
      const place = after ? de ? "Dorf" : "Village" : de ? "Werkstatt" : "Workshop";
      const what = bill ? after ? de ? "Wie viel gespart?" : "Savings?" : de ? "Filterkosten?" : "Filter cost?"
        : after ? de ? "Reinigung" : "Water treatment" : de ? "Holz und Arbeit" : "Wood and labour";
      ledger(c, x, at, size, place, what, after ? "#884027" : "#176267", after, s.receipt);
    }
  }
  c.save();
  c.globalAlpha *= s.external;
  const text = s.shared ? de ? "Messwerte und Rechnungen teilen" : "Share readings and bills"
    : de ? "Die Nachbarn zahlen" : "The neighbours pay";
  letter(c, text, mid, h * 0.743, tall ? 41 : 33, s.shared ? moss : coral, w * 0.903, sans);
  c.restore();
}
