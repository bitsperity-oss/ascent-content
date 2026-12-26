// Ida's desk by the window. Nineteen recipients, two postal rates.
// Stamp prices are in cents, the other two observations are price indices.
import { colors, glow, isCalm, line, mix, oval, plane, print, random, smooth, spark, tau, tooth } from "../../shared/together/print.js";
import { arc, box, letter, sans } from "../../shared/together/typeset.js";
import { foods, letters, postage, prices } from "./figures.js";

const paper = "#fff1d2", gold = "#ffc586", mint = "#a0dfcc";
const addresses = [
  "Tomás", "Anna", "Emil", "Greta", "Flor", "Luca", "Alma", "Marie", "Noah", "Pia",
  "Robin", "Juri", "Edda", "Amara", "Leo", "Lotte", "Mira", "Jonas", "Nora",
];

function desk(c, w, h) {
  const d = random(2231);
  c.fillStyle = colors(c.createLinearGradient(0, 0, w * 0.79, h), [[0, "#446b6e"], [0.45, "#263e43"], [1, "#122733"]]);
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < 1700; i++) {
    const y = h * 1.5 * d() - h * 0.18;
    const wind = d() * 5 + 2;
    const points = [];
    for (let x = -44; x < w + 110; x += 53) points.push(x, y + x * 0.08 + Math.sin(x / 190 + y * 0.06) * wind);
    line(c, points, d() < 0.56 ? "#060f1517" : "#b3dae310", d() ** 3 * 3);
  }
  for (let k = -1; k < 4; k++) {
    const y = h * (0.25 * k + 0.1);
    line(c, [0, y, w, y + w * 0.08], "#11232ea8", 5);
    line(c, [0, y + 3, w, y + w * 0.08 + 3], "#bedfe53d", 3);
  }
  // Light through two mullions, with soft edges from the snowfall.
  c.save();
  c.filter = "blur(10px)";
  for (let j = 0; j < 3; j++) {
    const x = (0.08 + j * 0.37) * w;
    plane(c, [x, -100, x + w * 0.32, -100, x + w * 0.32 - h * 0.5, h, x - h * 0.5, h], "#8cd7ee14");
  }
  c.restore();
  glow(c, w, h * 0.96, w * 0.54, "#fa9c5145");
  // A branch of fir and a few red berries.
  for (const [x, y, a] of [[w + 17, -45, 0.4], [-43, h + 26, -2.86]]) {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.scale(h > w ? 1.34 : 1, h > w ? 1.34 : 1);
    for (let j = -1; j <= 1; j++) {
      c.rotate(j === -1 ? -0.3 : 0.32);
      const length = j === 0 ? 296 : 234;
      line(c, [0, 0, 0, length], "#75452d", 4);
      for (let i = 0; i < length; i += 4) {
        const to = 50 * d() + 16;
        for (const side of [-1, 1]) {
          const slope = d() + 0.5;
          arc(c, 0, i, 17 * side, i, to * side * slope, i + to, ["#579b7a", "#316750", "#1a534b", "#7aaaa1"][Math.floor(d() * 4)], d() * 4 + 0.75);
        }
      }
      for (let i = 0; i < 5; i++) {
        const a = i * 1.86;
        const x = 20 * Math.cos(a), y = 172 + 29 * Math.sin(a);
        oval(c, x + 3, y + 5, 12, 12, "#1a1e2c70");
        oval(c, x, y, 11, 12, "#ad3831");
        oval(c, x - 3, y - 3, 5, 7, "#e97049", 0.5);
        oval(c, x - 5, y - 4, 2, 2, "#fff6ce");
      }
    }
    c.restore();
  }
  tooth(c, w, h, 0.094);
}

function stationery(name, price) {
  const page = document.createElement("canvas");
  page.width = 528;
  page.height = 328;
  const c = page.getContext("2d");
  c.translate(264, 164);
  c.lineCap = c.lineJoin = "round";
  c.rotate(Math.sin(name.charCodeAt(1)) * 0.034);
  const surface = colors(c.createLinearGradient(-230, -145, 236, 140), [[0, "#fff4d8"], [0.73, "#f5dfb8"], [1, "#e5bd86"]]);
  box(c, -230, -138, 460, 276, 6, surface);
  box(c, -216, -124, 432, 248, 4, "#b3976a", 1.3);
  for (let j = 0; j < 3; j++) line(c, [-190, -98 + j * 13, -134 + j * 8, -98 + j * 13], "#8d725885", 3);
  letter(c, name, 0, 20, 54, "#383d42", 352);
  arc(c, -122, 70, 0, 65, 123, 65, "#998067", 2);
  if (price) {
    const stamp = price === 80 ? "#276967" : "#a34239";
    box(c, 111, -111, 84, 99, 1, stamp);
    for (const x of [111, 195]) {
      for (let i = 0; i <= 8; i++) oval(c, x, -110 + i * 12, 4, 4, paper);
    }
    for (const y of [-111, -12]) {
      for (let i = 0; i <= 7; i++) oval(c, 112 + i * 12, y, 4, 4, paper);
    }
    plane(c, [119, -42, 149, -88, 160, -62, 173, -77, 188, -42], "#f3ca84");
    plane(c, [121, -43, 150, -65, 187, -42], "#ffebbe");
    oval(c, 168, -93, 7, 7, "#fff1b7");
    letter(c, price, 151, -28, 22, paper, 60, sans);
    c.strokeStyle = "#324e5069";
    c.lineWidth = 2.8;
    c.beginPath();
    c.arc(87, -72, 39, 0, tau);
    c.stroke();
    for (let j = 0; j < 3; j++) arc(c, -25, -104 + j * 14, 35, -74 + j * 10, 168, -60 + j * 9, "#324e505b", 2.5);
  } else {
    box(c, 111, -111, 84, 99, 3, "#81695459", 3);
  }
  return page;
}

function changes(c, w, h, de, food) {
  const vertical = w < h;
  const width = Math.min(0.82 * w, h * 1.3);
  const unit = Math.min(width * 0.058, h * 0.053);
  const a = w / 2 - width / 2;
  const y = h * (vertical ? 0.25 : 0.17);
  const space = Math.min(h * 0.158, width * 0.31);
  const rise = (first, last) => (last / first - 1) * 100;
  const data = [
    [de ? "Verbraucherpreise insgesamt" : "All consumer prices", rise(prices.at(-5), prices.at(-1)), mint, 1],
    [de ? "Standardbrief Inland" : "Domestic standard letter", rise(postage.first, postage.later), paper, 1],
    [de ? "Essen und alkoholfreie Getränke" : "Food and non-alcoholic drinks", rise(...foods), gold, food],
  ];
  letter(c, (de ? "Deutschland" : "Germany") + "   ·   2021 – 2025", w / 2, y - 1.14 * unit, unit * 1.07, paper, width);
  const start = y + 0.6 * space;
  for (const [i, [name, value, ink, factor]] of data.entries()) {
    if (!factor) continue;
    const at = start + i * space;
    const total = width * 0.701;
    c.save();
    c.globalAlpha *= Math.min(1, factor * 1.5);
    letter(c, name, a, at, unit * 0.84, ink, width, sans, "left");
    line(c, [a, at + unit, a + total, at + unit], "#0c1d2459", unit * 0.42);
    const end = a + total * value * factor / 35;
    line(c, [a, at + unit, end, at + unit], ink, unit * 0.42);
    if (i === 2) spark(c, end, at + unit, unit * 0.31, paper);
    // Round half up at the displayed precision. 95/80 = 1.1875.
    const n = (Math.round(value * 10) / 10).toFixed(1);
    letter(c, "+" + (de ? n.replace(".", ",") : n) + " %", a + width, at + unit * 0.97, unit, ink, width * 0.245, "Fraunces", "right");
    c.restore();
  }
  letter(c, "Destatis   ·   Deutsche Post", w / 2, start + space * 2.91, unit * 0.58, "#d4e4de", width, sans);
}

export function mail(film, words) {
  const state = { open: 0, amount: 0, stamps: 0, change: 0, left: 0, graph: 0, food: 0 };
  const sheets = new Map();
  const original = letters(postage.first);
  const now = letters(postage.later);
  const shot = print(film, "letters", ({ c, w, h, t, cache }) => {
    const de = words.language === "de";
    const { open, amount, stamps, change, left, graph, food } = state;
    const side = w / h >= 1.24;
    const middle = h * (side ? 0.45 : 0.42);
    const cols = side ? 5 : 4;
    const rows = Math.ceil(original / cols);
    const width = Math.min(side ? w * 0.61 : w * 0.88, h * (side ? 1 : 0.53) * cols / rows);
    const gap = width / cols;
    const center = w / 2 - (side ? width * 0.212 : 0);
    const info = side ? w / 2 + width * 0.533 : w / 2;
    const header = side ? middle - width * 0.185 : middle - gap * (rows * 0.32 + 0.93);
    const size = Math.min(gap * 0.287, h * 0.064);
    const count = change > 0.42 ? now : original;
    const price = change > 0.42 ? postage.later : postage.first;
    const currency = (cents) => (de ? (cents / 100).toFixed(2).replace(".", ",") + " €" : "€" + (cents / 100).toFixed(2));
    cache("desk", (g) => desk(g, w, h));
    if (graph < 1) {
      c.save();
      c.globalAlpha = 1 - graph;
      if (open === 1) c.imageSmoothingQuality = "high";
      const number = de ? "Briefe" : "letters";
      if (amount > 0) {
        c.save();
        c.globalAlpha *= amount;
        letter(c, currency(postage.cents), info, header, size * 1.36, paper);
        c.restore();
      }
      if (stamps > 0) {
        c.save();
        c.globalAlpha *= smooth(stamps * 3);
        if (side) {
          letter(c, price === 80 ? "2021" : "2025", info, middle - size * 0.6, size, mint);
          letter(c, count + " × " + currency(price), info, middle + size * 0.7, size, paper);
          letter(c, count + " " + number, info, middle + size * 2.56, size * 0.82, mint, width * 0.4, sans);
        } else {
          letter(c, (price === 80 ? "2021" : "2025") + "    ·    " + count + " × " + currency(price), info, header + size * 1.43, size * 0.91, mint);
        }
        c.restore();
      }
      if (left > 0) {
        const y = side ? middle + size * 4.12 : middle + gap * (rows * 0.32 + 0.46);
        c.save();
        c.globalAlpha *= left;
        letter(c, de ? "3 ohne Marke" : "3 unstamped", info, y, size * 0.86, gold, side ? width * 0.4 : width, sans);
        c.restore();
      }
      for (let i = 0; i < original; i++) {
        const row = Math.floor(i / cols), col = i % cols;
        const rank = original - i - 1;
        const rest = i >= now;
        const end = rest ? left : 0;
        const colOffset = row === rows - 1 ? (cols - original % cols) * 0.5 : 0;
        const x = center + (col + colOffset - (cols - 1) / 2) * gap;
        const y = middle + (row - (rows - 1) / 2) * gap * 0.66;
        const spread = isCalm ? 1 : smooth(open * 1.19 - i * 0.01);
        const focus = 1 - spread;
        const tx = mix(x, w * 0.5 + Math.sin(i * 5) * 11, focus);
        const ty = mix(y, h * 0.438 + rank * 2.61, focus) + end * gap * 0.07;
        const s = gap / 490 * (1 + focus * 1.68 + end * 0.051);
        const paid = stamps * 1.19 - i * 0.01 > 0.17;
        const cost = !paid || i >= count ? 0 : price;
        const key = i + "/" + cost;
        if (!sheets.has(key)) sheets.set(key, stationery(addresses[i], cost));
        c.save();
        c.translate(tx, ty);
        c.scale(s, s);
        c.rotate(Math.sin(i * 13.4) * (0.02 + focus * 0.047));
        c.globalAlpha *= 1 - (rest ? 0 : left * 0.73);
        if (end) glow(c, 0, 0, 420, "#ffb95fd3", "transparent", 314);
        box(c, -221, -124, 458, 278, 14, "#10182055");
        c.drawImage(sheets.get(key), -264, -164);
        if (end) box(c, -232, -139, 464, 278, 6, "#ffae63", 7);
        c.restore();
      }
      c.restore();
    }
    if (graph) {
      c.save();
      c.globalAlpha = graph;
      c.fillStyle = "#1025339a";
      c.fillRect(0, 0, w, h);
      changes(c, w, h, de, food);
      c.restore();
    }
    if (!isCalm) {
      for (let i = 0; i < 33; i++) {
        const a = i * 142.5 + t * 0.1;
        oval(c, (w * i * 0.4118) % w + Math.sin(a) * 25, (h * i * 0.835 + t * 6) % h, 0.6 + i % 3, 1, "#fff5d950", a % tau);
      }
    }
  });
  return { ...shot, state };
}
