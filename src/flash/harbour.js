// Ferry lights hang over a still inlet. Each light has exactly one owner
// and remains in its own channel, even while the balance moves.
import { colors, glow, isCalm, line, mix, oval, plane, random, smooth, spark, tau, tooth } from "../../shared/together/print.js";
import { arc, letter, sans } from "../../shared/together/typeset.js";
import { fir, lodge } from "../../shared/together/reach.js";
import { loaf, steam } from "../../shared/together/bread.js";

const { sin, cos, min, max, abs, PI } = Math;
const sun = "#ffc374", ice = "#81eddd", milk = "#fff3d4", cloud = "#d2dfef";
const fire = ["#ffba61", "#f7e288", "#a0ead0", "#86dcfc"];

function strand(c, w, h, back) {
  const d = random(527);
  const shore = h * 0.531;
  c.fillStyle = colors(c.createLinearGradient(0, 0, 0, h), [
    [0, "#0b1329"], [0.23, "#342f54"], [0.43, "#806881"], [0.545, "#eea780"],
    [0.563, "#50586e"], [0.71, "#1c2b43"], [1, "#0c1123"],
  ]);
  c.fillRect(0, 0, w, h);
  glow(c, w / 2, shore, 0.49 * w, "#ffe199b0", "transparent", h * 0.168);
  for (let j = 0; j < 140; j++) {
    const x = w * d(), y = h * d() * 0.47;
    const r = 0.35 + d() ** 3 * 1.65;
    oval(c, x, y, r, r, "#f9ffff83");
    if (r > 1.6) spark(c, x, y, 4, "#ffeac1a8");
  }
  for (let j = 0; j < 21; j++) {
    const x = w * d(), y = h * (0.32 + d() * 0.11);
    glow(c, x, y, (0.18 + d() * 0.27) * w, "#3b365833", "#46405200", h * (0.033 + d() * 0.073));
  }
  for (let j = 0; j < 4; j++) {
    const rock = [0, shore + 15];
    let last = 0;
    for (let x = 0; x < w + 18; x += 14) {
      const along = x / w;
      const cliff = abs(along - 0.5);
      const high = 0.54 * (1 - (j + 1) * 0.132);
      last = last * 0.77 + (d() - 0.5) * 0.026;
      const y = shore - h * max(0, last + cliff * high + 0.046 * sin(18 * along + 1.87 * j) * (1 - j * 0.126));
      rock.push(x, y);
    }
    const ink = ["#615b74", "#413f61", "#262e49", "#17273d"][j];
    const start = shore - 0.26 * h;
    plane(c, [...rock, w, shore + 18], colors(c.createLinearGradient(0, start, 0, shore), [[0, ink], [0.8, ink], [1, "#4b5364"]]));
  }
  for (let i = 0; i < 2; i++) {
    c.save();
    if (i) {
      c.translate(w, 0);
      c.scale(-1, 1);
    }
    const day = w * (i ? 0.41 : 0.36);
    const coast = [0, shore + 22];
    for (let x = 0; x <= day; x += 13) {
      const left = 1 - x / day;
      const y = shore - h * left ** 2 * 0.122 + 4 * sin(x * 0.046) + 3 * d();
      fir(c, x, y + 9, 17 + d() * (h * 0.144 * left), "#122336", "#9d94802d", d);
      coast.push(x, y);
    }
    plane(c, [...coast, day, shore + 18], "#112034");
    c.restore();
  }
  c.fillStyle = colors(c.createLinearGradient(0, shore, 0, h), [[0, "#8b7882"], [0.11, "#475975"], [0.49, "#1f2944"], [1, "#0b182c"]]);
  c.fillRect(0, shore, w, h - shore);
  for (let i = 0; i < 1940; i++) {
    const x = d() * w;
    const f = d() ** 1.8;
    const y = mix(shore, h, f);
    const mask = abs(x / w - 0.5) < 0.1 * d() + 0.025 && f < 0.36;
    const length = (3 + 0.06 * w * f) * d() + 1;
    line(c, [x, y, x + length, y + 0.6 - d()], mask ? "#ffcc8974" : d() < 0.5 ? "#e3d8d137" : "#1217362d", 0.35 + d() ** 2 * 2);
  }
  for (const p of [0.137, 0.863]) {
    const x = w * p;
    const width = min(w * 0.122, h * 0.145);
    const y = shore - 14;
    const rocks = [-1.4, 0.0, -0.78, -0.2, -0.24, -0.11, 0.7, -0.18, 1.45, 0.03, 0.31, 0.19, -0.33, 0.18];
    plane(c, rocks.map((r, i) => r * width + (i % 2 ? y : x)), "#141b31");
    lodge(c, x, y, width, true, d, p > 0.5);
    for (let j = 0; j < 73; j++) {
      const z = d() ** 1.65, ty = shore + 9 + z * 0.17 * h;
      const tx = x + sin(j * 2.6) * width * 0.24;
      line(c, [tx - d() * 25, ty, tx + d() * 17, ty + d()], "#ffe397" + (z > 0.5 ? "13" : "59"), d() * 2.8);
    }
  }
  // Fade the more detailed coast when the accounting overlay takes over.
  if (back) {
    c.fillStyle = "#0e1b34d6";
    c.fillRect(0, 0, w, h);
  }
  c.fillStyle = colors(c.createLinearGradient(0, 0, 0, h), [[0, "#08142682"], [0.39, "#1216314a"], [0.64, "#0c132904"], [0.845, "#080c21bb"], [1, "#101527"]]);
  c.fillRect(0, 0, w, h);
  tooth(c, w, h, 0.044);
}

function light(c, x, y, r, ink, t = 0, bright = 0) {
  const radius = r * (1 + 0.025 * sin(t));
  glow(c, x, y, radius * (3 + bright), ink + (bright > 0 ? "9e" : "57"));
  oval(c, x, y, radius + 1.5, radius + 2.4, "#342036");
  oval(c, x, y, radius, radius, ink);
  const glass = colors(c.createRadialGradient(x, y, 0, x, y, radius), [
    [0, "#ffffffed"], [0.35, "#fffae096"], [0.7, "#1c335014"], [1, "#30245268"],
  ]);
  oval(c, x, y, radius, radius, glass);
  arc(c, x - 0.75 * radius, y, x - 0.67 * radius, y - 0.72 * radius, x - 0.2 * radius, y - 0.74 * radius, "#ffffffca", max(1.05, r * 0.135));
  if (bright > 0.6) spark(c, x, y, 1.13 * radius, milk);
}

function connect(c, from, to, y, high, shade, progress, size) {
  if (progress === 0) return;
  const x = mix(from, to, progress);
  const py = y - high * sin(PI * progress);
  const pts = [from, y];
  for (let j = 1; j <= 54; j++) {
    const u = (j / 54) * progress;
    pts.push(mix(from, to, u), y - high * sin(PI * u));
  }
  line(c, pts, shade + "39", 9);
  line(c, pts, shade, 2.35);
  light(c, x, py, size, shade, 3.8, progress < 1 ? 1 : 0.2);
}

function tag(c, text, x, y, size, color, width) {
  c.save();
  c.shadowBlur = 12;
  c.shadowColor = "#070c1e";
  c.shadowOffsetY = 3;
  letter(c, text, x, y, size, color, width);
  c.restore();
}

export function direct({ c, w, h, tall, cache, t }, s, de) {
  const [left, right] = s.channel;
  const { price } = s;
  const total = left + right;
  const mid = w / 2, level = h * 0.549;
  const ends = [w * 0.135, w * 0.865];
  const unit = min(w / 860, h / 801);
  const still = isCalm ? 3.6 : t;
  const r = min(23 * unit, w * 0.024);
  cache("bay", (g) => strand(g, w, h, false));
  const title = s.liquidity >= 0.64 ? de ? "Liquidität" : "Liquidity" : de ? "Ein Kanal" : "One channel";
  letter(c, title, mid, h * 0.102, tall ? 68 : 51, milk, w * 0.93);
  const count = total + (de ? " Lichtpunkte" : " points of light");
  letter(c, count, mid, h * 0.187, tall ? 35 : 28, cloud, w * 0.81, sans);
  const half = min(w * 0.403, 499);
  const a = mid - half, b = mid + half;
  const gap = 2 * half / (total + 0.6);
  const space = 2 * half - gap * (total - 1);
  const boundary = (i) => a + gap * i + (i >= left ? space : 0);
  const y = h * 0.649;
  line(c, [a - gap * 0.55, y, b + gap * 0.55, y], "#0f172b", 9.5 * unit);
  line(c, [a - gap * 0.55, y - 2, b + gap * 0.55, y - 2], "#7a90a8", 2 * unit);
  for (let r = 0; r < 2; r++) {
    const x = r ? b + gap * 0.55 : a - gap * 0.55;
    line(c, [x, y - 11 * unit, x, y + 11 * unit], "#ccb283", 7);
  }
  for (let i = 0; i < total; i++) {
    const amount = i < left ? s.left : s.right;
    const order = i < left ? left - 1 - i : total - i - 1;
    const x = boundary(i);
    const fill = smooth(amount * (i < left ? left + 1 : right + 1) - order);
    c.save();
    c.globalAlpha *= 0.16 + fill * 0.84;
    const color = i < left ? sun : ice;
    const pulse = i < left ? 0 : s.direction * (i >= total - price ? 0.97 : 0.14);
    light(c, x, y, r, color, still * 1.1 + i * 0.52, pulse);
    c.restore();
  }
  for (const k of [0, 1]) {
    const x = ends[k], wide = w * 0.227;
    const who = k ? "Tomás" : "Ida";
    const ink = k ? ice : sun;
    tag(c, who, x, h * (tall ? 0.391 : 0.315), (tall ? 51 : 38) * unit, milk, wide);
    c.save();
    c.globalAlpha = k ? s.right : s.left;
    tag(c, String(s.channel[k]), x, level + 0.023 * h, tall ? 57 : 48, ink, wide);
    c.restore();
  }
  const span = min(w * 0.26, 245);
  if (s.loaf > 0) {
    c.save();
    c.globalAlpha *= s.loaf;
    const x = mid, py = h * (tall ? 0.336 : 0.336);
    const width = min(span, h * 0.247);
    const shift = (1 - s.loaf) * (isCalm ? 0 : 53);
    loaf(c, x, py - shift, width * 0.9, 0.04, 1);
    steam(c, x, py - width * 0.28, width, still);
    tag(c, price + (de ? " Punkte" : " points"), x, py + 0.43 * width, tall ? 42 : 31, milk, w * 0.31);
    c.restore();
  }
  if (s.direction > 0) {
    const answer = de ? "Tomás kann 5 senden" : "Tomás can send 5";
    const miss = de ? "Ida fehlen " + (price - left) : "Ida needs " + (price - left) + " more";
    c.save();
    c.globalAlpha *= s.direction;
    letter(c, answer, w * 0.714, h * 0.742, tall ? 33 : 31, ice, w * 0.44, sans);
    c.globalAlpha *= s.short;
    letter(c, miss, w * 0.226, h * 0.742, tall ? 33 : 31, sun, w * 0.368, sans);
    c.restore();
  }
  if (s.detour > 0) {
    // At the end two more lights unexpectedly come on. The very
    // next picture will show who lives in those two houses.
    const u = s.detour;
    c.save();
    c.globalAlpha = u;
    const fy = h * 0.522;
    const lift = h * 0.232;
    const path = [[w * 0.175, fy], [w * 0.29, fy - lift], [w * 0.71, fy - lift], [w * 0.825, fy]];
    for (let i = 0; i < 3; i++) {
      const [x0, y0] = path[i], [x1, y1] = path[i + 1];
      const amount = smooth(u * 3 - i);
      const x = mix(x0, x1, amount), y = mix(y0, y1, amount);
      line(c, [x0, y0, x, y], sun + "54", 8);
      line(c, [x0, y0, x, y], milk, 2);
      if (amount > 0) light(c, x, y, i === 2 ? 8 : 15, sun, still, amount);
    }
    c.restore();
  }
}

function rail(c, mid, y, width, tall, from, to, start, end, amount, i, u, t) {
  const count = start[0] + start[1];
  const pitch = width / (count + 1);
  const r = min(19, pitch * 0.39);
  const x = (n, b) => mid - width / 2 + pitch * (n + (n < b ? 0 : 2));
  const pad = 1.33 * pitch;
  const left = mid - width / 2 - pad, right = mid + width / 2 + pad;
  const ink = fire[i], next = fire[i + 1];
  const current = start[0] - Math.round(smooth(u) * amount);
  const size = min(pitch * (tall ? 1.17 : 0.91), tall ? 55 : 44);
  letter(c, from, left, y - size * 0.88, size * 0.73, milk, 2.71 * pitch, sans);
  letter(c, to, right, y - size * 0.88, size * 0.73, milk, 2.71 * pitch, sans);
  letter(c, String(current), left, y + size * 0.21, size, ink, 2.27 * pitch);
  letter(c, String(count - current), right, y + size * 0.21, size, next, 2.27 * pitch);
  const beam = pitch * 0.4;
  line(c, [x(0, current) - beam, y, x(count - 1, current) + beam, y], cloud + "9b", 2);
  // Light moves once, from one balance to another on the same rail.
  for (let j = 0; j < count; j++) {
    const isMoved = j >= end[0] && j < start[0];
    const q = isMoved ? smooth((u * (amount + 1.24) - (start[0] - j - 1)) / 2.24) : 1;
    const px = mix(x(j, start[0]), x(j, end[0]), q);
    const lift = sin(q * PI);
    const py = y - r * lift * (isCalm ? 0 : 1.74);
    const color = j < end[0] || q < 0.5 ? ink : next;
    light(c, px, py, r, color, t * 1.5 + j, lift);
  }
  c.save();
  c.globalAlpha *= smooth(u * 3 - 1.98);
  const bar = min(3 * pitch, 145);
  const dy = tall ? 58 : 40;
  const base = y + dy;
  const band = color => color + "bd";
  line(c, [mid - bar - pitch, base, mid - 1.34 * pitch, base], band(ink), 2);
  line(c, [mid + bar + pitch, base, mid + 1.34 * pitch, base], band(next), 2);
  letter(c, String(count), mid, base, tall ? 37 : 28, milk, pitch * 1.58);
  c.restore();
}

export function shares({ c, w, h, tall, t, cache }, s, de) {
  cache("night", (g) => strand(g, w, h, true));
  const mid = w / 2, span = min(w * 0.647, h * 0.986);
  const { amounts, before, after, fees } = s.data;
  const names = ["Ida", "A", "B", "Tomás"];
  const heading = s.same > 0.5 ? de ? "12 je Kanal" : "12 in each channel"
    : de ? "Die Gebühr" : "The fee";
  letter(c, heading, mid, h * 0.097, tall ? 61 : 47, milk, 0.87 * w);
  const space = min(w * 0.237, span * 0.43);
  for (let i = 0; i < 2; i++) {
    const x = mid + (i ? space : -space);
    const sum = amounts[i] + " − " + amounts[i + 1] + " = " + fees[i];
    const value = names[i + 1] + "   " + sum;
    c.save();
    c.globalAlpha *= smooth(s.fee * 2.5 - i * 1.18);
    letter(c, value, x, h * 0.198, tall ? 43 : 35, fire[i + 1], space * 1.93);
    c.restore();
  }
  for (let i = 0; i < 3; i++) {
    const visible = smooth(s.show * 3.35 - i * 0.98);
    const u = smooth(s.move * 2.83 - (2 - i) * 0.913);
    c.save();
    c.globalAlpha *= visible;
    rail(c, mid, h * (0.353 + i * 0.19), span, tall, names[i], names[i + 1], before[i], after[i],
      amounts[i], i, u, isCalm ? 1 : t);
    c.restore();
  }
}

function chronometer(c, radius, portion, t, progress, danger) {
  c.save();
  c.scale(radius / 101, radius / 101);
  const color = danger ? "#ffc37e" : "#71e5d6";
  const angle = -PI / 2 + tau * progress * portion;
  glow(c, -2, 4, 163, color + "51");
  oval(c, 0, 3, 104, 104, "#071325");
  for (let i = 0; i < 5; i++) {
    const shade = ["#988764", "#5a403c", "#e7bb72", "#5b473f", "#e2d5a5"][i];
    oval(c, 0, 0, 101 - i * 2, 101 - i * 2, shade);
  }
  oval(c, 0, 0, 92, 92, "#082136");
  for (let j = 0; j < 60; j++) {
    const a = j * tau / 60;
    const x = sin(a), y = -cos(a);
    const n = j % 5 === 0;
    line(c, [x * 87, y * 87, x * (n ? 74 : 81), y * (n ? 74 : 81)], n ? milk : "#a47959", n ? 2.91 : 1.65);
  }
  const front = colors(c.createLinearGradient(-33, -66, 12, 72), [[0, "#83f7e5"], [0.82, "#54a3ae"], [1, "#3e8995"]]);
  c.strokeStyle = danger ? "#f3b568" : front;
  c.lineWidth = 9;
  c.beginPath();
  c.arc(0, 0, 63, -PI / 2, angle);
  c.stroke();
  const x = cos(angle), y = sin(angle);
  line(c, [-x * 21, -y * 21, x * 71, y * 71], milk, 3.55);
  oval(c, 0, 0, 9.5, 9.5, "#a26e42");
  oval(c, 0, -2, 6, 6, sun);
  spark(c, x * 65, y * 65, 9 + sin(t) * 2);
  arc(c, -87, -4, -72, -91, 4, -88, "#bad5ed33", 6);
  c.restore();
}

export function deadlines({ c, w, h, tall, t, cache }, s, de) {
  cache("twilight", (g) => strand(g, w, h, true));
  const mid = w / 2;
  const spacing = min(w * 0.302, 345), r = min(0.367 * spacing, h * 0.132);
  const title = de ? "Wer hat noch Zeit?" : "Who still has time?";
  const unit = de ? "Fristen im Beispiel · Bitcoin-Blöcke" : "Example deadlines · Bitcoin blocks";
  letter(c, title, mid, h * 0.103, tall ? 61 : 47, milk, w * 0.872);
  letter(c, unit, mid, h * 0.187, tall ? 34 : 29, cloud, w * 0.842, sans);
  const y = h * 0.428, t0 = isCalm ? 0 : t;
  const names = ["Ida", "A", "B", "Tomás"];
  for (let i = 0; i < 3; i++) {
    const v = smooth(s.lives * 3 - (2 - i));
    const x = mid + (i - 1) * spacing;
    c.save();
    c.globalAlpha *= 0.29 + v * 0.71;
    c.translate(x, y);
    const label = names[i] + " → " + names[i + 1];
    tag(c, label, 0, -r - (tall ? 61 : 34), tall ? 36 : 28, fire[i + 1], spacing * 0.963);
    chronometer(c, r, s.ends[i] / s.ends[0], t0 + i, v, i === 2);
    letter(c, "+" + s.ends[i], 0, r + (tall ? 79 : 57), tall ? 59 : 44, i === 2 ? sun : ice, spacing * 0.94);
    c.restore();
  }
  if (s.buffer > 0) {
    const level = h * (tall ? 0.666 : 0.741);
    for (let i = 0; i < 2; i++) {
      const x = mid + (1 - i) * spacing;
      connect(c, x, x - spacing, level, r * 0.275, sun, smooth(s.buffer * 2.3 - i * 1.3), r * 0.101);
    }
    const gap = s.ends[1] - s.ends[2];
    const caption = de ? gap + " Blöcke Vorsprung je Station" : gap + " extra blocks per stop";
    c.save();
    c.globalAlpha *= s.buffer;
    letter(c, caption, mid, level + 0.068 * h, tall ? 38 : 32, milk, w * 0.865, sans);
    c.restore();
  }
}
