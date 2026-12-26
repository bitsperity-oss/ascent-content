// Two moments on the same board. In the first, the loaf matters because
// of what the baker can still do with it. In the second, it has a quote.
import { colors, glow, isCalm, line, mix, oval, print, random, smooth, spark, tau, tooth } from "../../shared/together/print.js";
import { loaf, plank, steam } from "../../shared/together/bread.js";
import { good, jug, shell } from "./goods.js";

const { sin, cos, min } = Math;
const paper = "#ffebc1";
const gold = "#ffc464";

function title(c, text, x, y, size, ink = paper, max = 760, family = "Fraunces") {
  c.fillStyle = ink;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.font = '530 ' + size + 'px "' + family + '"';
  c.fillText(text, x, y, max);
}
function worktop(c, w, h) {
  plank(c, w, h);
  const d = random(83);
  for (let i = 0; i < 1800; i++) {
    const x = w * d(), y = h * d();
    oval(c, x, y, 0.3 + d() ** 3 * 1.6, 0.7, "#ffecbf57", x);
  }
  // Wheat on the two edges. A second impression catches the rim light.
  for (const edge of [-1, 1]) {
    c.save();
    c.translate(edge < 0 ? 0 : w, h * (edge < 0 ? 0.61 : 0.3));
    c.rotate(edge < 0 ? 0.43 : -2.62);
    c.scale(1.34, 1.34);
    for (let n = 0; n < 3; n++) {
      c.rotate(0.13 - n * 0.22);
      c.translate(n * 21 - 5, n * 51 - 33);
      line(c, [12, 432, 0, 0, -4, -164], "#e1a34b", 2);
      for (let i = 0; i < 12; i++) {
        const y = -i * 12;
        for (const side of [-1, 1]) {
          line(c, [2, y + 7, side * 23, y - 64], "#fcb96294", 1.2);
          oval(c, side * 7, y, 5, 14, "#783315", side * 0.53);
          oval(c, side * 7 - 1, y - 2, 4, 12, i % 2 ? "#c67433" : "#df9345", side * 0.53);
          oval(c, side * 7 - 3, y - 4, 1, 8, "#ffe8a6", side * 0.53);
        }
      }
    }
    c.restore();
  }
  c.fillStyle = colors(c.createLinearGradient(0, 0, 0, h), [[0, "#24101299"], [0.31, "#2c191530"], [0.64, "#2f131837"], [1, "#180e11c9"]]);
  c.fillRect(0, 0, w, h);
}

export function lastLoaf(film, words) {
  const state = { gone: 0, focus: 0 };
  const shot = print(film, "supper", ({ c, w, h, cache, tall, t }) => {
    const { gone, focus } = state;
    const de = words.language === "de";
    cache("market", (g) => worktop(g, w, h));
    const cols = tall ? 4 : 5, rows = 20 / cols;
    const board = min(w * 0.85, h * 0.74 * cols / rows), spacing = board / cols;
    const center = h * (tall ? 0.45 : 0.435);
    const top = center - (rows - 1) * spacing * 0.37;
    const light = smooth(gone);
    c.fillStyle = "rgba(33,8,15," + (0.32 * light) + ")";
    c.fillRect(0, 0, w, h);
    const end = min(w * 0.49, h * 0.5);
    const dx = w / 2 - (tall ? end * 0.44 : end * 0.41);
    const lift = smooth((gone - 0.52) * 2.1);
    const x = mix(w / 2 - (tall ? spacing / 2 : 0), dx, lift);
    const y = mix(top + Math.floor(rows / 2) * spacing * 0.74, center, lift);
    const width = mix(spacing * 0.91, end * 1.05, lift);
    glow(c, x, y, end * 1.3, "#ffb14c" + Math.floor(166 * light).toString(16).padStart(2, "0"));
    let n = 0;
    for (let i = 0; i < 20; i++) {
      const row = Math.floor(i / cols), col = i % cols;
      if (row === Math.floor(rows / 2) && col === Math.floor((cols - 1) / 2)) continue;
      const k = smooth((gone * 1.62 - (n++ * 7 % 19) * 0.045) * 3);
      if (k === 1) continue;
      c.save();
      c.globalAlpha = 1 - k;
      const a = w / 2 + (col - (cols - 1) / 2) * spacing;
      const b = top + row * spacing * 0.74;
      loaf(c, a, b - (isCalm ? 0 : 30 * k), spacing * 0.91, sin(i * 52) * 0.15, i);
      c.restore();
    }
    loaf(c, x, y, width, -0.07);
    steam(c, x, y - width * 0.16, width, isCalm ? 0.47 : t);
    if (lift > 0) {
      c.save();
      c.globalAlpha = lift;
      const px = w / 2 + end * 0.52, py = center - (isCalm ? 0 : (1 - lift) * 20);
      oval(c, px + end * 0.07, py + end * 0.31, end * 0.38, end * 0.053, "#32111678");
      jug(c, px, py - end * 0.023, end * 0.68, -0.07);
      c.restore();
    }
    c.save();
    c.globalAlpha = 1 - smooth(gone * 3);
    title(c, de ? "Zwanzig Laibe" : "Twenty loaves", w / 2, top - spacing * 0.53, tall ? 50 : 35);
    c.restore();
    if (focus > 0) {
      c.save();
      c.globalAlpha = focus;
      const size = min(w * 0.065, h * 0.063);
      title(c, de ? "Sein Abendessen" : "His supper", w / 2, center + end * 0.51, size);
      line(c, [w / 2 - 64, center + end * 0.51 + size, w / 2 + 64, center + end * 0.51 + size], gold, 1.5);
      c.restore();
    }
  });
  return { ...shot, state };
}

const rates = [2, 1, 3, 10, 1, 6, 4, 9, 8, 2];
const total = rates.length;
const pairs = [];
// Around the edge, then towards the middle. Opposites occur only once.
for (let d = 1; d <= total / 2; d++) {
  for (let i = 0; i < (2 * d === total ? d : total); i++) pairs.push([i, (i + d) % total]);
}

function disc(c, x, y, size) {
  oval(c, x + 1, y + 6, size, size, "#130f1288");
  oval(c, x, y, size, size, "#db9e54");
  oval(c, x, y, size - 2, size - 2, colors(c.createLinearGradient(x, y - size, x, y + size), [[0, "#427269"], [0.6, "#193d3a"], [1, "#10262b"]]));
}

export function pricebook(film, words) {
  const state = { threads: 0, quotes: 0, bread: 0, jug: 0, equal: 0 };
  // Only the two quantities in the picture are used to derive this ratio.
  const example = {
    get count() { return Math.floor(pairs.length * state.threads); },
    get ratio() { return state.equal >= 1 ? rates[5] / rates[0] : null; },
  };
  const shot = print(film, "woven", ({ c, w, h, cache, t }) => {
    const { threads, quotes, bread, jug: pot, equal } = state;
    const de = words.language === "de";
    const side = w / h >= 1.24;
    const area = min(w * (side ? 0.88 : 0.94), h * (side ? 1.58 : 0.79));
    const radius = min(area * (side ? 0.238 : 0.361), h * (side ? 0.288 : 0.203));
    const x0 = w * 0.5 - (side ? area * 0.22 : 0);
    const y0 = h * (side ? 0.444 : 0.434) - (side ? 0 : radius * 0.42);
    const x1 = w / 2 + (side ? area * 0.245 : 0);
    const y1 = side ? y0 : y0 + radius * 1.94;
    const points = rates.map((_, i) => {
      const a = -Math.PI * 0.5 + tau * i / total;
      return [x0 + radius * cos(a), y0 + radius * sin(a)];
    });
    cache("board", (g) => {
      worktop(g, w, h);
      g.fillStyle = "#1c1219a3";
      g.fillRect(0, 0, w, h);
      oval(g, x0, y0, radius * 1.146, radius * 1.146, "#143734ec");
      oval(g, x0, y0, radius * 1.102, radius * 1.102, "#132e2e");
      const d = random(777);
      for (let j = 0; j < 220; j++) {
        const a = j * tau / 220;
        const x = x0 + cos(a) * radius * 1.12, y = y0 + sin(a) * radius * 1.12;
        oval(g, x, y, 0.7 + d(), 1.8, "#f7e49898", a);
      }
      glow(g, x0 - radius * 0.2, y0 - radius * 0.32, radius * 1.21, "#7dac8755");
      tooth(g, w, h, 0.07);
    });
    const count = pairs.length * threads;
    c.save();
    c.globalAlpha = 1 - quotes * 0.87;
    for (let j = 0; j < Math.ceil(count); j++) {
      const [a, b] = pairs[j];
      const p = points[a], q = points[b];
      const k = isCalm ? 1 : smooth((count - j) * 0.86);
      const x = mix(p[0], q[0], k), y = mix(p[1], q[1], k);
      line(c, [...p, x, y], "#ffca755b", radius * 0.013);
      line(c, [...p, x, y], "#ffdf8ba3", radius * 0.0043);
      if (k < 1) spark(c, x, y, 9, "#fff3af");
    }
    c.restore();
    cache("goods", (g) => {
      points.forEach(([x, y], i) => {
        disc(g, x, y, radius * 0.222);
        good(g, i, x, y, radius * 0.322);
      });
    });
    if (quotes > 0) {
      points.forEach(([x, y], i) => {
        c.save();
        const active = i === 0 ? bread : i === 5 ? pot : 0;
        const size = radius * (0.114 + 0.036 * active);
        const qx = mix(x, x0, 0.23), qy = mix(y, y0, 0.23);
        if (active) glow(c, x, y, radius * 0.34, "#ffd3894c");
        c.globalAlpha = smooth(quotes * 1.5 - i * 0.05);
        oval(c, qx, qy, size, size, active ? "#ffcc66" : "#ffeab7");
        title(c, rates[i], qx, qy + size * 0.1, size * 1.36, "#391e1a");
        c.restore();
      });
      c.save();
      c.globalAlpha = quotes;
      const swell = isCalm ? 0 : sin(t * 1.8) * 0.02;
      glow(c, x0, y0, radius * (0.54 + swell), "#ffd58961");
      shell(c, x0, y0, radius * (0.58 + swell));
      c.restore();
    }
    const size = side ? area * 0.051 : min(area * 0.072, h * 0.054);
    const top = y1 - size * (side ? 2.75 : 0.97);
    const max = area * (side ? 0.437 : 0.94);
    title(c, de ? "Am nächsten Markttag" : "Next market day", x1, top, size * 0.52, "#f5cc91", max, "Plex Sans");
    if (quotes < 1) {
      c.save();
      c.globalAlpha = 1 - quotes;
      const label = de ? "Zehn Waren" : "Ten goods";
      const full = example.count;
      if (side) {
        title(c, label, x1, y1 - size * 1.37, size, paper, max);
        title(c, full, x1, y1 + size * 0.41, size * 2.15, "#ffe09b", max);
        title(c, de ? "Paare" : "pairs", x1, y1 + size * 2.03, size * 0.8, paper, max);
      } else {
        title(c, label + " · " + full + (de ? " Paare" : " pairs"), x1, y1 + size * 0.18, size, paper, max);
      }
      c.restore();
    }
    if (quotes) {
      c.save();
      c.globalAlpha = quotes;
      const text = de ? "Preise in Muscheln" : "Prices in shells";
      title(c, text, x1, side ? y1 - size * 1.7 : y1 - size * 0.11, size * 0.8, paper, max);
      const y = y1 + (side ? 0.16 : 1.21) * size;
      const distance = min(size * 1.92, max * 0.255);
      for (const [i, active, sign] of [[0, bread, -1], [5, pot, 1]]) {
        const x = x1 + distance * sign;
        if (active) glow(c, x, y, size * 1.28, "#ffc8863c");
        good(c, i, x, y, size * 1.74);
        title(c, rates[i], x, y + size * 1.51, size, active ? gold : paper);
      }
      if (equal > 0) {
        c.fillStyle = "#1c121a";
        c.globalAlpha = 0.94 * equal;
        c.beginPath();
        c.roundRect(x1 - max * 0.53, y - size, max * 1.06, size * 3.19, size * 0.31);
        c.fill();
        c.globalAlpha = equal;
        for (let i = 0; i < rates[5] / rates[0]; i++) {
          const shift = (i - 1) * size * 0.71;
          loaf(c, x1 - distance + shift, y + (i % 2 ? -0.09 : 0.24) * size, size * 1.27, i * 0.12 - 0.2, i);
        }
        title(c, "=", x1 + size * 0.16, y + size * 0.16, size * 1.1, gold);
        jug(c, x1 + distance, y + size * 0.04, size * 1.32, -0.08);
        title(c, de ? "3 Brote" : "3 loaves", x1 - distance, y + size * 1.45, size * 0.72);
        title(c, de ? "1 Krug" : "1 jug", x1 + distance, y + size * 1.45, size * 0.72);
      }
      c.restore();
    }
  });
  return { ...shot, state, example };
}
