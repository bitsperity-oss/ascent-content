// A brass escapement, two pressings of a leaf and two things worth
// protecting. The leaf in amber follows the payment for the car.
import { colors, glow, isCalm, line, mix, oval, plane, print, random, smooth, spark, tau, tooth } from "../../shared/together/print.js";
import { letter, arc, box, sans } from "../../shared/together/typeset.js";
import { loaf, steam } from "../../shared/together/bread.js";

const { sin, cos, min, floor, PI } = Math;
const brass = "#ffd582", pearl = "#fbecd1", mint = "#8ae1ca", ink = "#322423";

function bough(c, w, h) {
  const d = random(2550);
  c.fillStyle = colors(c.createLinearGradient(w, 0, 0, h), [[0, "#1c3440"], [0.42, "#1f2c37"], [0.95, "#302324"]]);
  c.fillRect(0, 0, w, h);
  glow(c, w * 0.05, h * 0.95, w * 0.72, "#ec783a57");
  glow(c, w * 0.94, 0, w * 0.59, "#a9e3cb48");
  // Distant pools of autumn light.
  for (let i = 0; i < 288; i++) {
    const x = w * d(), y = h * d();
    const r = 2 + d() ** 3 * 38;
    if (Math.abs(x / w - 0.5) <= 0.34 || d() < 0.42) continue;
    oval(c, x, y, r, r, d() < 0.6 ? "#ffb14f0d" : "#b8efd80d");
  }
  for (const [x, y, side] of [[-60, h * 0.91, 1], [w + 60, h * 0.02, -1]]) {
    c.save();
    c.translate(x, y);
    c.scale(side, side);
    function branch(px, py, a, r, n) {
      const ex = px + sin(a) * r, ey = py - cos(a) * r;
      const leaf = ["#bb82587a", "#d18c4f66", "#b792644f", "#67775e80"][floor(d() * 4)];
      arc(c, px, py, px + sin(a + 0.16) * r * 0.57, py - cos(a) * r * 0.42, ex, ey, n > 2 ? "#201a1cd9" : "#a572456d", 0.9 + n * n * 0.43);
      if (n <= 1) {
        const lx = ex + sin(a) * 12, ly = ey - cos(a) * 12;
        oval(c, lx, ly, 7 + 4 * d(), 16 + 7 * d(), leaf, a);
        line(c, [ex, ey, lx * 1.48 - ex * 0.48, ly * 1.48 - ey * 0.48], "#f2cd866a", 1.1);
        return;
      }
      for (let i = 0; i < (n === 2 ? 4 : 2); i++) branch(ex, ey, a * 0.84 + (i % 2 ? 1 : -1) * (d() * 0.86 + 0.33), r * (0.53 + 0.35 * d()), n - 1);
    }
    branch(0, 0, 0.47, min(w * 0.13, h * 0.175), 7);
    c.restore();
  }
  tooth(c, w, h, 0.066);
}

function motes(c, w, h, t) {
  const seconds = isCalm ? 0.3 : t;
  for (let n = 0; n < 85; n++) {
    const x = (n * 0.768 * w + 9 * seconds) % w;
    const y = (n * 0.6187 * h + 18 * sin(n * 53.1 + seconds * 0.26)) % h;
    if (x > 0.14 * w && x < 0.86 * w && y > 0.12 * h && y < 0.77 * h) continue;
    const f = cos(n + seconds * 0.9) * 0.5 + 0.5;
    glow(c, x, y, 17, "#ffcb7136");
    oval(c, x, y, f * 3, 1.4, "#ffe9a4c4", n);
  }
}

function leaf(c, x, y, r, tint = brass) {
  c.save();
  c.translate(x, y);
  c.scale(r / 50, r / 50);
  c.rotate(0.43);
  c.fillStyle = tint;
  c.fill(new Path2D("M0 50Q-7 12 -52 -10Q-42 -46 -4 -52L0 -37L7 -52Q39 -50 52 -15Q11 12 0 50"));
  for (let i = -4; i <= 4; i++) {
    const k = i / 4;
    arc(c, 0, 43, k * 9, 3, k * 48, k === 0 ? -31 : -47 + k * k * 23, "#82532f9c", 1.08);
  }
  arc(c, 0, 38, 0, 50, 2, 60, tint, 3);
  c.restore();
}

function clock(c, x, y, r) {
  c.save();
  c.translate(x, y);
  c.scale(r / 166, r / 166);
  const gold = colors(c.createLinearGradient(-121, -146, 133, 129), [[0, "#8d4521"], [0.12, "#ffd586"], [0.24, "#a87435"], [0.56, "#df9a43"], [0.75, "#ffecab"], [1, "#874429"]]);
  glow(c, 3, 16, 258, "#160611cd");
  oval(c, 0, 8, 166, 166, "#834522");
  oval(c, 0, 0, 166, 166, gold);
  oval(c, 0, 0, 155, 155, ink);
  oval(c, 0, 0, 147, 147, gold);
  oval(c, 0, 0, 144, 144, "#203636");
  oval(c, 0, 0, 101, 101, "#956234");
  oval(c, 0, 0, 97, 97, "#172929");
  glow(c, -39, -82, 171, "#b8dbce3a");
  for (let i = 0; i < 60; i++) {
    c.rotate(tau / 60);
    line(c, [0, -138, 0, i % 5 === 0 ? -116 : -129], i % 5 === 0 ? "#ffe8a6" : "#ac9064", i % 5 === 0 ? 3.2 : 1.3);
  }
  for (let i = 0; i < 5; i++) {
    const a = i * tau / 5;
    oval(c, cos(a) * 83, sin(a) * 83, 4, 4, gold);
  }
  c.restore();
}

export function intervals(film, words) {
  const state = { blocks: 0, mean: 0 };
  const minutes = [2, 17, 6, 13, 12];
  const average = minutes.reduce((a, b) => a + b) / minutes.length;
  const shot = print(film, "intervals", ({ c, w, h, cache, t }) => {
    const { blocks, mean } = state;
    const vertical = w < h * 1.2;
    const width = min(w * 0.85, h * 1.55);
    const font = min(width * (vertical ? 0.069 : 0.043), h * 0.053);
    const x = w / 2 - (vertical ? 0 : width * 0.265);
    const y = h * (vertical ? 0.317 : 0.442);
    const r = min(width * (vertical ? 0.31 : 0.2), h * (vertical ? 0.154 : 0.265));
    const dx = w / 2 + (vertical ? 0 : width * 0.21);
    const dy = h * (vertical ? 0.609 : 0.442);
    const de = words.language === "de";
    cache("gears", (g) => {
      bough(g, w, h);
      clock(g, x, y, r);
    });
    motes(c, w, h, t);
    const elapsed = minutes.reduce((sum, n, k) => sum + n * smooth(blocks - k), 0);
    const angle = tau * (isCalm ? minutes.slice(0, floor(blocks)).reduce((a, b) => a + b, 0) : elapsed) / 60 - PI / 2;
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    const wide = r * 0.042;
    plane(c, [-0.25 * r, 0, 0, -wide, 0.85 * r, 0, 0, wide], brass);
    oval(c, 0, 0, r * 0.076, r * 0.076, "#b67434");
    oval(c, 0, 0, r * 0.046, r * 0.046, "#ffde8e");
    if (blocks > 0) spark(c, r * 0.85, 0, r * 0.062, pearl);
    c.restore();
    const space = font * (vertical ? 1.58 : 2.45);
    letter(c, de ? "Fünf Wartezeiten" : "Five waiting times", dx, dy - space, font * 1.1, pearl);
    letter(c, de ? "Beispiel in Minuten" : "Example in minutes", dx, dy - space + font * 0.93, font * 0.56, mint, width, sans);
    const gap = min(width * (vertical ? 0.177 : 0.102), font * 2.85);
    for (const [i, n] of minutes.entries()) {
      const px = dx + (i - 2) * gap;
      const s = smooth(blocks - i);
      const py = dy + (vertical ? 0.47 : 0) * font;
      if (s > 0) {
        c.save();
        c.globalAlpha = s;
        letter(c, n, px, py, font * 1.24, brass);
        c.restore();
      }
      line(c, [px - gap * 0.34, py + font * 0.83, px + gap * 0.34, py + font * 0.83], "#d3b86e75", 1.5);
    }
    if (mean) {
      c.save();
      c.globalAlpha = mean;
      letter(c, (de ? "Mittelwert" : "Mean") + "   " + average + " min", dx, dy + font * 2.55, font * 0.91, mint, width, sans);
      c.restore();
    }
  });
  return { ...shot, state, minutes };
}

function car(c, x, y, width, shade) {
  c.save();
  c.translate(x, y);
  c.scale(width / 286, width / 286);
  oval(c, 0, 63, 135, 9, "#120f1880");
  c.fillStyle = shade;
  c.fill(new Path2D("M-126 43 Q-136 43 -141 29L-137 5 Q-132 -4 -103 -7 L-71 -55 Q-65 -65 -21 -65 L31 -65 Q48 -65 56 -55L90 -11L126 -4Q142 0 142 22Q146 42 129 42Z"));
  plane(c, [-99, -10, -70, -53, -15, -54, -15, -11], "#203536");
  plane(c, [-6, -55, 42, -55, 78, -10, -6, -10], "#203536");
  plane(c, [7, -53, 26, -53, 58, -13, 40, -13], "#8cd7ba65");
  line(c, [-131, 7, 106, 7, 135, 10], "#ecc673", 3);
  box(c, 7, -3, 17, 4, 2, "#5d4137");
  for (const i of [-89, 92]) {
    oval(c, i, 38, 32, 32, "#152225");
    oval(c, i, 38, 22, 22, "#956b48");
    oval(c, i, 38, 17, 17, "#ffe8b4");
    oval(c, i, 38, 9.5, 9.5, "#4c4542");
  }
  oval(c, 132, 13, 8, 12, "#fffad1");
  glow(c, 142, 11, 42, "#ffe8ab94");
  c.restore();
}

export function stakes(film, words) {
  const state = { car: 0 };
  const shot = print(film, "stakes", ({ c, w, h, t, cache }) => {
    const frontal = w > h * 0.92;
    const size = min(w * (frontal ? 0.315 : 0.48), h * 0.54);
    const x = w / 2, y = h * 0.442;
    const dx = frontal ? size * 0.69 : 0;
    const dy = frontal ? 0 : min(size * 0.515, h * 0.165);
    cache("bough", (g) => bough(g, w, h));
    motes(c, w, h, t);
    glow(c, x - dx, y - dy, size * 0.73, "#ffa44739");
    loaf(c, x - dx, y - dy, size * 0.94, -0.07);
    steam(c, x - dx, y - dy - size * 0.21, size, isCalm ? 0.6 : t);
    if (state.car) {
      c.save();
      c.globalAlpha = state.car;
      const px = x + dx + (isCalm ? 0 : 83 * (1 - state.car));
      glow(c, px, y + dy, size * 0.7, "#7be0bc3f");
      car(c, px, y + dy, size, "#67bea2");
      c.restore();
    }
  });
  return { ...shot, state };
}

// An illustrative fork with constant difficulty. Each new block adds one
// equal unit of work. Ties leave each observer on its current tip.
export function paths(state) {
  function count(first) {
    const a = [{ valid: true, work: 1, payment: true }];
    const b = [{ valid: true, work: 1, payment: false }];
    if (state.select >= 0.6) b.push({ valid: true, work: 1, payment: false });
    if (state.again >= 0.66) b.push({ valid: true, work: 1, payment: true });
    const sum = (path) => path.every((block) => block.valid) ? path.reduce((s, block) => s + block.work, 0) : -1;
    const winner = sum(a) === sum(b) ? first ? a : b : sum(a) > sum(b) ? a : b;
    const n = winner.findIndex((block) => block.payment);
    return n === -1 ? 0 : winner.length - n;
  }
  return { get left() { return count(true); }, get right() { return count(false); } };
}

function sheet(c, x, y, size, angle, paid, shade) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  const w = size * 1.49, h = size * 0.79;
  c.scale(w / 210, h / 120);
  box(c, -106, -43, 214, 118, 11, "#130e18b3");
  for (let n = 3; n >= 1; n--) box(c, -104, -61 + 5 * n, 208, 122, 7, n % 2 ? "#946240" : "#dfb47d");
  box(c, -106, -61, 212, 122, 7, colors(c.createLinearGradient(-110, -60, 110, 75), [[0, "#fff3cc"], [1, shade]]));
  box(c, -99, -55, 198, 108, 4, "#9663396b", 1.7);
  for (let i = 0; i < 6; i++) line(c, [-82, -34 + i * 13, 61 + cos(i * 19) * 21, -34 + i * 13], "#713d2e67", 2);
  if (paid > 0) {
    c.globalAlpha *= paid;
    box(c, -87, -39, 172, 81, 5, "#303132");
    car(c, 0, -1, 142, "#75cfad");
  } else {
    leaf(c, 0, 3, 35, "#96633691");
  }
  c.restore();
}

export function branches(film, words) {
  const state = { fork: 0, seal: 0, a: 0, b: 0, more: 0, valid: 0, select: 0, again: 0 };
  const branch = paths(state);
  const shot = print(film, "branches", ({ c, w, h, cache, t }) => {
    const { fork, seal, a, b, more, valid, select, again } = state;
    const de = words.language === "de";
    const text = (german, english) => de ? german : english;
    const width = min(w * 0.92, h * 1.55);
    const font = min(0.055 * width, h * 0.047);
    const split = width * 0.26;
    const x = w / 2;
    const y = h * (0.716 - (isCalm ? 0 : (1 - more) * (h > w ? 0.126 : 0.073)));
    const gap = h * 0.151;
    const size = min(width * 0.218, gap * 1.005);
    const shade = "#d1b480";
    const time = isCalm ? 0 : t;
    cache("branches", (g) => bough(g, w, h));
    motes(c, w, h, t);
    const upper = h * 0.11;
    const explain = again > 0.55 ? text("Später wieder dabei", "Included later")
      : select > 0.6 ? text("Beide folgen Zweig B", "Both follow branch B")
      : valid > 0 ? text("Mehr Arbeit in B", "More work in B")
      : a > 0.25 ? text("Bestätigungen", "Confirmations")
      : text("Zwei gültige Blöcke", "Two valid blocks");
    letter(c, explain, x, upper, font * 1.17, pearl, width);
    if (seal && !a) {
      c.save();
      c.globalAlpha = seal;
      letter(c, text("Das Auto markiert die Zahlung", "The car marks the payment"), x, upper + font * 1.21, font * 0.7, brass, width, sans);
      c.restore();
    }
    function fade(opacity, draw) {
      if (opacity <= 0.001) return;
      c.save();
      c.globalAlpha *= opacity;
      draw();
      c.restore();
    }
    function segment(x0, y0, x1, y1, value, tint, offset) {
      const px = mix(x0, x1, value), py = mix(y0, y1, value);
      const bend = 0.38 * (py - y0);
      arc(c, x0, y0, x0 + (px - x0) * 0.19, y0 + bend, px, py, "#925337", 7);
      arc(c, x0, y0, x0 + (px - x0) * 0.19, y0 + bend, px, py, tint, 3);
      if (value < 1) spark(c, px, py, font * 0.32, pearl);
      for (let j = 0; j < 3; j++) {
        const k = 0.25 + 0.17 * j;
        const u = mix(x0, px, k * k + 0.38 * k * (1 - k));
        const v = mix(y0, py, k * k + 0.76 * k * (1 - k));
        c.save();
        c.translate(u, v);
        c.rotate((j % 2 ? -1 : 1) * (1.07 + 0.06 * cos(time + offset + j)) + offset);
        leaf(c, 0, -size * 0.094, size * 0.094, tint);
        c.restore();
      }
    }
    const root = y;
    const px = x + split;
    const qx = x - split;
    const level = root - gap;
    const next = root - 2 * gap;
    const last = root - 3 * gap;
    const fading = 1 - 0.72 * select;
    fade(fork, () => {
      fade(fading, () => segment(x, root, qx, level, fork, brass, -0.5));
      segment(x, root, px, level, fork, mint, 0.42);
    });
    fade(more, () => segment(px, level, px, next, more, mint, 0.13));
    fade(again, () => segment(px, next, px, last, again, mint, 0.27));
    sheet(c, x, root, size * 0.85, 0.014, 0, shade);
    const drift = isCalm ? 0 : (1 - fork) * 0.16;
    fade(fork, () => {
      fade(fading, () => {
        glow(c, qx, level, size * 1.11, "#fcab422d");
        sheet(c, qx, level, size, -0.048 - drift, seal, "#e5aa5d");
      });
      sheet(c, px, level, size, 0.038 + drift, 0, "#8ccdaa");
      for (const [x, mark, left] of [[qx, "A", true], [px, "B", false]]) {
        const a = x + (left ? -1 : 1) * size * 0.704;
        oval(c, a, level - size * 0.35, font * 0.506, font * 0.506, left ? brass : mint);
        letter(c, mark, a, level - size * 0.35, font * 0.62, ink, 180, sans, "center", 630);
      }
    });
    if (more) {
      const raised = isCalm ? next : mix(level, next, more);
      fade(more, () => sheet(c, px, raised, size, -0.049, 0, "#8ccdaa"));
    }
    fade(again, () => {
      const where = isCalm ? last : mix(next, last, again);
      glow(c, px, where, size * 1.54, "#ffb05255");
      sheet(c, px, where, size, 0.031, smooth(again * 1.77 - 0.62), "#89debe");
    });
    if (valid) {
      fade(valid, () => {
        const y = next;
        letter(c, text("Zweig A endet hier", "Branch A ends here"), qx, y - 0.62 * font, font * 0.85, brass, width * 0.432);
        letter(c, text("Gleiche Schwierigkeit", "Equal difficulty"), qx, y + 0.44 * font, font * 0.67, pearl, width * 0.43, sans);
      });
    }
    for (const [view, name, center, n, tint] of [[a, "A", qx, branch.left, brass], [b, "B", px, branch.right, mint]]) {
      const y = root + gap * 0.09;
      fade(fork, () => {
        const label = text("Rechner ", "Node ") + (name === "A" ? "1" : "2");
        letter(c, label, center, y - font * 0.82, font * 0.71, pearl, width * 0.29, sans);
      });
      fade(view, () => {
        const loss = name === "A" && select >= 0.6 && !again;
        const label = loss ? "1 → 0" : String(n);
        letter(c, label, center, y + font * 0.39, font * 1.31, loss ? "#ffaf8a" : tint, width * 0.28);
      });
    }
  });
  return { ...shot, state, branch };
}
