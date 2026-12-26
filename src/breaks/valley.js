// From one key ring to several houses. A warm window starts the second
// half of the shot, then travels the same way as the knowledge about the oven.
import { colors, glow, isCalm, line, mix, oval, plane, random, smooth, spark, tau, tooth } from "../../shared/together/print.js";
import { loaf, plank, steam } from "../../shared/together/bread.js";
import { arc, letter, sans } from "../../shared/together/typeset.js";
import { fir, lodge, skyline } from "../../shared/together/reach.js";
import { key } from "./timber.js";

const { sin, cos, min, PI } = Math;
const sun = "#ffda8b", cream = "#fff2cc", moss = "#93eccf";

function landscape(c, w, h, dawn, y) {
  skyline(c, w, h, h * 0.41, dawn);
  const d = random(461);
  for (let layer = 0; layer < 3; layer++) {
    const ink = ["#214254", "#193646", "#122732"][layer];
    const bed = [-1, h];
    for (let x = -22; x < w + 23; x += 16) {
      const z = y + (layer - 2) * 32 + 11 * sin(0.0071 * x + layer) + 35 * cos(0.012 * x - layer);
      bed.push(x, z);
      const size = 27 + d() ** 2 * h * (0.117 + (layer === 2 ? 0.055 : 0));
      fir(c, x, z + 25, size, ink, "#93cda66e", d);
    }
    plane(c, [...bed, w, h], ink);
  }
  for (let j = 0; j < 17; j++) {
    const x = w * d(), r = 9 + d() * 48;
    glow(c, x, y + 36 + d() * 28, r * 2.5, "#a9f6b424", "#aff3cd00", r * 0.3);
  }
  c.fillStyle = colors(c.createLinearGradient(0, 0, 0, h), [
    [0, "#03182b"], [0.252, "#0e1c3588"], [0.414, "#0b223100"], [0.624, "#07182b62"], [1, "#071625"],
  ]);
  c.fillRect(0, 0, w, h);
  tooth(c, w, h, 0.04);
}

function ring(c, x, y, radius, alpha, locked) {
  c.save();
  c.globalAlpha *= alpha;
  c.translate(x, y);
  c.scale(radius / 86, radius / 86);
  for (const [dy, color] of [[4, "#6c4221"], [0, "#f2bc64"], [-2, "#f8eab9"]]) {
    c.beginPath();
    c.ellipse(0, dy, 87, 42, -0.18, 0, tau);
    c.lineWidth = dy === -2 ? 2 : 9;
    c.strokeStyle = color;
    c.stroke();
  }
  if (locked) {
    c.globalAlpha *= locked;
    glow(c, 0, -49, 86, "#ff997b90");
    for (const i of [-1, 1]) {
      line(c, [i * 19, -76, -i * 19, -38], "#50221f", 15);
      line(c, [i * 19, -76, -i * 19, -38], "#ff986e", 9);
    }
  }
  c.restore();
}

function check(c, x, y, visible) {
  if (visible <= 0) return;
  c.save();
  c.globalAlpha *= visible;
  oval(c, x, y, 19, 19, "#123a3d");
  line(c, [x - 8, y, x - 1, y + 8, x + 12, y - 10], moss, 4.7);
  c.restore();
}

export function ownership({ c, w, h, tall, cache, t }, s, de) {
  const { gather, close, apart, dawn, distant, fifth, saving } = s;
  const mid = w / 2, base = h * 0.493;
  const dx = min(w * 0.317, 409);
  const size = min(dx * 0.52, h * 0.209);
  const k = min(w / 929, h / 778);
  const hand = (i) => mid + (i - 1) * dx;
  const tone = [sun, "#ffb382", moss];
  const still = isCalm ? 4 : t;
  if (dawn < 1) cache("night", (g) => landscape(g, w, h, false, base));
  if (dawn > 0) {
    c.save();
    c.globalAlpha = dawn;
    cache("morning", (g) => landscape(g, w, h, true, base));
    c.restore();
  }
  const route = [0, 1, 2].map((i) => smooth(distant * 2.97 - i * 0.92));
  for (let i = 0; i < 3; i++) {
    const x = hand(i), y = base + (i === 1 ? -0.13 : 0.06) * size;
    const glowUp = route[i];
    const lit = close * (1 - apart) > 0.5 ? false : dawn < 0.35 || glowUp > 0.55;
    const light = lit ? "#ffd2669b" : "#6f8cd32e";
    glow(c, x, y - size * 0.35, size * 1.13, light);
    lodge(c, x - size * 0.05, y, size, lit, random(1022 + i), i === 0);
    if (glowUp > 0.01) {
      c.save();
      c.globalAlpha = glowUp;
      const X = x - size * 0.288, Y = y - size * 0.291;
      glow(c, X, Y, size * 0.53, "#ffd367a8");
      spark(c, X, Y, 14 + sin(still * 1.22));
      c.restore();
    }
    if (i > 0 && route[i - 1] > 0) {
      const a = hand(i - 1) + size * 0.56, b = x - size * 0.46;
      const level = y - size * 0.63;
      const span = 0.07 * h;
      c.save();
      c.globalAlpha = route[i - 1];
      arc(c, a, level, (a + b) / 2, level - 2 * span, b, level, "#ffd4879e", 2);
      const z = route[i];
      if (!isCalm) spark(c, mix(a, b, z), level - 4 * z * (1 - z) * span, 14, cream);
      c.restore();
    }
  }
  const top = de ? "Wer hat Zugang?" : "Who controls access?";
  const part = apart > 0.55 ? de ? "Eigene Schlüssel · eigene Prüfung" : "Own keys · independent checks"
    : close > 0.55 ? de ? "Ein Anbieter kann alle sperren" : "One provider can block everyone"
    : de ? "Verwahrung bei einem Anbieter" : "One custodian";
  if (dawn < 1) {
    c.save();
    c.globalAlpha = 1 - dawn;
    letter(c, top, mid, h * 0.113, tall ? 55 : 48, cream, 0.89 * w);
    letter(c, part, mid, h * 0.19, tall ? 36 : 28, moss, 0.89 * w, sans);
    const y = h * (tall ? 0.652 : 0.674);
    const at = gather * (1 - apart);
    ring(c, mid, y - 18 * k, k * 86, at, close);
    for (let i = 0; i < 3; i++) {
      const a = (i - 1) * 0.744;
      const x = mix(hand(i), mid + (i - 1) * (92 * k), at);
      const py = y + at * (isCalm ? 0 : (1 - Math.abs(i - 1)) * 29) * k;
      key(c, x, py, k * mix(1.13, 0.91, at), mix(-0.2, PI / 2 - a, at), tone[i]);
      check(c, hand(i) + 65 * k, y + 45 * k, smooth(apart * 3 - 1.9));
    }
    c.restore();
  }
  if (dawn <= 0) return;
  c.save();
  c.globalAlpha = dawn;
  letter(c, de ? "Das fünfte Brot" : "The fifth loaf", mid, h * 0.112, tall ? 63 : 49, cream, 0.86 * w);
  const label = de ? "Idas Budget · 40 Münzen" : "Ida’s budget · 40 coins";
  letter(c, label, mid, h * 0.198, tall ? 35 : 28, moss, 0.84 * w, sans);
  const y = h * (tall ? 0.666 : 0.674);
  const width = min(w * 0.159, h * 0.205);
  c.save();
  c.beginPath();
  c.rect(0, h * 0.574, w, h * 0.426);
  c.clip();
  cache("table", (g) => {
    plank(g, w, h);
    const edge = h * 0.574;
    line(g, [0, edge + 2, w, edge + 2], "#fddc98a4", 3);
    const shade = colors(g.createLinearGradient(0, edge, 0, h), [[0, "#2a110707"], [0.41, "#1c1219a8"], [1, "#0d1226"]]);
    g.fillStyle = shade;
    g.fillRect(0, edge, w, h);
  });
  c.restore();
  for (let j = 0; j < 5; j++) {
    const x = mid + (j - 1.5 - fifth * 0.5) * width * 1.083;
    const f = j === 4 ? fifth : 1;
    if (f <= 0) continue;
    const py = y - (1 - f) * (isCalm ? 0 : 1.4) * width;
    c.save();
    c.globalAlpha *= f;
    if (j === 4) {
      glow(c, x, py, width, "#ffc66ac3", "#ffac3600", width * 0.68);
      steam(c, x, py - width * 0.24, width * 0.98, still);
    }
    loaf(c, x, py, width, sin(1.63 * j) * 0.27, j);
    c.restore();
  }
  const formula = saving > 0.55 ? "40 ÷ 8 = 5" : "40 ÷ 10 = 4";
  letter(c, formula, mid, h * 0.792, tall ? 58 : 42, saving > 0.55 ? sun : cream, w * 0.76);
  c.restore();
}
