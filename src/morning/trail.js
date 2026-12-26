// The last choice, on the bank by the meadow. The same loose amber
// scarf as in the first shot. Distant ridge, water, meadow, close grass.
import { colors, glow, isCalm, line, mix, oval, plane, random, smooth, spark, tau, tooth } from "../../shared/together/print.js";
import { arc } from "../../shared/together/typeset.js";
import { fir, lodge, nora, skyline } from "../../shared/together/reach.js";

const { sin, cos, PI, min, max, abs } = Math;

function farBank(c, w, h) {
  skyline(c, w, h, h * 0.308, true);
  const d = random(380);
  const at = (u, level) => h * (0.445 + level * 0.027 + 0.016 * cos(11 * u + 2.3 * level));
  for (let k = 0; k < 2; k++) {
    const points = [];
    for (let i = 0; i <= 160; i++) {
      const u = i / 160;
      const x = w * u, y = at(u, k);
      points.push(x, y);
      const high = (k + 1) * (0.013 + 0.025 * d()) * (1 + 4.5 * abs(u - 0.56));
      fir(c, x, y, h * high, k ? "#2a5155" : "#547171", k && "#a7bd8634", d);
    }
    plane(c, [...points, w, h, 0, h], k ? "#264f49" : "#507276");
  }
  const bank = h * 0.475;
  const cabin = min(h * 0.078, w * 0.106);
  lodge(c, w * 0.749, bank, cabin, true, d, true);
  // Mist gathers in the hollow and lets the far shore catch the light.
  for (let j = 0; j < 23; j++) {
    glow(c, w * d(), h * (0.392 + 0.11 * d()), w * (0.11 + 0.27 * d()), "#fdedba2c", "#eaffdc00", 0.053 * h);
  }
  const y = h * 0.484;
  const stream = colors(c.createLinearGradient(0, y, 0, h * 0.73), [
    [0, "#88babc"], [0.27, "#538c95"], [0.74, "#295c70"], [1, "#13384a"]]);
  c.fillStyle = stream;
  c.fillRect(0, y, w, h - y);
  // Warm reflection below the gap in the peaks.
  glow(c, 0.58 * w, y + 9, w * 0.33, "#ffe8a3d8", "#ffc37800", 0.128 * h);
  for (let i = 0; i < 980; i++) {
    const u = d(), x = w * u, py = y + h * d() ** 2 * 0.19;
    const lit = abs(u - 0.58) < 0.11 * d();
    oval(c, x, py, d() ** 3 * 21 + 1.4, 0.34 + 1.3 * d(), lit ? "#fff6bef0" : i % 2 ? "#0347634a" : "#c2eee646");
  }
  // The footbridge, in perspective now. The near handrail and posts
  // follow the two edges rather than the horizontal line of the bank.
  const path = (u, side) => [
    w * (0.74 + u * 0.124 + side * (0.012 + u * 0.085)),
    h * (0.472 + u * 0.28 - 0.018 * sin(PI * u)),
  ];
  for (let i = 0; i < 56; i++) {
    const u = i / 56, v = (i + 1) / 56;
    plane(c, [...path(u, -1), ...path(v, -1), ...path(v, 1), ...path(u, 1)], i % 2 ? "#b18457" : "#dcb278");
    line(c, [...path(u, -1), ...path(u, 1)], "#573a2d", 0.81 + u);
  }
  for (const z of [-1, 1]) {
    const rail = [];
    for (let j = 0; j <= 13; j++) {
      const u = (j / 13) ** 1.52;
      const [x, py] = path(u, z);
      const top = py - h * (0.012 + 0.105 * u);
      rail.push(x, top);
      line(c, [x, py + 1, x, top - 1.36], "#452a21", 1.9 + u * 9.7);
      line(c, [x - 3 * u, py, x - 3 * u, top], "#ffd590", 0.7 + 1.5 * u);
      if (j) {
        line(c, rail.slice(-4), "#5b3928", 1.58 + 6.7 * u);
        line(c, rail.slice(-4).map((n, i) => i % 2 ? n - 1.3 * u : n), "#ffde98", 0.54 + 1.6 * u);
      }
    }
  }
  glow(c, w * 0.561, h * 0.312, w * 0.361, "#ffde876e");
  glow(c, w * 0.561, h * 0.286, 130, "#fff09bc4");
  oval(c, w * 0.561, h * 0.286, 17, 17, "#fff9d8e6");
  tooth(c, w, h, 0.025);
}

// Depth parameter u along the old path, increasing away from us.
function pathAt(u) {
  return [0.51 - 0.681 * u + 0.037 * sin(u * 7.01), 0.749 - 0.164 * u - 0.027 * sin(PI * u)];
}
function daisy(c, x, y, long, tint, d) {
  const bx = x + (d() - 0.48) * long * 0.61, by = y - long;
  arc(c, x, y, x + d() * 5, y - long * 0.56, bx, by, "#8b9b69a1", 1.72);
  for (let i = 0; i < 6; i++) {
    const a = i * tau / 6;
    const r = 0.061 * long;
    oval(c, bx + r * cos(a), by + r * sin(a) * 0.6, r, r * 0.42, tint, a);
  }
  oval(c, bx, by, long * 0.038, long * 0.031, "#ffb94e");
}

function nearBank(c, w, h) {
  const d = random(527);
  const border = (u) => 0.541 + u * 0.271 + sin(u * 16) * 0.017;
  const at = (u) => h * (border(u) - 0.071 * smooth((u - 0.63) * 4.5));
  const bank = [];
  for (let i = -3; i <= 163; i++) {
    const u = i / 160, px = w * u;
    bank.push(px, at(u) + d() * 2);
    oval(c, px, at(u), 4 + d() * 12, 3.2 + d() * 4, "#47585a");
  }
  const field = colors(c.createLinearGradient(0, h * 0.537, 0, h * 0.963), [
    [0, "#938852"], [0.3, "#9a823a"], [0.71, "#394d31"], [1, "#142c2b"]]);
  plane(c, [...bank, w + 4, h + 4, -4, h + 4], field);
  for (let i = 0; i < 3700; i++) {
    const u = d(), px = u * w, py = mix(at(u), h, d() ** 1.6);
    const blade = (0.001 + 0.034 * d() * d()) * h;
    line(c, [px, py, px + blade * (d() - 0.5), py - blade], i % 3 ? "#253f2d89" : "#ffd46a8e", 0.5 + 2.4 * d());
  }
  const track = [];
  for (let i = 0; i <= 91; i++) {
    const u = i / 91;
    const [x, y] = pathAt(u);
    track.push(w * (x - 0.014), h * (y - 0.024 * (1 - u) + 0.002 * d()));
  }
  for (let i = 91; i >= 0; i--) {
    const u = i / 91;
    const [x, y] = pathAt(u);
    track.push(w * x, h * (y + 0.055 * (1 - u) + 0.009 * d()));
  }
  plane(c, track, "#c79964");
  plane(c, [-w * 0.014, h, w * 0.451, h * 0.753, w * 0.863, h * 0.73, w * 0.96, h * 0.751, w * 0.536, h * 0.845, 0.415 * w, h], "#c79964");
  for (let i = 0; i < 740; i++) {
    const u = d(), [x, y] = pathAt(u);
    oval(c, x * w, (y + (d() - 0.28) * 0.057 * (1 - u)) * h, 0.5 + d() * 4, 0.47 + d() * 1.38, i % 2 ? "#72493e78" : "#ffda8b9a", d() - 0.15);
  }
  for (let i = 0; i < 340; i++) {
    const u = d();
    const x = mix(0.38, 0.902, u);
    oval(c, x * w, (0.805 - u * 0.058 + (d() - 0.5) * 0.048) * h, 1 + d() * 11, 0.3 + d() * 1.3, i % 2 ? "#683a2d51" : "#ffd285a2");
  }
  // The path disappears behind the nearest stand of firs.
  for (let i = 0; i < 21; i++) {
    const u = d() * 0.212 - 0.013;
    const length = h * (0.06 + d() * 0.24) * (1 - 2.9 * u);
    fir(c, u * w, at(u) + 6, length, i % 2 ? "#253f40" : "#19343a", "#b6c77640", d);
  }
  glow(c, w * 0.45, h * 0.71, 0.32 * w, "#ffe97c59", "#ffae6c00", h * 0.209);
  tooth(c, w, h, 0.031);
}

function bough(c, x, y, angle, length, depth, d) {
  const bx = x + length * cos(angle), by = y + length * sin(angle);
  const width = length * 0.045 + 0.7;
  arc(c, x, y, x + length * 0.59 * cos(angle + 0.14), y + length * 0.59 * sin(angle + 0.14), bx, by, "#192821", width);
  if (!depth) {
    for (let j = 0; j < 42; j++) {
      const px = bx + length * (d() - 0.43) * 1.57, py = by + length * (d() - 0.5) * 0.93;
      const side = d() * 1.97 - 0.7, k = d();
      const long = 0.043 * length + 8.6 * d();
      const tint = k < 0.7 ? "#1c342a" : k < 0.92 ? "#546133" : "#c89a40";
      oval(c, px, py, long, long * 0.48, tint, side);
      if (j % 4 === 0) line(c, [px, py, px + cos(side) * long, py + sin(side) * long], "#f6ca7f9c", 1.13);
    }
    return;
  }
  for (const sign of [-1, 1]) bough(c, bx, by, angle + (0.32 + d() * 0.6) * sign, length * (0.56 + 0.24 * d()), depth - 1, d);
}
function close(c, w, h) {
  const d = random(44);
  for (let i = 0; i < 7; i++) {
    bough(c, w * (1.14 - 0.096 * i), h * (0.018 * i - 0.081), PI * (0.39 + 0.277 * d()), min(w, h) * (0.054 + 0.023 * d()), 4, d);
  }
  for (let i = 0; i < 4; i++) {
    bough(c, -0.084 * w, h * (0.072 * i - 0.041), (d() - 0.55) * 0.84, min(w, h) * (0.074 + 0.045 * d()), 4, d);
  }
  const shade = colors(c.createLinearGradient(0, 0.78 * h, 0, h), [[0, "#05151b00"], [1, "#071e26e6"]]);
  c.fillStyle = shade;
  c.fillRect(0, h * 0.779, w, h * 0.23);
  const tall = w < h;
  for (let i = 0; i < 780; i++) {
    const u = d();
    const wide = abs(u - 0.39);
    const x = u * w, y = h * (1.08 - wide * 0.36 + d() * 0.13);
    const lean = (d() - 0.5) * 72;
    const length = h * (0.044 + 0.19 * d()) * (1.43 * wide + 0.4);
    const front = i > 502;
    const green = front ? "#0e2928" : "#34513a";
    arc(c, x, y, x + lean * 0.08, y - length * 0.67, x + lean, y - length, green, 2.8 + d() * 2);
    if (i % 6 === 0 && wide > 0.21) {
      const hue = i % 4 ? "#f5de93" : "#c79ee3";
      daisy(c, x, y, min(tall ? 209 : 156, length * 1.12), hue, d);
    }
  }
  for (const u of [0.11, 0.16, 0.18, 0.91, 0.97, 0.82]) {
    const py = 0.862 + d() * 0.124;
    daisy(c, w * u, py * h, 48 + d() * 54, u < 0.5 ? "#ffedbb" : "#ffc05b", d);
  }
  c.fillStyle = colors(c.createRadialGradient(w / 2, h * 0.46, min(w, h) * 0.203, w / 2, h * 0.46, Math.hypot(w, h) * 0.51), [[0, "#08152000"], [0.57, "#071e2626"], [1, "#081525a1"]]);
  c.fillRect(0, 0, w, h);
}

export function trail({ c, w, h, cache, t }, s) {
  const now = isCalm ? 1.58 : t;
  cache("mountain", (g) => farBank(g, w, h));
  // Wind and a slow current carry little reflections past the posts.
  for (let i = 0; i < 141; i++) {
    const v = (0.31742 * i + now * (0.012 + (i % 7) * 0.002)) % 0.69;
    const k = sin(i * 42.24 + 1.3 * now) * 0.5 + 0.5;
    const x = w * v, y = h * (0.49 + 0.14 * ((i * 0.1847) % 1));
    oval(c, x, y, 0.5 + k * k * 11, 1.07, "rgba(255,238,172," + (k * 0.68) + ")");
    if (abs(v - 0.561) < 0.04) spark(c, x, y, k * k * 3.2, "#fffceb");
  }
  for (let i = 0; i < 11; i++) {
    const x = w * (0.39 + 0.023 * i + 0.032 * sin(i * 6.51) + now * 0.011);
    const y = h * (0.203 - 0.038 * sin(0.7 * i) - 0.0023 * now);
    const wing = 3.2 * cos(4 * now + i) - 0.4;
    line(c, [x - 6, y + wing, x, y, x + 5.2, y + wing - 0.5], "#384b50cf", 1.39);
  }
  cache("meadow", (g) => nearBank(g, w, h));
  const u = s.away;
  const [px, py] = pathAt(u);
  const x = w * px, y = h * py;
  const size = min(h * 0.187, w * 0.253) * (1 - 0.92 * u);
  const pace = isCalm ? 0 : min(1, u * 32, (0.731 - u) * 22);
  const stride = 0.681 * w * u / (0.84 * size * (1 + 0.5 * u));
  c.save();
  c.translate(x, y);
  // A long thin cast shadow in the morning.
  const reach = 2.24 * size;
  const shade = colors(c.createLinearGradient(0, 0, 0, reach), [[0, "#371f215f"], [1, "#37262600"]]);
  const lean = mix(-0.2, -0.74, u);
  plane(c, [-size * 0.093, 0, reach * lean - size * 0.18, reach, reach * lean + size * 0.18, reach, size * 0.087, 0], shade);
  nora(c, 0, 0, size, stride, max(0, pace), now, s.turn);
  c.restore();
  cache("flowers", (g) => close(g, w, h));
  const d = random(761);
  for (let i = 0; i < 61; i++) {
    const x = w * ((d() + now * 0.012) % 1) + sin(now * 0.72 + i) * 14;
    const y = h * (0.38 + 0.73 * d() - 0.021 * now * d());
    glow(c, x, y, 5 + d() * 8, "#ffcb6b47");
    oval(c, x, y, 0.7 + 1.8 * d(), 1.8, "#fffbc2a5");
  }
}
