// The fair seen from the treasurer's desk. The two winters have one
// opening balance sheet. The second is a counterfactual, not a second run.
import { colors, glow, isCalm, line, mix, oval, plane, random, smooth, spark, tooth } from "../../shared/together/print.js";
import { arc, box, letter, sans, serif } from "../../shared/together/typeset.js";
import { change, m2, position } from "./figures.js";

const { sin, cos, min, max, PI } = Math;
const ink = "#2d3838", rust = "#93361d", blue = "#0e584e", faint = "#5b5241";

function bound(c, w, h, tall, blank) {
  const d = random(4210);
  c.fillStyle = "#101d26";
  c.fillRect(0, 0, w, h);
  glow(c, w * 0.6, h * 0.42, w * 0.7, "#57645e", "#101d26", h * 0.77);
  for (let i = 0; i < 430; i++) {
    const y = h * d();
    line(c, [0, y - 0.12 * h, w, y + 0.24 * h], "#acc99b0b", d() * 5);
  }
  const pad = tall ? 17 : 32;
  const top = h * 0.047;
  const length = h * (tall ? 0.819 : 0.798);
  c.save();
  c.shadowBlur = 34;
  c.shadowColor = "#0a110ecb";
  c.shadowOffsetY = 18;
  box(c, pad - 14, top - 8, w - pad * 2 + 28, length + 28, 12, "#1c322e");
  c.shadowColor = "transparent";
  box(c, pad - 11, top - 5, w - pad * 2 + 22, length + 22, 10, "#ad8047", 1.8);
  for (let i = 7; i >= 1; i--) {
    const dy = 1.58 * i;
    box(c, pad - dy * 0.28, top + dy, w - pad * 2 + dy * 0.56, length, 8, i % 2 ? "#99744a" : "#c8aa77");
  }
  const paper = colors(c.createLinearGradient(0, top, 0, top + length), [[0, "#dfc993"], [0.09, "#f7e6be"], [0.44, "#f3e4bf"], [0.9, "#ead5a9"], [1, "#d5b98a"]]);
  box(c, pad, top, w - 2 * pad, length, 8, paper);
  for (let i = 0; i < 620; i++) {
    const x = mix(44, w - 44, d()), y = top + length * d();
    oval(c, x, y, d() * 2.8 + 0.15, d() * 0.59 + 0.1, "#71481c34", d() * 2);
    if (i % 7 === 0) glow(c, x, y, d() * 52, "#86502e0b");
  }
  if (!blank) {
    const center = w * 0.5;
    const seam = colors(c.createLinearGradient(center - 108, 0, center + 108, 0), [
      [0, "#713d2100"], [0.34, "#79462215"], [0.479, "#6a391d42"], [0.5, "#4e341a8f"], [0.526, "#6142234d"], [0.68, "#6142230a"], [1, "#44221000"],
    ]);
    c.fillStyle = seam;
    c.fillRect(center - 108, top, 216, length + 12);
    for (let i = 0; i < 4; i++) {
      const strip = 52 + i * 0.43;
      arc(c, center - strip, top + length, center - 32, top + length - 2 - i, center, top + length + 12 - i, "#7b614950", 2);
      arc(c, center, top + length + 12 - i, center + 32, top + length - 2 - i, center + strip, top + length, "#7b614950", 2);
    }
    const tx = center + 12;
    plane(c, [tx - 11, top - 13, tx + 13, top - 13, tx + 20, top + 24, tx + 6, top + 16, tx - 4, top + 25], "#9d3e2d");
    line(c, [tx - 6, top - 10, tx - 1, top + 13], "#f1955b", 1.4);
  }
  for (let i = 0; i < 2; i++) box(c, pad + 11 + i * 6, top + 11 + i * 6, w - 2 * pad - 22 - i * 12, length - 22 - i * 12, 3, "#85633752", 1.8 - 0.62 * i);
  tooth(c, w, h, 0.074);
  c.restore();
}

function disc(c, x, y, radius, face = "10") {
  const r = radius;
  oval(c, x, y + 3.2, r, r * 0.92, "#704c2b");
  const shade = colors(c.createLinearGradient(x - r, y - r, x + r, y + r), [[0, "#885127"], [0.42, "#efb957"], [0.61, "#f6d884"], [1, "#9d561d"]]);
  oval(c, x, y, r, r * 0.92, shade);
  c.save();
  c.translate(x, y);
  c.scale(r / 30, r / 30);
  for (let i = 0; i < 25; i++) {
    const a = i * 2 * PI / 25;
    line(c, [25 * cos(a), 23 * sin(a), 28 * cos(a), 25 * sin(a)], "#85542ac1", 1.45);
  }
  letter(c, face, 0, 0, 29, "#68411c");
  c.restore();
}

function note(c, x, y, r, defaults) {
  c.save();
  c.translate(x, y);
  c.rotate(-0.09);
  box(c, -1.12 * r + 2, -0.75 * r + 4, 2.24 * r, 1.5 * r, 3, "#60442366");
  box(c, -1.12 * r, -0.75 * r, 2.24 * r, 1.5 * r, 3, "#e1cfa0");
  box(c, -1.09 * r, -0.73 * r, 2.18 * r, 1.46 * r, 2, "#5c513681", 1.7);
  for (let j = 0; j < 5; j++) line(c, [-r * 0.83, r * (-0.5 + j * 0.24), r * (0.72 + sin(3 * j) * 0.1), r * (-0.5 + j * 0.24)], "#7d7359bd", 1.3);
  oval(c, 0.6 * r, 0.32 * r, r * 0.25, r * 0.23, "#922f20");
  spark(c, 0.6 * r, 0.31 * r, r * 0.15);
  if (defaults > 0) {
    c.globalAlpha *= defaults;
    line(c, [-r * 0.82, -0.61 * r, 0.93 * r, 0.68 * r], rust, 5);
    line(c, [-r * 0.7, 0.72 * r, r * 0.63, -0.51 * r], rust, 5);
  }
  c.restore();
}

function printed(c, alpha, draw) {
  if (!alpha) return;
  c.save();
  c.globalAlpha *= alpha;
  draw();
  c.restore();
}

export function accounts({ c, w, h, tall, cache }, s, de) {
  cache("bound", (g) => bound(g, w, h, tall, false));
  const { cash, due, short, other, loss, insolvency } = s;
  const bad = position({ loans: 100 - Math.round(20 * loss) });
  const a = position();
  const left = w * 0.263, right = w - left, mid = w / 2;
  const wide = w * 0.387;
  const title = other > 0.5 ? de ? "Ein Kreditausfall" : "A loan loss" : de ? "Die Bank heute" : "The bank today";
  const euro = (n) => de ? n + " €" : "€" + n;
  const listY = h * (tall ? 0.192 : 0.207);
  const numberY = h * 0.418;
  const middle = h * (tall ? 0.32 : 0.316);
  const sub = h * (tall ? 0.528 : 0.555);
  const dark = "#e5d29f";
  const head = tall ? 39 : 34;
  const large = tall ? 85 : 65;
  const small = tall ? 37 : 30;
  printed(c, 1 - sin(PI * other), () => {
    letter(c, title, mid, h * 0.125, tall ? 59 : 48, ink, 0.79 * w);
    const header = (x, label, n, color, visible) => {
      printed(c, visible, () => {
        letter(c, label, x, listY, head, ink, wide);
        line(c, [x - wide * 0.46, listY + 36, x + wide * 0.46, listY + 36], "#643e2880", 1.5);
        letter(c, euro(n), x, numberY, large, color, wide);
      });
    };
    if (other < 0.5) {
      header(left, de ? "Bargeld" : "Cash", a.cash, blue, cash);
      header(right, de ? "Jetzt fällig" : "Due now", a.due, ink, due);
      const r = min(45, wide * 0.136, h * 0.049);
      const gap = r * 2.18;
      for (let i = 0; i < 3; i++) {
        const shift = (1 - smooth(cash * 2.4 - i * 0.36)) * (isCalm ? 0 : r * 2);
        if (i < 2) printed(c, cash, () => disc(c, left + (i - 0.5) * gap - shift, middle, r));
        printed(c, due, () => {
          const px = right + (i - 1) * gap;
          c.beginPath();
          c.ellipse(px, middle, r, r * 0.92, 0, 0, 2 * PI);
          c.setLineDash([6, 5]);
          c.lineWidth = 2.8;
          c.strokeStyle = i === 2 ? rust : blue;
          c.stroke();
          c.setLineDash([]);
          if (i === 2) {
            letter(c, "?", px, middle, r * 1.2, rust);
          } else {
            letter(c, "10", px, middle, r * 0.9, blue);
          }
        });
      }
      printed(c, short, () => {
        letter(c, (de ? "Heute fehlen " : "Short today by ") + euro(a.short), mid, sub, tall ? 55 : 44, rust, w * 0.84);
        const msg = de ? "100 € aus Krediten erst später" : "€100 in loans due later";
        note(c, mid - min(295, w * 0.36), h * 0.655, tall ? 43 : 36, 0);
        letter(c, msg, mid + 48, h * 0.655, small, ink, w * 0.64, sans);
        printed(c, s.term, () => letter(c, de ? "Liquiditätsengpass" : "Liquidity shortage", mid, h * 0.757, tall ? 49 : 35, blue, w * 0.77, serif));
      });
    } else {
      header(left, de ? "Vermögen" : "Assets", bad.assets, ink, 1);
      header(right, de ? "Einlagen" : "Deposits", bad.deposits, ink, 1);
      const r = min(43, wide * 0.095, h * 0.041);
      disc(c, left - 3.3 * r, middle, r * 0.95);
      disc(c, left - 1.7 * r, middle, r * 0.95);
      for (let i = 0; i < 5; i++) note(c, left + 0.1 * r + i * 0.78 * r, middle + (2 - i) * 0.14 * r, r * 1.21, i === 4 ? loss : 0);
      for (let i = 0; i < 11; i++) {
        const px = right + (i - 5) * r * 0.72;
        line(c, [px, middle + r * 0.95, px, middle - r * 0.95], i === 10 && loss > 0.9 ? rust : blue, r * 0.48);
      }
      letter(c, euro(bad.cash) + " + " + euro(bad.loans), left, sub, tall ? 38 : 32, ink, wide, sans);
      letter(c, de ? "Kundengelder" : "Clients’ funds", right, sub, tall ? 36 : 32, ink, wide, sans);
      const y = h * 0.654;
      const eq = euro(bad.assets) + " − " + euro(bad.deposits) + " = " + (bad.equity < 0 ? "−" : "") + euro(Math.abs(bad.equity));
      box(c, mid - min(350, w * 0.43), y - 46, min(700, w * 0.86), 92, 6, dark);
      letter(c, eq, mid, y, tall ? 49 : 45, bad.equity < 0 ? rust : blue, w * 0.8);
      printed(c, insolvency, () => letter(c, de ? "Überschuldung" : "Insolvency", mid, h * 0.757, tall ? 49 : 35, rust, w * 0.87));
    }
  });
}

// Three entries emerge from the general idea of money. Keep each
// illustration in view until it settles beside its spoken name.
function components(c, w, h, tall, de, gather, progress) {
  const x = w / 2;
  const r = min(45, w * 0.04);
  const items = de ? ["Bargeld", "Giroguthaben", "Sparguthaben"] : ["Cash", "Checking accounts", "Savings accounts"];
  const dx = min(w * 0.12, 118);
  const cx = x - 2.25 * dx;
  const row = min(h * 0.15, 230);
  const positions = items.map((_, i) => h * 0.48 + (i - 1) * row);
  for (const [i, label] of items.entries()) {
    // At first the three miniatures rest around a hand-drawn sum sign.
    const out = smooth(gather * 2.1 - i * 0.5);
    const phase = progress * 3.58 - i * 1.12;
    const u = smooth(phase / 0.86);
    const start = isCalm ? cx : x + (i - 1) * dx * (1.84 + 0.36 * out);
    const py = isCalm ? positions[i] : h * 0.48 + (i === 1 ? -1 : 0.47) * (1 - out) * r;
    const px = mix(start, cx, u);
    // Give the second label room before the book crosses its line.
    const down = i === 2 ? smooth((progress - 0.21) * 5.2) : u;
    const y = mix(py, positions[i], down);
    const size = r * (isCalm ? 1 : (1 + (1 - u) * (0.25 + 0.17 * out)));
    printed(c, 0.32 + 0.68 * out, () => {
      if (i === 0) disc(c, px, y, size, "$");
      if (i === 1) note(c, px, y, size * 1.24, 0);
      if (i === 2) {
        box(c, px - 1.11 * size, y - 1.05 * size, size * 2.2, size * 1.85, 6, blue);
        line(c, [px - size * 0.86, y - size, px - size * 0.86, y + size * 0.75], "#d8ae6d", 3);
        for (let j = 0; j < 3; j++) line(c, [px - size * 0.38, y - size * 0.48 + j * 7, px + size * 0.58, y - size * 0.48 + j * 7], "#dbbb7d", 2);
        disc(c, px + size * 0.9, y + size * 0.57, 0.75 * size, "$");
      }
    });
    if (i < 2 && !isCalm) {
      const along = x + (i - 0.5) * 2.2 * dx;
      const my = h * 0.48;
      const inked = smooth(gather * 2.3 - i * 0.75 - 0.32);
      const half = r * 0.39;
      printed(c, inked * (1 - smooth(progress * 8)), () => {
        line(c, [along - half, my, along - half + half * 2 * inked, my], blue, 3.3);
        line(c, [along, my - half, along, my - half + half * 2 * inked], blue, 3.3);
      });
    }
    printed(c, smooth((phase - 0.84) / 0.46), () => {
      const base = positions[i];
      letter(c, label, x - 1.23 * dx, base, tall ? 55 : 44, ink, 3.91 * dx, serif, "left");
      line(c, [x - 3.1 * dx, base + 1.4 * r, x + 3.1 * dx, base + 1.4 * r], "#6749214a", 1.3);
    });
  }
  letter(c, de ? "Drei Beispiele" : "Three examples", x, h * 0.752, tall ? 41 : 31, faint, w * 0.84, sans);
}

export function aggregate({ c, w, h, tall, cache }, s, de) {
  cache("graph", (g) => bound(g, w, h, tall, true));
  const mid = w / 2;
  const meter = de ? "Geldmenge M2 · USA" : "Money stock M2 · US";
  letter(c, meter, mid, h * 0.127, tall ? 60 : 48, ink, w * 0.817);
  printed(c, 1 - smooth(s.chart * 2.12), () => components(c, w, h, tall, de, s.gather, s.list));
  if (s.chart <= 0.5) return;
  c.globalAlpha *= smooth((s.chart - 0.5) * 2);
  const unit = de ? "Dezember · Mrd. US-Dollar" : "December · billions of US dollars";
  letter(c, unit, mid, h * 0.2, tall ? 38 : 28, faint, w * 0.86, sans);
  const format = (n, precision = 1) => n.toLocaleString(de ? "de" : "en", { minimumFractionDigits: precision, maximumFractionDigits: precision });
  const a = min(w * 0.435, 608);
  const left = mid - a + (tall ? 117 : 139), distance = (2 * a - (tall ? 149 : 194)) / (m2.length - 1);
  // A ruled line, with no filled bars below it. The two endpoints
  // read their values straight from the plotted series.
  const baseline = 0.497 * h;
  const place = (i) => [left + i * distance, baseline - (m2[i] - 14000) / 10000 * h * 0.24];
  const high = s.dip > 0.5;
  const idx = high ? [3, 4] : [0, 6];
  for (let j = 0; j < 6; j++) {
    const y = baseline - j * 0.048 * h;
    if (j % 2 === 0) letter(c, format(14000 + j * 2000, 0), left - 21, y, tall ? 29 : 23, faint, 97, sans, "right");
    line(c, [left - 11, y, mid + a, y], "#5347294f", 1.3);
  }
  for (let j = 0; j < m2.length; j++) {
    const [x, y] = place(j);
    const inView = j === 0 ? 1 : smooth((6.4 * s.draw - j + 0.43) / 0.72);
    printed(c, inView, () => {
      line(c, [x, h * 0.252, x, baseline + 8], "#5347293a", 1.2);
      const color = idx.includes(j) ? high ? rust : blue : ink;
      letter(c, String(2019 + j), x, baseline + (tall ? 53 : 33), tall ? 30 : 26, color, distance * 0.945, sans);
    });
    if (j === 0) continue;
    const visible = smooth(s.draw * 6 - j + 1);
    const [x0, y0] = place(j - 1);
    const end = [mix(x0, x, visible), mix(y0, y, visible)];
    line(c, [x0, y0, ...end], "#184f4c", 4.5);
    if (j === 4 && s.dip) printed(c, s.dip, () => line(c, [x0, y0, x, y], rust, 7.5));
  }
  for (let j = 0; j < m2.length; j++) {
    const [x, y] = place(j);
    const appear = j === 0 ? 1 : smooth(s.draw * 6 - j + 1);
    const mark = idx.includes(j) && (s.overall || j === 0);
    printed(c, appear, () => {
      const color = high && mark ? rust : blue;
      if (mark) {
        oval(c, x, y, 22, 22, color + "36");
        glow(c, x, y, 44, color + "30");
      }
      oval(c, x, y, mark ? 12 : 7, mark ? 12 : 7, color);
      oval(c, x, y, mark ? 5 : 3, mark ? 5 : 3, "#f7e1ab");
    });
  }
  const numbers = [idx[0], idx[1]];
  printed(c, s.overall * (1 - sin(PI * s.dip)), () => {
    const gap = min(274, w * 0.195);
    const color = high ? rust : blue;
    for (let i = 0; i < 2; i++) {
      const x = mid + (2 * i - 1) * gap;
      letter(c, String(2019 + numbers[i]), x, h * 0.61, tall ? 39 : 27, ink, gap * 1.65, sans);
      letter(c, format(m2[numbers[i]]), x, h * 0.664, tall ? 50 : 41, color, gap * 1.66, sans);
    }
    letter(c, "→", mid, h * 0.656, 53, color, gap * 0.45, sans);
    const percent = change(2019 + idx[0], 2019 + idx[1]);
    letter(c, (percent > 0 ? "+" : "−") + format(Math.abs(percent)) + " %", mid, h * 0.754, tall ? 72 : 54, color, 0.69 * w);
  });
}

// Date of publication matters here. These are the revised March 2004
// Eurostat figures for 2003. The Council decisions used earlier estimates.
const ratios = [[3.9, 4.1], [64.2, 63.0]];
const pct = (n, de) => (de ? n.toFixed(1).replace(".", ",") + " %" : n.toFixed(1) + "%");

function seal(c, x, y, size, angle) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.scale(size, size);
  const pts = [];
  const d = random(984);
  for (let j = 0; j < 40; j++) {
    const a = 2 * PI * j / 40;
    const r = 76 + d() * 7 - 5 * (j % 2);
    pts.push(r * cos(a), r * sin(a));
  }
  c.shadowBlur = 17;
  c.shadowColor = "#1a1204ab";
  c.shadowOffsetY = 4;
  plane(c, pts, "#77311f");
  c.shadowColor = "transparent";
  const wax = colors(c.createLinearGradient(-53, -41, 58, 45), [[0, "#db7246"], [0.24, "#a33419"], [0.68, "#78221c"], [1, "#b34627"]]);
  oval(c, 0, 0, 72.5, 72.5, wax);
  oval(c, -1.5, -1, 62, 62, "#621c11");
  oval(c, 0, 1, 59, 59, wax);
  for (let i = 0; i < 24; i++) {
    const a = PI * i / 12;
    oval(c, 51 * cos(a), 51 * sin(a), 1.8, 1.8, "#ffbd7779");
  }
  for (let k = 0; k < 2; k++) {
    const stroke = k ? "#e78b5e" : "#4c180e";
    c.translate(0, k ? -3 : 1);
    line(c, [0, -34, 0, 26], stroke, 5);
    line(c, [-36, -18, 35, -18], stroke, 4.5);
    line(c, [-15, 27, 15, 27], stroke, 4.5);
    for (const p of [-25, 25]) {
      line(c, [p - 12, 8, p, -18, p + 12, 8], stroke, 2.8);
      arc(c, p - 13, 8, p, 26, p + 13, 8, stroke, 4);
      line(c, [p - 12, 8, p + 12, 8], stroke, 3);
    }
  }
  c.restore();
}

function reference(c, w, h, tall, de, s) {
  const size = min(w / 900, h / 754);
  const mid = w / 2;
  const cols = [mid - w * 0.225, mid + w * 0.225];
  const wide = w * 0.37;
  const limit = [de ? "3 %" : "3%", de ? "60 %" : "60%"];
  const head = de ? ["Jahresdefizit", "Schuldenstand"] : ["Annual deficit", "Public debt"];
  const y = h * 0.255;
  letter(c, "Maastricht", mid, h * 0.139, tall ? 55 : 44, ink, w * 0.74);
  const caption = de ? "REFERENZWERTE" : "REFERENCE VALUES";
  letter(c, caption, mid, h * 0.204, tall ? 27 : 21, rust, w * 0.69, sans);
  for (const [i, x] of cols.entries()) {
    const appear = i === 0 ? s.deficit : s.debt;
    printed(c, appear, () => {
      letter(c, head[i], x, y + h * 0.029, tall ? 41 : 33, ink, wide, sans);
      letter(c, limit[i], x, h * (tall ? 0.395 : 0.382), 87 * size, blue, wide);
      const left = x - wide / 2, right = left + appear * wide;
      line(c, [left, h * 0.453, right, h * 0.453], "#8d5434", 2);
      for (const edge of [left, right]) oval(c, edge, h * 0.453, 3.8, 3.8, "#865236", PI / 4);
    });
  }
  const ratio = de ? "jeweils in % des Bruttoinlandsprodukts" : "each as a share of gross domestic product";
  printed(c, s.gdp, () => letter(c, ratio, mid, h * 0.505, tall ? 34 : 29, faint, w * 0.796, sans));
  const names = de ? ["Deutschland", "Frankreich"] : ["Germany", "France"];
  const intro = de ? "2003 · Eurostat vom 16.03.2004" : "2003 · Eurostat, 16 March 2004";
  printed(c, s.figures, () => {
    letter(c, intro, mid, h * 0.593, tall ? 35 : 28, ink, w * 0.79);
    for (let row = 0; row < 2; row++) {
      const y = h * (0.672 + 0.071 * row);
      const column = w * 0.374;
      printed(c, smooth(s.figures * 1.25 - row * 0.25), () => {
        letter(c, names[row], mid, y, tall ? 34 : 27, ink, w * 0.286, sans);
        for (const i of [0, 1]) {
          const value = pct(ratios[i][row], de);
          const x = cols[i] + (i ? 1 : -1) * column * 0.112;
          letter(c, value, x, y, (tall ? 47 : 36) * size, i === 0 ? rust : ink, w * 0.206);
        }
      });
    }
  });
}

function decision(c, w, h, tall, de, s) {
  const mid = w / 2, maxWidth = w * 0.798;
  const heading = de ? "Das Defizitverfahren" : "Excessive deficit procedure";
  const names = de ? "Deutschland und Frankreich" : "Germany and France";
  letter(c, heading, mid, h * 0.14, tall ? 50 : 47, ink, maxWidth);
  letter(c, names, mid, h * 0.208, tall ? 33 : 25, faint, maxWidth, sans);
  const axis = w * 0.15;
  const x = w * 0.221;
  const wide = w * 0.633;
  const radius = tall ? 13 : 10;
  line(c, [axis, h * 0.315, axis, h * (0.315 + 0.215 * s.court)], blue, 3.3);
  const entries = de ? [
    ["25. November 2003 · Rat der EU", "Verfahren ausgesetzt"],
    ["13. Juli 2004 · EuGH · C‑27/04", "Aussetzung für nichtig erklärt"],
  ] : [
    ["25 November 2003 · EU Council", "Proceedings on hold"],
    ["13 July 2004 · ECJ · C‑27/04", "Suspension annulled"],
  ];
  for (let row = 0; row < 2; row++) {
    const y = h * (0.315 + row * 0.215);
    printed(c, row ? s.court : 1, () => {
      const color = row ? blue : rust;
      oval(c, axis, y, radius + 4, radius + 4, "#efd9aa");
      oval(c, axis, y, radius, radius, color);
      letter(c, entries[row][0], x, y, tall ? 33 : 25, color, wide, sans, "left");
      letter(c, entries[row][1], x, y + h * 0.075, tall ? 43 : 39, ink, wide, serif, "left");
    });
  }
  printed(c, s.stamp, () => {
    const px = w * 0.806, py = h * 0.73;
    const r = min(w / 1016, h / 915);
    line(c, [x, py - 19, px - r * 94, py - 19], rust + "88", 1.6);
    const note = de ? "Keine automatische Strafe" : "No automatic penalty";
    letter(c, note, x, py + 18, tall ? 33 : 29, rust, px - x - r * 92, sans, "left");
    seal(c, px, py, r * (isCalm ? 1 : 1.22 - 0.22 * s.stamp), -0.164);
  });
}

export function treaty({ c, w, h, tall, cache }, s, de) {
  cache("sheet", (g) => bound(g, w, h, tall, true));
  printed(c, 1 - s.turn, () => reference(c, w, h, tall, de, s));
  printed(c, s.turn, () => decision(c, w, h, tall, de, s));
  if (s.turn > 0 && s.turn < 1 && !isCalm) {
    // Thin shadow of the edge as the paper passes the lamp.
    const x = mix(w * 1.2, -w * 0.2, s.turn);
    c.fillStyle = colors(c.createLinearGradient(x - 30, 0, x + 117, 0), [[0, "#b4925b00"], [0.31, "#fff5caba"], [0.34, "#59270345"], [1, "#693a1300"]]);
    c.fillRect(x - 32, h * 0.053, 151, h * 0.792);
  }
}
