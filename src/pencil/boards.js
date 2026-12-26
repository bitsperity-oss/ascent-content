// A cross-section stands for 25 finished pencils throughout. The picture
// rearranges the same forty lots onto eight boards, leaving two untouched.
import { colors, glow, isCalm, line, mix, oval, plane, random, smooth, spark, tau, tooth } from "../../shared/together/print.js";
import { arc, box, letter, sans } from "../../shared/together/typeset.js";
import { plank } from "../../shared/together/bread.js";

const { sin, cos, min, PI, floor } = Math;
const sun = "#ffda8b", cream = "#fff2cc", moss = "#98ebcb", coral = "#ffae85";

export function cuttingPlan(price) {
  const count = 1000, perLot = 25, before = 10, after = 8, labour = 24;
  const saved = (before - after) * price;
  return { count, perLot, before, after, price, saved, labour, net: saved - labour, percent: (before - after) * 100 / before };
}

function slate(c, w, h) {
  plank(c, w, h);
  c.fillStyle = colors(c.createLinearGradient(0, 0, 0, h), [[0, "#0e1828fa"], [0.24, "#1c2834e1"], [0.48, "#25142664"], [0.7, "#1c1122bb"], [1, "#100d20ff"]]);
  c.fillRect(0, 0, w, h);
  glow(c, w * 0.342, h * 0.485, w * 0.63, "#ffc16b3a", "#ff914100", h * 0.41);
  tooth(c, w, h, 0.05);
}

function cedar(c, x, y, width, length, i) {
  c.save();
  c.translate(x, y);
  c.scale(width / 62, length / 258);
  const seed = random(469 + i * 31);
  const base = ["#d58955", "#d09062", "#c68350", "#c47642"][i % 4];
  const face = colors(c.createLinearGradient(-31, -42, 42, 84), [[0, "#ffdda0"], [0.07, "#eeb47c"], [0.48, base], [0.97, "#d69559"], [1, "#95582d"]]);
  box(c, -31, -127, 62, 265, 2, "#26151964");
  plane(c, [-31, 127, 31, 127, 31, 132, 28, 135, -31, 134], "#8c4a26");
  box(c, -31, -129, 62, 258, 2, face);
  const knot = 94 * (seed() * 2 - 1);
  const centre = 32 * (seed() * 2 - 1);
  for (let j = 0; j < 19; j++) {
    const x = 56 * (seed() - 0.5);
    const y = seed() * 190 - 127;
    const stop = min(127, y + seed() * 175);
    arc(c, x, y, x + (x < centre ? -1 : 1) * seed() * 6, knot, x + (seed() - 0.5) * 4, stop, j % 3 ? "#97441f4d" : "#ffd8919c", 1.35 * seed() + 0.1);
  }
  if (i % 3) {
    oval(c, 0.87 * centre, knot, 3.1, 8.2, "#964e2880");
    oval(c, 0.87 * centre + 0.6, knot, 1.8, 5.6, "#edac6b");
  }
  line(c, [-29, 128, -29, -127, 29, -127], "#ffdfb5cc", 1.4);
  line(c, [29, -127, 29, 128, -30, 128], "#904620ac", 1.5);
  for (let j = 0; j < 11; j++) {
    const x = seed() * 57 - 28;
    line(c, [x, 129, x - 1, 134], "#3e241880", 0.9);
  }
  c.restore();
}

function lot(c, x, y, radius, angle) {
  if (radius < 0.05) return;
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.scale(radius / 16, radius / 16);
  for (const [r, fill, off] of [[17.1, "#6a3919", 2], [17.1, "#e8ac30", 0], [14.2, "#fff2bf", 0]]) {
    const points = [];
    for (let i = 0; i < 6; i++) points.push(r * cos(tau * i / 6), r * sin(tau * i / 6) + off);
    plane(c, points, fill);
  }
  line(c, [-16, 0, -8, -14, 8, -14], "#fff0a0", 1.3);
  line(c, [-13, 0, 14, 0], "#814b224e", 1.35);
  oval(c, 0.2, 0, 5.9, 5.9, "#222237");
  oval(c, -1.7, -1.7, 2.8, 2.8, "#4b5360");
  c.restore();
}

function pencil(c, x, y, u, angle) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.scale(u, u);
  c.shadowColor = "#1e111e97";
  c.shadowBlur = 10;
  c.shadowOffsetY = 7;
  box(c, -97, -9, 204, 18, 2, "#de7d23");
  c.shadowColor = "transparent";
  box(c, -97, -9, 197, 8, 1, "#ffcf57");
  box(c, -97, -1, 197, 7, 1, "#fba429");
  box(c, -97, 6, 199, 3, 0, "#9d4523");
  plane(c, [-97, -9, -94, -4, -98, 1, -94, 5, -97, 9, -130, 0], "#ffd59b");
  plane(c, [-98, 1, -94, 5, -97, 9, -130, 0], "#cd8451");
  plane(c, [-120, -3, -120, 3, -131, 0], "#1c1b2e");
  box(c, 102, -9, 22, 18, 3, "#e97f68");
  box(c, 102, -7, 22, 5, 2, "#ffb294");
  box(c, 87, -9, 21, 18, 1, colors(c.createLinearGradient(0, -9, 0, 9), [[0, "#8c6532"], [0.27, "#fff4b9"], [0.57, "#dd9236"], [1, "#7d411b"]]));
  for (const x of [90, 93, 102, 105]) line(c, [x, -9, x, 9], "#703c2682", 1);
  c.restore();
}

export function trays({ c, w, h, tall, cache }, s, de) {
  const mid = w / 2;
  const y = h * (tall ? 0.439 : 0.425);
  const u = min(w / 881, h / 810);
  const ups = 43 * u;
  const change = s.recut;
  const account = cuttingPlan(s.dearer ? 18 : 10);
  const { count, perLot, before, after, price, labour, saved, net, percent } = account;
  const wood = de ? " Bretter" : " boards";
  const name = de ? "GLEICHE QUALITÄT" : "SAME QUALITY";
  cache("bench", (g) => slate(g, w, h));
  const size = min(w / 900, h / 940);
  pencil(c, mid - min(w * 0.321, size * 421), h * 0.135, 0.96 * size, -0.15);
  letter(c, name, mid + w * 0.041, h * 0.086, tall ? 29 : 21, sun, w * 0.56, sans);
  letter(c, de ? "1.000 Bleistifte" : "1,000 pencils", mid + w * 0.041, h * 0.155, tall ? 55 : 48, cream, w * 0.595);
  const pitch = u * 78;
  const centre = (i) => mid + (i - 4.5) * pitch;
  const top = y - u * 133;
  const stage = h * (tall ? 0.3 : 0.224);
  const old = before + wood;
  const current = after + wood;
  const offset = w * 0.021;
  const formula = change > 0.01 ? old + "   →   " + current : old;
  const pos = tall ? top - 111 : min(stage, top - 18);
  if (!s.bill) {
    letter(c, formula, mid, pos, tall ? 44 : 33, cream, w * 0.89, sans);
  } else {
    const p = (n) => de ? n + " €" : "€" + n;
    const bill = (before - after) + " × " + p(price) + (s.saving ? "   =   " + p(saved) : "");
    letter(c, bill, mid, pos, tall ? 48 : 36, sun, w * 0.89, sans);
  }
  // The ten blanks and their visible end grain.
  for (let i = 0; i < before; i++) {
    const savedBoard = i >= after;
    const appear = smooth(s.rack * 2.13 - 1.1 * i / 9);
    if (!appear) continue;
    const x = centre(i) + (i >= after ? 31 : -6) * u * change;
    const lift = change * (savedBoard ? 15 : -3);
    const offsetY = isCalm ? 0 : (1 - appear) * 51 * u;
    c.save();
    c.globalAlpha *= appear;
    if (savedBoard && change > 0) glow(c, x, y, 85 * u, "#f7ce6a87", "#deb55200", 220 * u);
    cedar(c, x, y - lift * u + offsetY, 62 * u, 258 * u, i);
    if (savedBoard && change > 0.7) {
      c.globalAlpha *= smooth((change - 0.7) / 0.3);
      box(c, x - u * 29, y - 142 * u, 58 * u, 254 * u, 3 * u, "#fff2a1", 3);
      if (s.bill && s.dearer) spark(c, x + 24 * u, y - 119 * u, 11 * u, cream);
    }
    c.restore();
  }
  const slots = (boards) => count / (perLot * boards);
  for (let i = 0; i < count / perLot; i++) {
    const show = smooth(s.output * 2.36 - 1.34 * i / 39);
    if (!show) continue;
    const a = slots(before), b = slots(after);
    const delay = smooth(change * 1.63 - 0.6 * i / 39);
    const cx = mix(centre(floor(i / a)), centre(floor(i / b)) - 6 * u, delay);
    const cy = y + mix((i % a - 1.5) * 53, (i % b - 2) * 48 + 3, delay) * u;
    const flight = isCalm ? 0 : sin(delay * PI);
    lot(c, cx, cy - flight * ups, (20 + flight * 3) * show * u, (i % 4 - 1) * 0.13 + flight * 1.06);
  }
  const baseline = h * (tall ? 0.633 : 0.663);
  if (!s.bill) {
    const caption = de ? "= 25 Stifte" : "= 25 pencils";
    lot(c, mid - 112 * u, baseline, 18 * u, 0.18);
    letter(c, caption, mid + 24 * u, baseline, tall ? 36 : 29, cream, 229 * u, sans);
    if (change) {
      c.save();
      c.globalAlpha *= change;
      letter(c, de ? "2 Bretter frei" : "2 boards left over", mid, h * 0.741, tall ? 43 : 37, moss, w * 0.8);
      c.restore();
    }
    return;
  }
  if (s.work) {
    c.save();
    c.globalAlpha *= s.work;
    const label = de ? "Zusätzliche Arbeit   " + labour + " €" : "Extra labour   €" + labour;
    letter(c, label, mid, baseline, tall ? 37 : 31, cream, w * 0.86, sans);
    c.restore();
  }
  if (s.gain) {
    c.save();
    c.globalAlpha *= s.gain;
    const extra = de ? -net + " € teurer" : "€" + -net + " dearer";
    const saved = de ? net + " € gespart" : "€" + net + " saved";
    const timber = de ? percent + " % weniger Holz" : percent + "% less timber";
    const result = net > 0 ? saved : extra;
    const point = h * 0.746;
    const size = tall ? 44 : 39;
    const journey = Math.min(w * 0.192, 162);
    if (!s.percent) letter(c, result, mid, point, size, net > 0 ? moss : coral, w - 4 * offset);
    else {
      letter(c, result, mid - journey * s.percent - offset * s.percent, point, size, moss, 1.9 * journey);
      c.globalAlpha *= s.percent;
      letter(c, timber, mid + journey, point, size, moss, 1.97 * journey);
    }
    c.restore();
  }
}
