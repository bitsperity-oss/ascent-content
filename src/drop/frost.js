// The last drop on the lake becomes the first snow on the window.
// The far bank is the one where the bakery stood in the opening shot.
import { clamp, colors, glow, isCalm, line, mix, oval, plane, random, smooth, spark, tau, tooth } from "../../shared/together/print.js";
import { arc, box, letter, sans, serif } from "../../shared/together/typeset.js";
import { fir, lodge, skyline } from "../../shared/together/reach.js";
import { loaf, plank, steam } from "../../shared/together/bread.js";

const { sin, cos, min, max, PI } = Math;
const ivory = "#fff4d8", honey = "#ffd686", ink = "#32222a";
export const roles = [
  ["Wertspeicher", "Store of value"], ["Tauschmittel", "Medium of exchange"], ["Recheneinheit", "Unit of account"],
];

function outside(c, w, h, sill, spring) {
  skyline(c, w, h, sill * 0.51, spring);
  const d = random(1010);
  const depth = min(w * 0.16, sill * 0.23);
  const horizon = sill - 0.58 * depth;
  const green = spring ? "#315249" : "#1d384e";
  for (let i = 0; i < 65; i++) {
    const x = w * d();
    const base = horizon + 16 * sin(x / 127);
    fir(c, x, base, depth * (0.25 + 0.74 * d()), green, spring ? "#91b07867" : "#c3e2e75a", d);
  }
  const ridge = [0, horizon];
  for (let x = 0; x < w + 24; x += 16) ridge.push(x, horizon - 3 + 16 * sin(x / 127) + d() * 4);
  plane(c, [...ridge, w, h, 0, h], spring ? "#5e7d52" : "#9bb9cb");
  lodge(c, w * 0.73, horizon - 7 + 16 * sin(w * 0.73 / 127), depth * 0.76, true, d, true);
  for (const side of [-1, 1]) {
    const edge = (1 + side) * w / 2;
    for (let i = 0; i < 15; i++) {
      const px = edge - side * (0.005 + 0.158 * d()) * w;
      fir(c, px, sill + 9 * i, depth * (1.25 + 2.5 * d()), i < 7 ? green : "#092339", spring ? "#8ab86d52" : "#c2efee47", d);
    }
  }
  const mist = colors(c.createLinearGradient(0, horizon - 44, 0, sill), [[0, "#adc5d100"], [1, spring ? "#d9c97ecf" : "#bcd7e4f0"]]);
  c.fillStyle = mist;
  c.fillRect(0, horizon - 44, w, depth * 2);
  if (!spring) {
    c.fillStyle = "#10365c5e";
    c.fillRect(0, 0, w, h);
  }
  tooth(c, w, h, 0.046);
}

function joinery(c, w, h, sill) {
  // Waxed larch, with the reflection of the warm room on the bevel.
  c.save();
  c.translate(0, sill);
  c.beginPath();
  c.rect(0, 0, w, h - sill + 2);
  c.clip();
  plank(c, w, h - sill);
  c.fillStyle = colors(c.createLinearGradient(0, 0, 0, h - sill), [[0, "#f5ab7350"], [0.46, "#341d2794"], [1, "#071025"]]);
  c.fillRect(0, 0, w, h - sill + 2);
  c.restore();
  for (const x of [w * 0.108, w * 0.887]) {
    const r = min(25, w * 0.02);
    c.fillStyle = colors(c.createLinearGradient(x - r, 0, x + r, 0), [
      [0, "#673b32"], [0.12, "#ca8961"], [0.16, "#4e3535"], [0.29, "#2a2029"], [0.86, "#281f27"], [1, "#946052"],
    ]);
    c.fillRect(x - r, 0, 2 * r, sill);
    for (let i = 1; i < 5; i++) line(c, [x + i, 0, x + i * 0.5, sill], "#ffca7040", 0.5);
  }
  c.fillStyle = "#321e25";
  c.fillRect(0, sill - 34, w, 34);
  line(c, [0, sill - 33, w, sill - 33], "#ca946f", 4);
  line(c, [0, sill - 7, w, sill - 7], "#b6653940", 2);
  line(c, [0, sill, w, sill], "#f8ce90", 4);
  const fade = colors(c.createLinearGradient(0, 0, 0, sill * 0.68), [[0, "#030919f4"], [0.6, "#19203975"], [1, "#12203800"]]);
  c.fillStyle = fade;
  c.fillRect(0, 0, w, sill * 0.68);
}

function fall(c, w, sill, time, spring) {
  const d = random(2303);
  for (let i = 0; i < 195; i++) {
    const z = 0.18 + d() ** 2 * 1.36;
    const px = d() * w;
    const y = (d() * sill + time * z * 35) % sill;
    const x = px + 40 * sin(y * 0.006 + i) + 10 * sin(time * 0.5);
    if (y > sill - 36 || Math.abs(x / w - 0.5) > 0.49) continue;
    if (spring > 0.68 && i < 26) oval(c, x, y, 4 * z, 2 * z, "#ffecd0bf", i + time);
    else if (spring < 0.99) {
      c.save();
      c.globalAlpha *= (1 - spring) * (0.3 + z * 0.39);
      oval(c, x, y, z * 2.4, z * 2.4, "#d6f1ff");
      if (z > 1.32) glow(c, x, y, z * 7, "#d9faff90");
      c.restore();
    }
  }
}

function flake(c, x, y, size, t) {
  c.save();
  c.translate(x, y);
  c.rotate(0.13 * t);
  glow(c, 0, 0, size * 2, "#c8feff91");
  for (let i = 0; i < 6; i++, c.rotate(PI / 3)) {
    line(c, [0, 0, size, 0], "#ebffffeb", max(1, size * 0.04));
    for (const s of [-1, 1]) {
      for (let j = 0; j < 3; j++) {
        const a = size * (0.22 + 0.2 * j);
        line(c, [a, 0, a + 0.21 * size, s * size * 0.18], "#cef5ffec", max(1, size * 0.033));
      }
    }
    oval(c, size, 0, size * 0.039, size * 0.039, ivory);
  }
  c.restore();
}

// Loose points of light are a visual shorthand for sats, never an exchange rate.
export function ember(c, x, y, r, angle = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  glow(c, 0, 0, 3 * r, "#ffc5617f");
  oval(c, 0, 2, r, 0.94 * r, "#a9531e");
  oval(c, 0, 0, r, 0.94 * r, "#fff3ad");
  const gold = colors(c.createLinearGradient(-r, -r, r, r), [[0, "#fff3b1"], [0.4, "#ffc45e"], [0.93, "#ce671b"]]);
  oval(c, 0, 0, 0.88 * r, 0.83 * r, gold);
  for (let i = -1; i <= 1; i++) line(c, [-r * 0.38, i * r * 0.26, r * 0.38, i * r * 0.26], "#85401b", max(0.8, r * 0.08));
  for (const s of [-1, 1]) line(c, [0, 0.4 * r * s, 0, 0.5 * r * s], "#85401b", r * 0.08);
  c.restore();
}

function jar(c, save, pay, t) {
  glow(c, 0, -6, 170, "#f79e3a8a", "transparent", 22);
  oval(c, 0, -9, 122, 18, "#221421a5");
  const edge = new Path2D("M-77 -246 Q-74 -223 -89 -213 Q-107 -202 -107 -173 L-107 -34 Q-106 -4 -80 -4 Q0 5 80 -4 Q107 -4 107 -34 L107 -173 Q107 -204 89 -213 Q74 -223 77 -246 Z");
  const glass = colors(c.createLinearGradient(-108, 0, 108, 0), [
    [0, "#5898b1ab"], [0.07, "#9cdde080"], [0.13, "#bde8e14a"], [0.2, "#174556ab"],
    [0.54, "#1c445dbc"], [0.82, "#7ca09b70"], [0.96, "#d8f6ea97"], [1, "#47859d83"],
  ]);
  c.fillStyle = glass;
  c.fill(edge);
  c.lineWidth = 3;
  c.strokeStyle = "#b5dce1dc";
  c.stroke(edge);
  oval(c, 0, -245, 82, 16, "#c7eee4da");
  oval(c, 0, -245, 77, 12, "#30516a");
  for (let i = 0; i < 3; i++) arc(c, -79, -245 + i * 6, 0, -220 + i * 5, 79, -245 + i * 6, "#bbe7e6bf", 2.6);
  const d = random(135);
  const lights = 22;
  for (let i = 0; i < lights; i++) {
    const u = clamp(3.1 * save - i * 2.08 / lights);
    const x = -76 + i % 5 * 36 + d() * 12;
    const y = -29 - Math.floor(i / 5) * 28 - d() * 10;
    if (i === lights - 1 && pay > 0.02) continue;
    if (u > 0) {
      const drop = isCalm ? 1 : u * u;
      c.save();
      c.globalAlpha *= smooth(u * 7);
      ember(c, mix(x * 0.28, x, drop), mix(-372, y, drop), 17, d() * 0.82 - 0.4);
      c.restore();
    }
  }
  glow(c, 0, -66, 179, "rgba(255,157,60," + save * 0.37 + ")");
  line(c, [-92, -176, -92, -41], "#f6f5dd86", 5);
  line(c, [85, -141, 85, -64], "#d6fff974", 3);
  arc(c, -92, -22, -9, -5, 92, -21, "#b3fcf4a8", 4);
  if (save && !pay) spark(c, -23, -175, 9 + sin(t * 3) * 3);
}

function bake(c, x, y, t) {
  glow(c, x, y - 64, 242, "#ffa75b4b");
  oval(c, x, y, 167, 24, "#28101797");
  loaf(c, x, y - 81, 314, -0.08);
  steam(c, x, y - 147, 312, t);
}

function tag(c, x, y, state, de, t) {
  const { unit, pay, convert, calculate } = state;
  const turn = smooth(calculate * 1.7);
  const other = turn > 0.5;
  c.save();
  c.translate(x, y);
  c.rotate((1 - pay) * -0.06 + (isCalm ? 0 : 0.016 * sin(t)));
  c.scale(isCalm ? 1 : max(0.01, Math.abs(cos(PI * turn))), 1);
  c.shadowColor = "#1a142769";
  c.shadowOffsetY = 6;
  c.shadowBlur = 22;
  const w = other ? 426 : 358;
  const h = other ? 214 : 176;
  box(c, -w / 2, -h / 2, w, h, 10, other ? "#103b3b" : "#fcdfad");
  c.shadowColor = "transparent";
  const color = other ? "#f5e3b1" : ink;
  box(c, 8 - w / 2, 8 - h / 2, w - 16, h - 16, 5, other ? "#d4af789f" : "#ac6d39a1", 1.6);
  if (!other) {
    letter(c, de ? "3,00 €" : "€3.00", 0, -33, 72, color, 255);
    c.globalAlpha *= smooth(convert * 4);
    letter(c, de ? "Mo     3.000 Sats" : "Mon     3,000 sats", 0, 24, 30, color, 288, sans);
    c.globalAlpha *= smooth((convert - 0.4) * 2.4);
    letter(c, de ? "Di       2.400 Sats" : "Tue      2,400 sats", 0, 58, 30, color, 288, sans);
  } else {
    const cols = de ? ["Mehl", "Arbeit", "Rest", "Brotpreis"] : ["Flour", "Labour", "Other", "Price"];
    for (const [i, label] of cols.entries()) {
      c.save();
      c.globalAlpha *= smooth((calculate - 0.36 - i * 0.146) * 5);
      const py = -64 + i * 40 + (i === 3 ? 10 : 0);
      if (i === 3) line(c, [-180, py - 27, 180, py - 27], "#e1c98c", 1.8);
      letter(c, label, -176, py, i === 3 ? 35 : 28, color, 154, i === 3 ? serif : sans, "left");
      letter(c, ["500", de ? "1.200" : "1,200", "800", de ? "2.500" : "2,500"][i] + " Sats", 176, py, i === 3 ? 35 : 28, i === 3 ? ivory : color, 183, sans, "right");
      c.restore();
    }
    if (unit) spark(c, 207, -99, 16 * unit);
  }
  c.restore();
}

export function throughGlass({ c, w, h, tall, cache, t }, state, de) {
  const { winter, save, spring, pay, unit, roles: all } = state;
  const time = isCalm ? 1 : t;
  const sill = h * (tall ? 0.658 : 0.662);
  const mid = w * 0.5;
  const scale = min(1.38, w / 963, h / 820);
  cache("winter", (g) => outside(g, w, h, sill, false));
  if (spring) {
    c.save();
    c.globalAlpha *= spring;
    cache("spring", (g) => outside(g, w, h, sill, true));
    c.restore();
  }
  fall(c, w, sill, time, spring);
  cache("larch", (g) => joinery(g, w, h, sill));
  if (spring) glow(c, w * 0.73, sill * 0.35, w * 0.41, "rgba(255,245,167," + 0.47 * spring + ")");
  if (winter < 1) {
    c.save();
    c.globalAlpha *= 1 - winter;
    const yp = h * 0.4;
    glow(c, mid, yp, min(w * 0.48, 475), "#061a30f1", "transparent", 192);
    letter(c, de ? "1 Bitcoin = wie viele Brote?" : "1 bitcoin = how many loaves?", mid, yp, 54, ivory, w * 0.8);
    c.restore();
  }
  if (winter > 0 && save < 0.2) {
    c.save();
    c.globalAlpha *= winter * (1 - smooth(save * 5));
    const u = isCalm ? 0.5 : winter;
    flake(c, mid + 82 * sin(PI * u), h * (0.15 + u * 0.25), 72, time);
    c.restore();
  }
  if (!winter) return;
  const stage = min(0.74 * h, sill + 67 * scale);
  c.save();
  c.globalAlpha *= 1 - all;
  c.translate(mid, stage);
  c.scale(scale, scale);
  const x = mix(0, -225, spring);
  c.save();
  c.translate(x, isCalm ? 0 : (1 - smooth(winter * 2 - 1)) * 300);
  c.globalAlpha *= smooth((winter - 0.5) * 2);
  jar(c, save, pay, time);
  c.restore();
  if (spring) {
    c.save();
    c.globalAlpha *= spring;
    bake(c, 206, 0, time);
    const room = smooth((h / scale - 930) / 530);
    c.save();
    c.translate(mix(193, 0, room), -306 - 207 * room);
    c.scale(1 + 0.56 * room, 1 + 0.56 * room);
    tag(c, 0, 0, state, de, time);
    c.restore();
    if (pay > 0 && pay < 1) {
      const pos = isCalm ? Math.round(pay) : pay;
      const py = mix(-175, -58, pos) - 164 * sin(PI * pos);
      ember(c, mix(x - 23, 24, pos), py, 23 + sin(PI * pos) * 7, pos * tau);
    }
    if (pay >= 1 && !unit) {
      ember(c, 24, -45, 28);
      spark(c, 34, -60, 9);
    }
    c.restore();
  }
  c.restore();
  if (pay && all < 1) {
    c.save();
    c.globalAlpha *= pay * (1 - all);
    letter(c, de ? "Rechenbeispiel" : "Example prices", mid, h * 0.793, tall ? 38 : 25, "#ffedd0", w * 0.6, sans);
    c.restore();
  }
  if (save > 0 && all < 1) {
    c.save();
    c.globalAlpha *= smooth(save * 1.85) * (1 - all);
    // Name the use after the viewer has seen the transaction.
    const which = unit ? 2 : pay > 0.69 ? 1 : 0;
    const top = h * (tall ? 0.155 : 0.087);
    const phrase = [
      de ? "Nora · für den Winter" : "Nora · for next winter",
      de ? "Nora bezahlt in Sats" : "Nora pays in sats",
      de ? "Tomás kalkuliert in Sats" : "Tomás plans in sats",
    ][which];
    c.shadowColor = "#0c1631";
    c.shadowBlur = 11;
    letter(c, roles[which][de ? 0 : 1], mid, top, tall ? 68 : 54, ivory, 0.88 * w);
    letter(c, phrase, mid, top + (tall ? 70 : 53), tall ? 42 : 31, honey, w * 0.8, sans);
    c.restore();
  }
}
