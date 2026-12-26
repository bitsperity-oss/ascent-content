// An oven in section. The air traces are a schematic of recirculation,
// not a claim about a particular oven or a calculated heat flow.
import { colors, glow, isCalm, line, mix, oval, plane, print, random, smooth, spark, tau, tooth } from "../../shared/together/print.js";
import { loaf, plank, steam } from "../../shared/together/bread.js";
import { box, letter, sans } from "../../shared/together/typeset.js";
import { oven, perLoaf, inBasket } from "./figures.js";

const gold = "#ffc16b", paper = "#fff2ce", sage = "#a3e4c6";
const { cos, sin, min, floor } = Math;

function arch(c, x, y, w, h, color) {
  c.fillStyle = color;
  c.beginPath();
  c.moveTo(x - w, y);
  c.lineTo(x - w, y - h);
  c.ellipse(x, y - h, w, w * 0.618, 0, Math.PI, tau);
  c.lineTo(x + w, y);
  c.closePath();
  c.fill();
}

function bricks(c) {
  const d = random(320);
  arch(c, 0, 204, 357, 206, "#512e29");
  for (let i = 0; i < 17; i++) {
    const points = [];
    for (const [j, r] of [[i, 344], [i + 0.95, 344], [i + 0.95, 275], [i, 275]]) {
      const a = j * Math.PI / 17;
      points.push(cos(a) * r, -sin(a) * r * 0.615);
    }
    const ink = ["#ae593d", "#ac6145", "#9d503b", "#bb6342"][floor(d() * 4)];
    plane(c, points, ink);
    line(c, points.slice(0, 4), "#e8a171", 3);
  }
  for (const x of [-344, 277]) {
    for (let j = 0; j < 5; j++) {
      box(c, x, 6 + j * 38, 67, 35, 3, j % 2 ? "#994935" : "#b15e40");
      line(c, [x + 2, 8 + j * 38, x + 65, 8 + j * 38], "#d08861", 1.8);
    }
  }
  arch(c, 0, 192, 270, 192, "#140f19");
  glow(c, 0, 94, 256, "#d94e0f9d");
  for (let j = 0; j < 2; j++) {
    const y = 154 - j * 110;
    box(c, -211, y - 11, 422, 14, 4, "#724639");
    line(c, [-208, y - 10, 208, y - 10], "#ff9951", 1.8);
    for (let n = 0; n < 4; n++) loaf(c, (n - 1.5) * 92, y - 37, 89, -0.07 + 0.07 * sin(j * 9 + n), n + j);
  }
  box(c, -378, 200, 756, 25, 4, "#7b5140");
  line(c, [-375, 203, 375, 203], "#cea575", 3);
  for (let i = 0; i < 3400; i++) {
    const x = (d() - 0.5) * 670, y = d() * 411 - 213;
    if (Math.hypot(x, min(0, y) * 1.6) < 280 || Math.hypot(x, min(0, y) * 1.6) > 343) continue;
    oval(c, x, y, 0.55 + d() ** 3 * 2.6, 0.8, i % 2 ? "#ffefaf4d" : "#30121b66");
  }
}

function convection(c, strength, time) {
  // Draw the two paths around, then across the trays in opposite directions.
  for (const side of [-1, 1]) {
    c.save();
    c.scale(side, 1);
    const path = new Path2D("M16 -112 C186 -105 246 -56 246 10 L246 126 Q246 178 180 177 L48 177 M206 51 H16");
    c.globalAlpha *= strength;
    c.lineWidth = 2.7;
    c.setLineDash([9, 12]);
    c.lineDashOffset = -time * 73;
    c.strokeStyle = "#ffda8f";
    c.stroke(path);
    plane(c, [44, 177, 64, 169, 60, 177, 64, 185], "#ffe3a2");
    plane(c, [14, 51, 35, 43, 31, 51, 35, 59], "#ffe3a2");
    for (let n = 0; n < 17; n++) {
      const phase = (n / 17 + time * 0.099) % 1;
      const x = 26 + 206 * sin(phase * Math.PI);
      const y = -117 + phase * 302 + 7 * sin(n * 6 + time * 0.4);
      glow(c, x, y, 39, "#ffae395d");
      oval(c, x, y, 3, 2, "#fff6b8", phase * tau);
    }
    c.restore();
  }
}

function inside(c, w, h, state, time, de, cache) {
  const size = min(w * 0.91, h * 0.97);
  const x = w / 2, y = h * 0.42;
  cache("brick", (g) => {
    g.translate(x, y);
    g.scale(size / 760, size / 760);
    glow(g, 0, 35, 532, "#ff9f3c3a");
    bricks(g);
  });
  c.save();
  c.translate(x, y);
  c.scale(size / 760, size / 760);
  convection(c, state.air, time);
  if (state.flour) {
    c.globalAlpha *= state.flour;
    letter(c, de ? "Mehr Mehl · gleiche Arbeitszeit" : "More flour · same hours", 0, 275, 38, paper, 740);
  }
  c.restore();
}

function batch(c, w, h, state, de, cache) {
  const side = w / h >= 1.2;
  const { extra, spent, compare, lower } = state;
  const dx = min(w * (side ? 0.039 : 0.073), h * (side ? 0.071 : 0.038));
  const size = dx * (side ? 0.77 : 0.9);
  const x0 = w / 2 - (side ? 11.46 : 4.64) * dx;
  const y0 = h * (side ? 0.451 : 0.302) - dx * (side ? 3.16 : 4.61);
  const count = oven.initial + Math.round(extra * (oven.improved - oven.initial));
  const amount = de ? "1.000 Münzen" : "1,000 coins";
  const label = de ? " Brote" : " loaves";
  const x = w / 2 + (side ? dx * 7.72 : 0);
  const y = h * (side ? 0.45 : 0.655);
  // One hundred in a ten-by-ten block. Five by five in the annex.
  function put(g, index, active) {
    let a = index % 10, b = floor(index / 10);
    if (a >= 5) a += 0.28;
    if (b >= 5) b += 0.24;
    if (active) {
      a = (side ? 10.78 : 2.64) + (index - oven.initial) % 5;
      b = (side ? 2.62 : 10.77) + floor((index - oven.initial) / 5);
    }
    const px = x0 + a * dx;
    const py = y0 + b * dx * (side ? 0.69 : 0.73);
    if (active) glow(g, px, py, dx * 0.77, "#ffbb5161");
    loaf(g, px, py, dx * 0.923, sin(index * 4.7) * 0.12, index);
  }
  cache("hundred", (g) => {
    for (let i = 0; i < oven.initial; i++) put(g, i, false);
  });
  if (count > oven.initial) {
    const x = x0 + dx * (side ? 10.17 : 2.03);
    const y = y0 + dx * (side ? 1.37 : 7.42);
    box(c, x, y, 5.22 * dx, (side ? 3.64 : 3.83) * dx, dx * 0.18, "#ffbe661b");
    box(c, x, y, 5.22 * dx, (side ? 3.64 : 3.83) * dx, dx * 0.18, "#ffcf74c4", dx * 0.037);
    for (let i = oven.initial; i < count; i++) put(c, i, true);
  }
  if (!compare) {
    letter(c, count + label, x, y - size * (side ? 0.86 : 0.42), size * 1.24, paper);
    if (spent) {
      c.save();
      c.globalAlpha *= spent;
      letter(c, amount, x, y + size, size * 0.94, gold, 9.1 * dx, sans);
      c.restore();
    }
  } else {
    c.save();
    c.globalAlpha *= compare;
    const spend = de ? "1.000" : "1,000";
    const top = side ? y - size * 2.67 : y - size * 0.76;
    letter(c, de ? "Preis pro Brot" : "Price per loaf", x, top, size * 0.9, paper, dx * 8.7, sans);
    const row = (n) => spend + " ÷ " + n + " = " + perLoaf(n);
    letter(c, row(oven.initial), x, top + size * (side ? 2 : 1.2), size, paper, dx * 8.8);
    if (lower > 0) {
      c.globalAlpha *= lower;
      letter(c, row(oven.improved), x, top + size * (side ? 4.27 : 2.48), size * 1.13, gold, dx * 8.8);
    }
    c.restore();
  }
}

function supper(c, w, h, de, fifth, time) {
  const side = w >= h * 1.28;
  const size = min(w * (side ? 0.164 : 0.29), h * (side ? 0.32 : 0.23));
  const x = w / 2, y = h * (side ? 0.45 : 0.456);
  const original = inBasket(oven.initial), final = inBasket(oven.improved);
  const font = min(0.06 * w, 0.067 * h);
  const high = side ? y - 0.8 * size : y - 1.04 * size;
  letter(c, de ? "Idas 40 Münzen" : "Ida’s 40 coins", x, high, font * 1.08, paper);
  for (let i = 0; i < final; i++) {
    const last = i === final - 1;
    const u = size * (side ? i - 2 : i < 2 ? i - 0.5 : i - 3);
    const v = side ? 0 : (i < 2 ? -0.31 : 0.42) * size;
    const px = x + u, py = y + v;
    if (last && !fifth) continue;
    c.save();
    if (last) {
      c.globalAlpha *= fifth;
      glow(c, px, py, size * 0.94, "#ffd36b80");
      spark(c, px + 0.29 * size, py - 0.31 * size, size * 0.085, "#ffecab");
      if (!isCalm) c.translate(0, -size * 0.21 * (1 - fifth));
    }
    loaf(c, px, py, 0.97 * size, sin(i * 83.1) * 0.19, i);
    if (last) steam(c, px, py - size * 0.16, size, time);
    c.restore();
  }
  const bread = de ? " Brote" : " loaves";
  const table = (fifth < 0.5 ? original + " × " + perLoaf(oven.initial) : final + " × " + perLoaf(oven.improved)) + " = " + oven.purse;
  const bottom = y + (side ? 0.63 : 1.03) * size;
  letter(c, table, x, bottom, font, gold);
  if (fifth > 0) {
    c.save();
    c.globalAlpha *= fifth;
    letter(c, original + "  →  " + final + bread, x, bottom + font * 1.22, font * 0.72, sage, w * 0.9, sans);
    c.restore();
  }
}

export function bakery(film, words) {
  const state = { air: 0, flour: 0, list: 0, extra: 0, spent: 0, compare: 0, lower: 0, kitchen: 0, fifth: 0 };
  const shot = print(film, "loaves", ({ c, w, h, t, cache }) => {
    const de = words.language === "de";
    const { list, kitchen, fifth } = state;
    const time = isCalm ? 0.6 : t;
    cache("bakery", (g) => {
      plank(g, w, h);
      g.fillStyle = "#160b17ac";
      g.fillRect(0, 0, w, h);
      glow(g, w * 0.5, h * 0.45, w * 0.65, "#f18d354a");
      tooth(g, w, h, 0.055);
    });
    const pass = (opacity, draw) => {
      if (!opacity) return;
      c.save();
      c.globalAlpha = opacity;
      draw();
      c.restore();
    };
    pass(1 - list, () => inside(c, w, h, state, time, de, cache));
    pass(list * (1 - kitchen), () => batch(c, w, h, state, de, cache));
    pass(kitchen, () => supper(c, w, h, de, fifth, time));
  });
  return { ...shot, state };
}
