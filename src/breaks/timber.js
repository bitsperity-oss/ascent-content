// The same two workshops in both runs. The only parameter changed
// for the second performance is the order in which the invoices are paid.
import { colors, glow, isCalm, line, mix, oval, plane, random, smooth, spark, tau, tooth } from "../../shared/together/print.js";
import { arc, box, letter, sans, serif } from "../../shared/together/typeset.js";
import { fir, skyline } from "../../shared/together/reach.js";
import { workshops } from "./figures.js";

const { sin, cos, min, max, PI } = Math;
const sun = "#ffda8b", cream = "#fff2cc", moss = "#93eccf", coral = "#ffbb93";

function valley(c, w, h) {
  skyline(c, w, h, h * 0.429, true);
  const d = random(152);
  const base = h * 0.65;
  const front = [0, h, 0, base];
  for (let x = 0; x < w + 27; x += 16) {
    const y = base + 14 * sin(x * 0.014 + 0.3);
    const height = 47 + h * d() ** 2 * 0.12 + h * 0.14 * max(0, Math.abs(x / w - 0.5) - 0.16);
    fir(c, x, y, height, "#15353f", "#58948b71", d);
    front.push(x, y - 14);
  }
  plane(c, [...front, w, h], "#172f3a");
  for (let i = 0; i < 215; i++) {
    const x = w * d();
    const y = base - 52 + d() * (h - base + 54);
    const height = d() ** 2 * 86;
    line(c, [x, y, x + d() * 5, y - height], "#5c8c764e", 1.4);
    if (i % 5 === 0) oval(c, x + 3, y - height, 1.2 + d(), 3.8, "#ffcd857e", 0.4);
  }
  c.fillStyle = colors(c.createLinearGradient(0, 0, 0, h), [
    [0, "#041827f5"], [0.19, "#091929be"], [0.43, "#39404917"], [0.62, "#32262b04"], [0.76, "#0b1c2cf9"], [1, "#07182b"],
  ]);
  c.fillRect(0, 0, w, h);
  tooth(c, w, h, 0.052);
}

function gable(c, x, y, scale, i) {
  const d = random(1709 + i * 271);
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  const pitch = [-205, -189, -14, -298, 187, -188, 185, 7, -205, 7];
  glow(c, 0, 6, 285, "#170e1ff0", "transparent", 39);
  // Exposed beams, high slate roof. Both shops have identical floor areas.
  plane(c, [97, -238, 97, -313, 137, -313, 137, -220], "#293440");
  box(c, 91, -317, 51, 10, 1, "#14202a");
  plane(c, pitch, "#704433");
  c.save();
  c.beginPath();
  c.moveTo(-205, -189);
  c.lineTo(-14, -298);
  c.lineTo(187, -188);
  c.lineTo(185, 7);
  c.lineTo(-205, 7);
  c.clip();
  for (let j = 0; j < 20; j++) {
    const y = -300 + j * 15.9;
    line(c, [-212, y, 215, y], "#432c2e", 2);
    line(c, [-212, y + 3, 215, y + 3], "#d995553e", 1.9);
    for (let k = 0; k < 18; k++) {
      const px = -207 + 418 * d(), py = y + d() * 12;
      arc(c, px, py, px + 9, py + d() * 4, px + 9 + d() * 59, py, "#e29c6326", d() + 0.48);
    }
  }
  c.restore();
  plane(c, [-238, -169, -19, -317, 200, -188, 229, -177, 229, -163, 194, -146, -11, -264, -231, -148], "#18252c");
  line(c, [-237, -179, -15, -310, 226, -177], i ? "#454552" : "#274854", 19);
  line(c, [-242, -188, -15, -321, 228, -186], "#dbbb91", 5);
  line(c, [-230, -161, -10, -287, 209, -160], "#965d42", 6);
  for (let side of [-1, 1]) {
    const tx = side < 0 ? -176 : 134;
    box(c, tx, -158, 17, 151, 2, "#45282a");
    line(c, [tx + 14, -153, tx + 14, -6], "#a96f4d", 3);
    for (let j = 0; j < 3; j++) {
      const bx = tx + 10, by = -116 + j * 48;
      oval(c, bx, by, 4.2, 4, "#251d22");
      oval(c, bx - 0.8, by - 1.4, 2.5, 1.2, "#deb573");
    }
  }
  box(c, -152, -168, 283, 158, 4, "#29303a");
  box(c, -147, -159, 273, 145, 2, "#251f27");
  glow(c, -12, -95, 160, "#e3803e90", "#8b592b00", 115);
  for (let j = 0; j < 10; j++) {
    const shade = i === 0 ? "#925936" : "#69544b";
    line(c, [-148 + j * 30, -144, -148 + j * 30, -21], shade + "66", 2);
  }
  box(c, -184, -171, 349, 17, 4, "#59372b");
  box(c, -185, -166, 353, 4, 1, "#ecac6594");
  box(c, -219, -14, 414, 24, 3, "#454649");
  box(c, -219, -15, 414, 5, 1, "#c8a373");
  // Glazed roundel and hand-painted identification on the gable.
  const hue = i ? "#80d9c2" : sun;
  glow(c, -9, -217, 75, hue + "83");
  oval(c, -9, -219, 39, 39, "#241e24");
  oval(c, -9, -219, 34, 34, hue);
  letter(c, i ? "B" : "A", -9, -218, 48, "#283441");
  c.restore();
}

function lathe(c, x, y, scale, t, alpha, bare = false) {
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  c.globalAlpha *= alpha;
  const edge = "#101d25", iron = "#1f6870";
  const metal = colors(c.createLinearGradient(0, -58, 0, 3), [[0, "#a2ead1"], [0.4, "#4c8f89"], [1, "#244e57"]]);
  if (!bare) glow(c, -1, -48, 172, "#ffc66caf", "transparent", 123);
  for (const i of [-93, 70]) {
    box(c, i - 11, -33, 37, 39, 2, iron);
    box(c, i - 7, -33, 13, 37, 2, "#538c86");
    box(c, i - 20, 2, 54, 7, 3, edge);
  }
  box(c, -124, -38, 246, 17, 4, metal);
  box(c, -122, -39, 243, 4, 1, "#d0eac9");
  box(c, -117, -105, 55, 66, 6, iron);
  box(c, -113, -102, 52, 43, 6, metal);
  box(c, -72, -91, 24, 22, 2, "#c7b1a3");
  box(c, -50, -99, 12, 38, 3, "#52424a");
  box(c, -39, -91, 95, 22, 3, "#eab676");
  for (let j = 0; j < 6; j++) {
    const y = -80 + 10 * sin(j * 1.15 + t * 7);
    line(c, [-33, y, 49, y], "#a3622cab", 2.5);
  }
  box(c, 50, -87, 30, 14, 2, "#bcc9bd");
  box(c, 71, -91, 28, 51, 5, metal);
  for (const [px, py, r] of [[-90, -80, 19], [108, -84, 15], [2, -48, 18]]) {
    c.save();
    c.translate(px, py);
    c.rotate(t * 3);
    oval(c, 0, 0, r, r, edge);
    oval(c, 0, 0, r - 4, r - 4, "#628688");
    for (let j = 0; j < 3; j++) {
      c.rotate(tau / 3);
      line(c, [0, -r + 3, 0, 0], "#dac18c", 2.9);
    }
    oval(c, 0, 0, 5, 5, "#4e433d");
    c.restore();
  }
  if (!bare) {
    for (let j = 0; j < 12; j++) {
      const f = (j / 12 + t * 0.83) % 1;
      const x = 13 - cos(j * 7.3) * f * 47 + sin(9 * f) * 4;
      const y = -88 - 41 * sin(PI * f) + 32 * f;
      arc(c, x, y, x + 7, y + 2, x + 3, y + 5, "#f7e1a340", 2);
    }
  }
  c.restore();
}

// A forged warded key, reused below the counter when the question
// changes from ownership to the ability to refuse access.
export function key(c, x, y, scale, a, shade = sun) {
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  c.rotate(a);
  glow(c, 0, 0, 107, shade + "67", "transparent", 47);
  for (let p = 1; p >= 0; p--) {
    const ink = p ? "#66432c" : shade;
    c.translate(0, p ? 4 : -4);
    c.lineWidth = 9;
    c.strokeStyle = ink;
    c.beginPath();
    c.ellipse(-46, 0, 27, 24, 0, 0, tau);
    c.stroke();
    line(c, [-17, 0, 69, 0], ink, 11);
    for (const i of [-19, -11, 34, 61]) line(c, [i, i < 0 ? -8.5 : 2, i, i < 0 ? 8.5 : i === 61 ? 22 : 14], ink, 8);
  }
  line(c, [2, -2, 68, -2], cream, 1.8);
  c.restore();
}

function payment(c, x, y, scale, item, state, show, de) {
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  c.globalAlpha *= show;
  c.rotate(item.early ? -0.035 : 0.03);
  const bought = item.early ? state.sold > 0.9 : state.available > 0.88;
  const label = item.early ? de ? "Montag" : "Monday" : de ? "Freitag" : "Friday";
  const body = item.early ? "#ffe5af" : "#cce9d7";
  c.shadowBlur = 12;
  c.shadowColor = "#1a1b28ae";
  box(c, -127, -72, 254, 145, 4, body);
  c.shadowColor = "transparent";
  const color = "#342c28";
  line(c, [-108, -7, 108, -7], "#612c1e70", 1.5);
  letter(c, label, 0, -36, 34, color, 222, sans);
  letter(c, bought ? de ? "gekauft" : "bought" : de ? "+100 €" : "+€100", 0, 35, bought ? 37 : 48, color, 224);
  c.restore();
}

function smoke(c, x, y, scale, t, visible) {
  if (visible <= 0) return;
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  for (let j = 0; j < 11; j++) {
    const f = (0.25 * t + j / 11) % 1;
    const wind = sin(t * 0.53 + 6 * f);
    c.globalAlpha = visible * 0.26 * (1 - f) ** 2;
    oval(c, f * (43 + 22 * wind), -119 * f, 8 + f * 47, 21 + f * 11, "#ffefd2", wind);
  }
  c.restore();
}

export function workshop({ c, w, h, tall, t, cache }, state, de) {
  const { jobs, monday, friday, sold, rise, flip, cantillon, credit, keys, available } = state;
  const mid = w / 2, dx = min(w * 0.247, 344), floorY = h * (tall ? 0.618 : 0.638);
  const unit = min(w / 1050, h / 900);
  const scale = min(w / 830, h / 785);
  const sx = (u) => mid + (2 * u - 1) * dx + 9 * unit;
  const still = isCalm ? 4 : t;
  const abundant = available > 0.88;
  const items = workshops(flip >= 0.5 ? 1 : 0, abundant);
  cache("town", (g) => {
    valley(g, w, h);
    for (let i = 0; i < 2; i++) gable(g, sx(i), floorY, unit, i);
  });
  const title = abundant ? de ? "Nachschub" : "In stock"
    : credit > 0.6 && keys < 0.5 ? de ? "Kreditsicherheit" : "Collateral"
    : keys >= 0.5 ? de ? "Eine mögliche Übernahme" : "A possible takeover"
    : cantillon > 0.6 ? de ? "Der Cantillon-Effekt" : "The Cantillon effect"
    : flip > 0.5 ? de ? "B zuerst" : "B goes first"
    : de ? "Zwei Werkstätten" : "Two workshops";
  const label = de ? "GEDANKENEXPERIMENT" : "THOUGHT EXPERIMENT";
  letter(c, label, mid, h * 0.086, tall ? 28 : 21, sun, w * 0.83, sans);
  letter(c, title, mid, h * 0.157, tall ? 60 : 48, cream, w * 0.87);
  for (const { id, early, price, short } of items) {
    const x = sx(id) - 10 * unit;
    const y = floorY - 23 * unit;
    const open = early ? sold : available;
    smoke(c, x + 126 * unit, floorY - 315 * unit, unit, still + id * 1.4, open);
    // Warm shavings fly only when a machine has actually arrived.
    if (open > 0.84) {
      const beam = (open - 0.84) / 0.16;
      glow(c, x, y - 50 * unit, unit * 181, "#fca84e57", "transparent", unit * 134);
      if (beam > 0.92) spark(c, x - 91 * unit, y - 104 * unit, unit * (9 + sin(still * 4) * 2));
    }
    const start = isCalm ? x : mid;
    const lift = isCalm ? 0 : sin(open * PI) * min(128 * scale, h * 0.18);
    const left = mid;
    const show = early ? state.machine : open;
    if (show > 0) lathe(c, mix(early ? left : start, x, open), mix(y - 13 * unit, y, open) - lift,
      unit * (1 + (isCalm ? 0 : 0.19 * (1 - open))), open >= 0.94 ? still : 0, show, open < 0.84);
    if (jobs > 0 && credit < 1) {
      const change = early ? 0 : rise * (1 - available);
      const cost = Math.round(mix(100, price, change));
      const text = de ? cost + " €" : "€" + cost;
      const posted = early ? sold : rise;
      if (posted > 0 || state.machine > 0) {
        c.save();
        c.globalAlpha *= (1 - credit) * state.machine;
        // The slip over the roof is an incoming payment. The figures
        // below are the lathe prices at the two moments of purchase.
        letter(c, de ? "Preis der Drehbank" : "Lathe price", x, floorY + (tall ? 41 : 26) * scale,
          (tall ? 31 : 24) * scale, "#c8ddda", dx * 1.77, sans);
        letter(c, text, x, floorY + (tall ? 96 : 72) * scale, 53 * scale,
          change > 0.83 ? coral : cream, dx * 1.5);
        if (!early && change > 0.75 && short > 0) {
          c.globalAlpha *= (change - 0.75) * 4;
          const missing = (de ? short + " € fehlen" : "€" + short + " short");
          letter(c, missing, x, floorY + (tall ? 155 : 117) * scale, (tall ? 40 : 31) * scale, coral, dx * 1.7, sans);
        }
        c.restore();
      }
    }
  }
  // The same two receipts change hands before the second delivery.
  for (const i of [1, 0]) {
    const from = items.find((item) => item.early === (i === 0));
    const a = i ? 1 - flip : flip;
    const shown = (i ? friday : monday) * (1 - credit);
    if (shown <= 0) continue;
    const mobile = tall ? min(h * 0.316, floorY - 355 * unit) : h * 0.267;
    const lift = (i ? 1 : -1) * sin(PI * flip) * min(tall ? 127 : 74, h * 0.1);
    const x = sx(a) - 10 * unit;
    const y = mobile + (isCalm ? 0 : lift + 32 * (1 - shown));
    payment(c, x, y, min(w / 765, tall ? 1.03 : 0.71), from, state, shown, de);
  }
  if (credit > 0) {
    const owner = keys * (1 - available);
    for (let i = 0; i < 2; i++) {
      const u = i === 1 ? 1 : owner;
      const x = sx(u) - 10 * unit + (i ? 1 : -1) * 55 * owner * scale;
      const y = floorY + (tall ? 121 : 91) * scale - (i ? 28 : -28) * owner * scale;
      c.save();
      c.globalAlpha = credit;
      key(c, x, y - (isCalm ? 0 : 38) * sin(PI * u), 1.12 * scale,
        -0.15 + owner * (i ? -0.08 : 0.05), i ? moss : sun);
      c.restore();
    }
    if (credit > 0.4) {
      const note = abundant ? de ? "Zwei Maschinen · je 100 €" : "Two lathes · €100 each"
        : keys > 0.55 ? de ? "beide Schlüssel bei B" : "both keys with B"
        : de ? "Die Drehbank sichert den Kredit" : "The lathe secures another loan";
      c.save();
      c.globalAlpha = (credit - 0.4) / 0.6;
      const baseline = h * (tall ? 0.274 : 0.248);
      const size = (tall ? 39 : 28) * scale;
      c.font = '510 ' + size + 'px "' + sans + '", sans-serif';
      const span = min(w * 0.93, c.measureText(note).width + size * 1.55);
      box(c, mid - span / 2, baseline - size * 0.85, span, size * 1.63, size * 0.81, "#10212bd1");
      letter(c, note, mid, baseline, size, moss, span - size * 1.1, sans);
      c.restore();
    }
  }
}

// Orthographic drawings in white lead on blue paper. Each plan is complete
// except for one lintel. The same piece of wood fits either empty outline.
function elevation(c, x, y, scale, i, amount, gap, de) {
  if (!amount) return;
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  let index = 0;
  const traces = [];
  if (i) {
    // Bridge with abutments and the first and last walkable bays.
    for (let side of [-1, 1]) {
      traces.push([side * 342, -18, side * 288, -15, side * 244, 30, side * 225, 107, side * 171, 152]);
      traces.push([side * 184, 10, side * 254, 10, side * 246, 93, side * 171, 122, side * 184, 10]);
      for (let j = 0; j < 5; j++) traces.push([side * (185 - j), 25 + j * 18, side * (251 - j * 4), 25 + j * 18]);
      traces.push([side * 286, -4, side * 202, -4, side * 202, 9, side * 286, 9, side * 286, -4]);
      for (let j = 0; j < 4; j++) {
        const a = side * j * 78;
        traces.push([a, -5, a, -85, a + 8, -85, a + 8, -5]);
        traces.push([a, -7, a + (side * 78), -78]);
      }
    }
    traces.push([-322, -74, 321, -74, 321, -83, -322, -83, -322, -74]);
    for (let j = 0; j < 3; j++) traces.push([-141 + j * 37, 112 + j * 16, -24 + j * 37, 112 + j * 16, -12 + j * 37, 107 + j * 16, 86 + j * 37, 107 + j * 16]);
  } else {
    // Open-sided covered market.
    traces.push([-291, 7, 0, -180, 297, 7], [-264, 13, 0, -157, 265, 13]);
    for (let j = -5; j <= 5; j++) traces.push([j * 40, -146 + Math.abs(j) * 25, j * 40, -10]);
    for (let side of [-1, 1]) {
      traces.push([side * 195, 21, side * 195, 188, side * 173, 188, side * 173, 21]);
      traces.push([side * 232, 21, side * 232, 188, side * 206, 188, side * 206, 21]);
      traces.push([side * 171, 99, side * 94, 21], [side * 171, 112, side * 81, 21]);
      for (let j = 0; j < 3; j++) traces.push([side * (186 + j * 3), 191 + j * 9, side * (138 + j * 9), 191 + j * 9]);
    }
    traces.push([-298, 187, 300, 187], [-280, 191, 278, 191]);
    traces.push([-146, 115, 145, 115, 145, 128, -146, 128, -146, 115]);
    for (let side of [-1, 1]) traces.push([side * 120, 128, side * 120, 186, side * 112, 186, side * 112, 128]);
  }
  for (const p of traces) {
    const k = smooth(amount * (traces.length + 2) - index++ / 1.04);
    if (!k) continue;
    const steps = (p.length / 2 - 1) * k;
    const stop = Math.floor(steps);
    const path = p.slice(0, 2 * (stop + 1));
    if (path.length < p.length) for (let j = 0; j < 2; j++) {
      const n = 2 * stop + j;
      path.push(mix(p[n], p[n + 2], steps - stop));
    }
    line(c, path, i ? "#b2e4df" : "#dfecdd", index % 4 === 1 ? 3.8 : 2);
    if (k < 1) spark(c, path.at(-2), path.at(-1), 13, cream);
  }
  c.globalAlpha *= smooth(amount * 4 - 2);
  const title = i ? de ? "Steg" : "Footbridge" : de ? "Markthalle" : "Market hall";
  letter(c, title, 0, -257, 58, i ? moss : cream, 423, sans);
  line(c, [-217, -216, 217, -216], i ? moss : cream, 1.2);
  c.setLineDash([12, 9]);
  box(c, -202, -4, 404, 24, 1, sun, 3.2);
  c.setLineDash([]);
  if (gap > 0) {
    c.globalAlpha *= gap;
    box(c, -201, -2, 402, 21, 1, "#ffc3605c");
    for (const sign of [-1, 1]) {
      const a = sign * 201;
      line(c, [a, 18, a, 249], "#fcb35792", 1.3);
      line(c, [a - 11, 243, a + 11, 230], sun, 4);
    }
    line(c, [-221, 236, 221, 236], sun, 1.9);
    letter(c, "6 m", 0, 283, 56, sun, 130, serif);
  }
  c.restore();
}

function timber(c, x, y, size) {
  const d = random(413);
  c.save();
  c.translate(x, y);
  c.scale(size, size);
  c.rotate(-0.027);
  glow(c, -4, 42, 565, "#03101acc", "transparent", 69);
  const grain = colors(c.createLinearGradient(0, -38, 0, 39), [[0, "#ebb571"], [0.64, "#cc8441"], [1, "#925331"]]);
  plane(c, [-356, -21, 329, -21, 329, 32, -356, 32], grain);
  plane(c, [-356, -21, -324, -44, 361, -44, 329, -21], "#ffdf9a");
  for (let j = 0; j < 120; j++) {
    const a = -357 + d() * 600;
    const b = -19 + d() * 47;
    const end = min(a + 30 + d() ** 2 * 271, 326);
    arc(c, a, b, (a + end) / 2, b + (d() - 0.5) * 11, end, b + 3 * d(), j % 3 ? "#97402070" : "#ffe28a93", 0.9 + d());
  }
  for (const a of [-206, 176]) for (let j = 1; j < 6; j++) {
    const r = 9 * j;
    for (const side of [-1, 1]) arc(c, a - r, 2, a, 1 + side * j * 4, a + r, 3.4, "#883b227f", 1.6);
  }
  for (let j = 0; j < 37; j++) {
    const a = -324 + d() * 544;
    const y = -42 + d() * 18;
    line(c, [a, y, min(328, a + d() * 264), y + d() * 2.8], "#ba651849", 1.4);
  }
  plane(c, [329, -21, 361, -44, 361, 9, 329, 32], "#8f4521");
  c.save();
  c.transform(1, -0.72, 0, 1, 345, -7);
  for (let j = 1; j < 6; j++) {
    c.beginPath();
    c.ellipse(0, 0, 2.6 * j, 4.3 * j, 0, 0, tau);
    c.strokeStyle = "#ffb556a6";
    c.lineWidth = 1.1;
    c.stroke();
  }
  c.restore();
  line(c, [-356, -20, 329, -20, 359, -43], "#fff3c9", 2);
  c.restore();
}

export function blueprint({ c, w, h, tall, cache, t }, s, de) {
  const mid = w / 2, dx = min(w * 0.247, 443);
  const scale = min(dx / 373, h / 1200);
  cache("paper", (g) => {
    g.fillStyle = colors(g.createLinearGradient(0, 0, 0, h), [[0, "#091729"], [0.53, "#16536b"], [1, "#081327"]]);
    g.fillRect(0, 0, w, h);
    const radius = 36;
    for (let i = 0; i < 2; i++) {
      const extent = i ? h : w;
      for (let k = 0; k * radius < extent; k++) {
        const x = k * radius;
        line(g, i ? [0, x, w, x] : [x, 0, x, h], "#bfefd61c", k % 5 === 0 ? 1.7 : 0.7);
      }
    }
    const ink = "#c0fffb45";
    for (const i of [1, -1]) for (const j of [1, -1]) {
      const x = mid + i * w * 0.468, y = h / 2 + j * h * 0.454;
      line(g, [x, y + 32, x, y - 32], ink, 2);
      line(g, [x - 32, y, x + 32, y], ink, 2);
    }
    tooth(g, w, h, 0.053);
  });
  const title = de ? "Österreichische Schule" : "Austrian school";
  const subtitle = s.wood > 0.39 ? de ? "Zwei Pläne, ein Balken" : "Two plans, one beam"
    : de ? "Wofür reicht das Material?" : "Are there enough materials?";
  letter(c, title.toUpperCase(), mid, h * 0.089, tall ? 29 : 21, moss, 0.8 * w, sans);
  letter(c, subtitle, mid, h * 0.16, tall ? 59 : 45, cream, w * 0.9);
  const y = h * 0.473;
  for (let i = 0; i < 2; i++) {
    const x = mid + (i ? 1 : -1) * dx;
    elevation(c, x, y, scale, i, i ? s.right : s.left, s.gaps, de);
  }
  if (s.wood > 0) {
    c.save();
    c.globalAlpha *= s.wood;
    const base = h * (tall ? 0.706 : 0.798);
    const Y = base + (1 - s.wood) * (isCalm ? 0 : 79);
    const scale = min(w / 972, h / 861);
    if (s.trace > 0) for (let i of [-1, 1]) {
      const bx = mid + i * dx;
      const draw = s.trace;
      const offset = isCalm ? 0 : 17 * t;
      c.save();
      c.globalAlpha *= draw;
      c.setLineDash([7, 9]);
      c.lineDashOffset = offset;
      arc(c, mid + i * scale * 309, Y - 23, bx + i * 143, Y - 10, bx + i * min(180, 0.19 * w), y + 6, sun + "a8", 2.4);
      c.restore();
    }
    timber(c, mid, Y, scale);
    c.restore();
  }
}
