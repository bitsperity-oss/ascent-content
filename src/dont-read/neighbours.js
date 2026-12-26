// An annotated top view, separate from the 3D flock in the book.
// A distance is measured from body to body. The observer never counts
// itself. Both circles see exactly the same formation at the same time.
import { colors, glow, isCalm, line, mix, oval, plane, print, random, smooth, spark, tau, tooth } from "../../shared/together/print.js";
import { arc, letter, performanceOf, sans } from "../../shared/together/typeset.js";

const { sin, cos, min, max, PI, hypot } = Math;
const sun = "#ffda8b", cream = "#fff2cc", moss = "#98ebcb";
const positions = [
  [0.408, -1.87], [0.498, 1.127], [0.656, 2.98], [0.728, 0.027],
  [0.807, -0.81], [0.844, -2.54], [0.936, 2.09],
  [1.223, 0.42], [1.298, 2.77], [1.312, -0.29], [1.347, -2.91],
];

export function formation(stretch, reach, clock = 0) {
  const scale = 1 + 0.68 * stretch;
  const flock = positions.map(([radius, direction], id) => {
    const a = direction + sin(clock * 0.451 + id) * 0.031;
    const x = scale * radius * cos(a), y = scale * radius * sin(a);
    return { x, y, id, d: hypot(x, y) };
  });
  const distances = flock.map((one) => one.d).sort((a, b) => a - b);
  const radius = mix(1, distances[6], reach);
  const inside = (r) => flock.filter(({ d }) => d <= r + 1e-8).map((b) => b.id);
  return { flock, radius, count: inside(radius).length, fixed: inside(1), nearest: inside(distances[6]) };
}

function bird(c, x, y, span, bank, phase, focus, faint = false) {
  c.save();
  c.translate(x, y);
  c.rotate(bank);
  c.scale(span / 96, span / 96);
  if (faint) c.globalAlpha *= 0.69;
  const rim = focus ? "#fff6be" : "#b5d1d1";
  const back = focus ? "#484448" : "#102535";
  const shine = focus ? "#699785" : "#326476";
  const neck = focus ? "#33364d" : "#2b2643";
  const flap = sin(phase);
  const fold = 0.71 - 0.28 * cos(phase);
  // A short, fan-shaped tail and paired feet tucked into the belly.
  for (let j = 0; j < 7; j++) {
    const end = (j - 3) * 2.71, tip = 24.7 + 1.8 * cos(j * 0.83);
    plane(c, [-2, 8, end - 1.9, tip, end + 1.9, tip - 1, 2, 8], j % 2 ? "#201a31" : back);
    line(c, [0, 9, end, tip - 1], "#665464", 0.68);
  }
  for (const dir of [-1, 1]) {
    c.save();
    c.scale(dir * fold * (1 + dir * 0.074 * flap), 1);
    // Primary feathers flex behind the wrist on the downstroke.
    const tip = 11 * flap - 6;
    const iridescence = colors(c.createLinearGradient(4, -7, 45, 17), [[0, shine], [0.26, neck], [0.48, "#283441"], [0.72, "#1a1b2b"], [1, "#0b111e"]]);
    c.fillStyle = iridescence;
    c.beginPath();
    c.moveTo(1, -7);
    c.bezierCurveTo(13, -11 + flap * 2, 23, -18, 30, -15 + 2 * flap);
    c.quadraticCurveTo(41, -11, 48, tip);
    c.bezierCurveTo(38, 6 + tip * 0.12, 12, 9, 3, 10);
    c.fill();
    for (let j = 0; j < 10; j++) {
      const row = j / 9;
      const end = 48 - row * 32;
      const h = tip + (11.4 - tip) * row ** 0.63;
      const joint = 30 - 22 * row;
      const v = -13 + row * 6;
      c.beginPath();
      c.moveTo(joint - 2, v);
      c.quadraticCurveTo(end - 6, h - 4, end - 2.2, h);
      c.quadraticCurveTo(end, h + 1, end + 1.6, h - 1);
      c.quadraticCurveTo(end - 2, h - 6, joint + 1, v);
      c.fillStyle = j % 2 ? "#222237" : "#181a27";
      c.fill();
      line(c, [joint, v + 3, end, h - 0.5], "#baad9e69", 0.5);
    }
    arc(c, 1, -6, 24, -16, 29, -14 + 2 * flap, rim, 1.4);
    for (let j = 0; j < 11; j++) {
      const px = 5 + j * 2.28;
      oval(c, px, -4 - j * 0.7, 1.75, 0.93, j % 2 ? "#76a09c" : "#47869b", -0.24);
      oval(c, px + 3, 1 - j * 0.81, 1.12, 0.65, "#f5cea1a7", 0.53);
    }
    c.restore();
  }
  const feather = colors(c.createLinearGradient(-7, -9, 7, 8), [[0, "#693d54"], [0.39, shine], [0.64, "#1d3848"], [1, back]]);
  oval(c, 0, 0, 8, 17, feather);
  oval(c, 0, -13.6, 7.3, 8.5, neck);
  arc(c, -5, -19, 0, -24, 4, -19.3, rim, 1.16);
  plane(c, [-2.7, -20.1, 0.1, -31.3, 2.7, -20.1], "#ffca62");
  plane(c, [-2.7, -20, 0.1, -31.3, 0.1, -19.3], "#bd7931");
  for (const i of [-1, 1]) oval(c, i * 5, -16, 1.2, 1.25, cream);
  for (let i = 0; i < 10; i++) oval(c, (i % 3 - 1) * 3, 0.5 + i * 1.2, 0.62, 1.05, "#d0d7b285");
  c.restore();
}

function clouds(c, w, h, tall) {
  const d = random(174);
  const cx = w * (tall ? 0.43 : 0.308), cy = h * 0.46;
  c.fillStyle = colors(c.createLinearGradient(0, 0, 0, h), [[0, "#11213c"], [0.32, "#244965"], [0.58, "#537d89"], [0.8, "#142d46"], [1, "#0e1e32"]]);
  c.fillRect(0, 0, w, h);
  glow(c, cx, cy, w * (tall ? 0.86 : 0.58), "#ffddb8f4", "#feb78a00", h * 0.551);
  for (let i = 0; i < 9; i++) {
    const x = w * (d() * 1.13 - 0.07), y = h * (0.32 + d() * 0.36);
    for (let j = 0; j < 38; j++) {
      const r = w * (0.033 + d() ** 2 * 0.092);
      glow(c, x + d() * w * 0.27, y + sin(j) * h * 0.02, r, "#f5d6b918", "#ffcb9400", r * 0.38);
    }
  }
  // Arc of a distant murmuration, far outside the lens of the example.
  for (let j = 0; j < 238; j++) {
    const q = d();
    const x = w * q, y = h * ((tall ? 0.735 : 0.75) + 0.053 * sin(9 * q - 1) + 0.033 * sin(q * 7) * (d() + d() - 1));
    const r = 0.6 + d() * 2.3;
    line(c, [x - r, y - d() * r, x, y, x + r, y - r * d()], "#0d213bb8", 1.33);
  }
  c.fillStyle = colors(c.createLinearGradient(0, 0, tall ? 0 : w, tall ? h : 0), [[0, "#0c112512"], [0.48, "#0819300b"], [0.65, "#0a183062"], [1, "#0e1a34d4"]]);
  c.fillRect(0, 0, w, h);
  tooth(c, w, h, 0.05);
}

export function lens({ c, w, h, tall, cache, t }, s, de) {
  cache("air", (g) => clouds(g, w, h, tall));
  const time = isCalm ? 0.58 : t;
  const mid = w * (tall ? 0.5 : 0.333), cy = h * (tall ? 0.388 : 0.451);
  const unit = min(w * (tall ? 0.191 : 0.125), h * (tall ? 0.133 : 0.151));
  const { flock, radius, count } = formation(s.stretch, s.reach, time);
  const px = unit * radius;
  const active = s.reach > 0.999;
  const mark = active ? moss : sun;
  const point = [mid, cy];
  const base = min(tall ? 88 : 62, unit * 0.485);
  const heading = de ? "Wer fliegt neben ihm?" : "Who flies beside it?";
  const title = s.zone > 0.7 ? active ? de ? "Eine feste Zahl" : "A fixed number" : de ? "Ein fester Radius" : "A fixed radius" : heading;
  const accent = s.reach > 0.16 ? moss : sun;
  const labels = s.research > 0.4 ? de ? "ÜBER ROM BEOBACHTET" : "OBSERVED OVER ROME" : de ? "MODELL" : "MODEL";
  // A finite group around the observer. Expose one count at a time.
  c.save();
  c.globalAlpha *= s.zone;
  c.setLineDash(active ? [] : [7, 6]);
  c.beginPath();
  c.arc(mid, cy, px, 0, tau);
  c.fillStyle = "#fdf5db11";
  c.fill();
  c.lineWidth = 3.1;
  c.strokeStyle = accent;
  c.stroke();
  c.setLineDash([]);
  for (const { x, y, d } of flock) {
    if (d > radius + 1e-8) continue;
    line(c, [...point, mid + x * unit, cy + y * unit], "#1126417d", 3);
    line(c, [...point, mid + x * unit, cy + y * unit], cream, 1.5);
  }
  c.restore();
  for (const { x, y, id, d } of flock) {
    const bx = mid + x * unit, by = cy + y * unit;
    const bright = s.zone && d <= radius + 1e-8;
    if (bright) glow(c, bx, by, base * 0.68, active ? "#aaffc2e9" : "#fff3afa3");
    bird(c, bx, by, base * (0.91 + 0.082 * sin(id)), 0.434 + 0.051 * sin(id + time), 7.7 * time + id * 3.82, false, s.zone && !bright);
  }
  const spotlight = s.focus;
  glow(c, mid, cy, base * 1.74, "#ff99004e");
  glow(c, mid, cy, base * 0.851, "#fffccaed");
  if (spotlight) {
    c.save();
    c.globalAlpha *= spotlight;
    c.beginPath();
    c.arc(mid, cy, base * 0.642, 0, tau);
    c.strokeStyle = "#fff4b7";
    c.lineWidth = 3;
    c.stroke();
    spark(c, mid - base * 0.55, cy - base * 0.38, 7, cream);
    c.restore();
  }
  bird(c, mid, cy, base * 1.25, 0.446 + 0.034 * sin(time), time * 8.2, true);
  const left = tall ? w / 2 : w * 0.783, width = tall ? w * 0.875 : w * 0.377;
  const top = h * (tall ? 0.079 : 0.199);
  c.save();
  c.shadowBlur = 12;
  c.shadowColor = "#092138ba";
  letter(c, labels, left, top, tall ? 26 : 20, mark, width, sans);
  letter(c, title, left, top + (tall ? 62 : 59), tall ? 53 : 42, cream, width);
  if (s.zone) {
    c.globalAlpha *= s.zone;
    const panel = h * (tall ? 0.665 : 0.488);
    const number = s.research > 0.4 ? "6–7" : String(count);
    const text = s.research > 0.4 ? de ? "Nachbarn im Mittel" : "neighbours on average" : de ? "Nachbarn" : "neighbours";
    letter(c, number, left, panel, tall ? 102 : 89, mark, width * 0.825);
    letter(c, text, left, panel + (tall ? 78 : 74), tall ? 42 : 31, cream, width, sans);
  }
  c.restore();
}

/** A pause in the 3D flight to inspect two neighbourhoods of the same bird. */
export async function lookCloser(film, sound, teller, words) {
  const read = performanceOf(film, teller, words);
  const s = {
    focus: 0, zone: 0, stretch: 0, reach: 0, research: 0,
    get sample() { return formation(this.stretch, this.reach); },
  };
  film.birds = s;
  const shot = print(film, "lens", (frame) => lens(frame, s, words.language === "de"), 0);
  const light = (key, to, seconds) => {
    const from = s[key];
    return film.during(seconds, (k) => { s[key] = mix(from, to, smooth(k)); });
  };
  void sound.cue("murmuration", { level: 0.96, fade: 0.94 });
  await shot.fade(1, 1);
  film.reading = true;
  document.body.classList.remove("paper");
  const watch = read("reach", [["Vogel", "bird"], ["Jetzt", "Now"]]);
  await watch.until(0, 0.48);
  await light("focus", 1, 0.81);
  await watch.until(1, 0.23);
  await Promise.all([light("stretch", 0.03, 2.68), light("zone", 1, 1.68)]);
  await watch.done;
  const circle = read("radius", [["festen Kreis", "fixed circle"], ["nur zwei", "only two"], ["sieben nächsten", "seven nearest"]]);
  await circle.until(0, 0.48);
  const travel = Math.max(1.4, circle.times[1] - circle.times[0] + 0.6);
  await light("stretch", 1, travel);
  await circle.until(2, 0.25);
  await light("reach", 1, 2.13);
  await circle.done;
  const datum = read("better", [["sechs bis sieben", "Six or seven"], ["unserem Modell", "our model"]], 1.22);
  await datum.until(0, 0.47);
  await light("research", 1, 0.76);
  await datum.until(1, 0.23);
  await light("research", 0, 0.65);
  await datum.done;
  film.reading = false;
  await shot.fade(0, 1.28);
  shot.remove();
  document.body.classList.add("paper");
}
