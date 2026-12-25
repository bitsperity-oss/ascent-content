// The sheet Nora carries around: her footbridge from the side, in pencil, folded and unfolded for eleven years.
import { BEAMS, deckAt, HALF, PLANKS } from "../bridge/model.js";

export const W = 2048;
export const H = 1448;
let seed = 3;
const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const loose = (n) => (random() - 0.5) * n;

// The letters of somebody who draws plans: strokes on a net of 4 by 6.
const LETTERS = {
  A: "0,6 2,0 4,6|0.8,4 3.2,4", B: "0,6 0,0 2.6,0.2 3,1.6 2.2,2.8 0,3|2.2,2.8 3.6,4 3,5.8 0,6", C: "3.8,1 2.4,0 0.8,0.8 0,3 0.8,5.4 2.4,6 3.9,5", D: "0,0 0,6 2.4,5.7 3.8,3 2.4,0.3 0,0", E: "3.6,0 0,0 0,6 3.7,6|0,3 2.8,2.9", F: "3.6,0 0,0 0,6|0,3 2.8,2.9", G: "3.8,1 2.4,0 0.8,0.8 0,3 0.8,5.4 2.4,6 3.8,5 3.8,3.3 2.3,3.3", H: "0,0 0,6|3.6,0 3.6,6|0,3 3.6,2.9", I: "1.2,0 1.2,6", J: "3,0 3,4.8 2,6 0.6,5.4", K: "0,0 0,6|3.6,0 0,3.4 3.8,6", L: "0,0 0,6 3.4,6", M: "0,6 0.4,0 2.2,3.8 4,0 4.4,6", N: "0,6 0,0 3.6,6 3.6,0", O: "2,0 0.5,1 0,3 0.6,5.2 2,6 3.5,5 4,3 3.4,0.9 2,0", P: "0,6 0,0 2.6,0.1 3.5,1.6 2.6,3.1 0,3.3", R: "0,6 0,0 2.6,0.1 3.5,1.6 2.6,3 0,3.2|1.8,3.1 3.7,6", S: "3.6,0.8 2.2,0 0.6,0.6 0.5,2.1 3.2,3.6 3.4,5.2 2,6 0.2,5.2", T: "0,0 4,0|2,0 2,6", U: "0,0 0,4.6 1.6,6 3.2,5 3.6,0", V: "0,0 2,6 4,0", W: "0,0 1.2,6 2.5,1.6 3.8,6 5,0", X: "0,0 3.8,6|3.8,0 0,6", Y: "0,0 2,3 4,0|2,3 2,6", Z: "0,0 3.8,0 0,6 3.9,6",
  0: "1.8,0 0.4,1.2 0,3 0.6,5.2 1.8,6 3.2,5 3.6,3 3.1,0.9 1.8,0", 1: "0.4,1.4 1.8,0 1.8,6", 2: "0.2,1.4 1.4,0 3,0.4 3.2,1.9 0,6 3.7,6", 3: "0.2,0.6 2,0 3.2,1.2 1.6,2.8 3.4,4 2.6,5.8 0.2,5.5", 4: "2.8,6 2.8,0 0,4 3.9,4", 5: "3.4,0 0.6,0 0.3,2.6 2.4,2.4 3.5,4 2.4,5.9 0.1,5.6", 6: "3,0 0.8,2.2 0.2,4.4 1.4,6 3,5.4 3.3,3.9 1.8,3.1 0.4,4", 7: "0,0 3.8,0 1.4,6", 8: "1.8,0 0.5,1.2 1.4,2.7 3.2,4.2 2.7,5.8 1.2,5.9 0.3,4.6 2.9,1.8 1.8,0", 9: "3.2,1.8 1.8,3.1 0.4,2 0.9,0.4 2.4,0 3.3,1.4 2.4,6",
  ".": "0.4,5.8 0.6,6", ",": "0.6,5.6 0.2,6.8", "-": "0.4,3.2 2.6,3.1", "?": "0.2,1 1.6,0 3,1 1.7,2.9 1.6,4.2|1.6,5.8 1.7,6", "/": "0,6.4 2.6,-0.4", "Ä": "0,6 2,0 4,6|0.8,4 3.2,4|1.1,-1.3 1.2,-1.5|2.8,-1.3 2.9,-1.5", "Ü": "0,0 0,4.6 1.6,6 3.2,5 3.6,0|1.1,-1.3 1.2,-1.5|2.6,-1.3 2.7,-1.5",
};

export function drawSheet(canvas, notes) {
  seed = 3;
  Object.assign(canvas, { width: W, height: H });
  const pen = canvas.getContext("2d");
  pen.lineCap = pen.lineJoin = "round";
  const paper = pen.createLinearGradient(0, 0, W, H);
  paper.addColorStop(0, "#efe5cd");
  paper.addColorStop(0.55, "#e9dcbf");
  paper.addColorStop(1, "#dfcda9");
  pen.fillStyle = paper;
  pen.fillRect(0, 0, W, H);
  // Fibres, dirt, the marks of many hands
  for (let i = 0; i < 9000; i++) {
    pen.strokeStyle = random() < 0.5 ? `rgba(120,92,52,${random() * 0.07})` : `rgba(255,250,235,${random() * 0.12})`;
    pen.lineWidth = 0.6 + random();
    const [x, y, a, l] = [random() * W, random() * H, random() * 6.28, 6 + random() * 26];
    pen.beginPath();
    pen.moveTo(x, y);
    pen.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + loose(8), y + Math.sin(a) * l * 0.5 + loose(8), x + Math.cos(a) * l, y + Math.sin(a) * l);
    pen.stroke();
  }
  const spot = (x, y, r, color, strong) => {
    const soft = pen.createRadialGradient(x, y, 0, x, y, r);
    soft.addColorStop(0, `rgba(${color},${strong})`);
    soft.addColorStop(1, `rgba(${color},0)`);
    pen.fillStyle = soft;
    pen.fillRect(x - r, y - r, 2 * r, 2 * r);
  };
  for (let i = 0; i < 34; i++) spot(random() * W, random() * H, 60 + random() * 260, "118,82,38", 0.03 + random() * 0.05);
  for (const [x, y] of [[0, 0], [W, 0], [0, H], [W, H]]) spot(x, y, 420, "104,66,26", 0.28);
  for (let i = 0; i < 26; i++) spot(140 + random() * (W - 280), 700 + loose(700), 20 + random() * 40, "70,60,50", 0.05);
  // A cup stood here, twice.
  for (const [x, y, r, strong] of [[1690, 1120, 118, 0.26], [1722, 1098, 117, 0.13]]) {
    for (let i = 0; i < 260; i++) {
      const a = (i / 260) * 6.28;
      const thick = 0.35 + 0.65 * Math.abs(Math.sin(a * 0.5 + r)) ** 2;
      pen.strokeStyle = `rgba(112,66,22,${strong * thick * (0.7 + random() * 0.5)})`;
      pen.lineWidth = 3 + thick * 6;
      pen.beginPath();
      pen.arc(x, y, r + loose(2.4), a, a + 0.03);
      pen.stroke();
    }
  }

  const scale = 16.6;
  const at = (x, y) => [W / 2 + x * scale, 560 - y * scale];
  /** One pencil line: not quite straight, pressed harder at both ends, gone over once more. */
  const line = (x0, y0, x1, y1, { strong = 0.75, wide = 2.3, over = 5, twice = 0.6 } = {}) => {
    const long = Math.hypot(x1 - x0, y1 - y0) || 1;
    const [dx, dy] = [(x1 - x0) / long, (y1 - y0) / long];
    for (let k = 0; k < (random() < twice ? 2 : 1); k++) {
      const [ax, ay] = [x0 - dx * random() * over + loose(1.5), y0 - dy * random() * over + loose(1.5)];
      const [bx, by] = [x1 + dx * random() * over + loose(1.5), y1 + dy * random() * over + loose(1.5)];
      const n = Math.max(2, Math.ceil(long / 14));
      const sag = loose(Math.min(3.4, long * 0.01));
      for (let i = 0; i < n; i++) {
        const [s, t] = [i / n, (i + 1) / n];
        const p = (u) => [ax + (bx - ax) * u - dy * Math.sin(u * 3.14) * sag, ay + (by - ay) * u + dx * Math.sin(u * 3.14) * sag];
        pen.strokeStyle = `rgba(48,44,46,${strong * (0.62 + random() * 0.38) * (k ? 0.5 : 1)})`;
        pen.lineWidth = wide * (0.75 + random() * 0.4);
        pen.beginPath();
        pen.moveTo(...p(s));
        pen.lineTo(...p(t));
        pen.stroke();
      }
    }
  };
  const write = (text, x, y, size, { strong = 0.8, wide = size * 0.1, slant = -0.12 } = {}) => {
    const k = size / 6;
    for (const letter of text.toUpperCase()) {
      if (letter === " ") {
        x += k * 3.6;
        continue;
      }
      let widest = 0;
      const lift = loose(size * 0.05);
      for (const stroke of LETTERS[letter].split("|")) {
        const points = stroke.split(" ").map((pair) => pair.split(",").map(Number));
        widest = Math.max(widest, ...points.map(([a]) => a));
        pen.strokeStyle = `rgba(48,44,46,${strong * (0.8 + random() * 0.2)})`;
        pen.lineWidth = wide * (0.85 + random() * 0.3);
        pen.beginPath();
        for (const [a, b] of points) pen.lineTo(x + a * k + (b - 6) * k * slant + loose(k * 0.24), y + b * k + lift + loose(k * 0.24));
        pen.stroke();
      }
      x += (widest + 1.7) * k;
    }
    return x;
  };

  // Lines to build on, thin and too long
  for (const x of [-HALF, -HALF / 2, 0, HALF / 2, HALF]) line(...at(x, 15), ...at(x, -29), { strong: 0.17, wide: 1.5, over: 30, twice: 0 });
  for (const y of [1.83, 0.74, -13.1]) line(...at(-55, y), ...at(55, y), { strong: 0.15, wide: 1.5, over: 30, twice: 0 });
  // What was drawn before and rubbed out: a higher arch, years ago
  for (let i = 0; i < 40; i++) {
    const [x, y] = [-46 + (i * 92) / 40, -46 + ((i + 1) * 92) / 40];
    const old = (v) => -0.6 - 21 * (v / 46) ** 2;
    line(...at(x, old(x)), ...at(y, old(y)), { strong: 0.12, wide: 3, over: 0, twice: 0 });
  }
  spot(...at(5, -12), 380, "243,235,214", 0.35);
  // The rock on both sides
  for (const s of [-1, 1]) {
    let [x, y] = [s * 57.5, -0.6];
    for (const [a, b] of [[52, -1.3], [47, -1.4], [46.1, -2.6], [46.9, -5.5], [45.2, -9], [46, -13.4], [44, -18], [44.8, -22], [42, -26], [41, -31]]) {
      const [c, d] = [s * a + loose(0.4), b + loose(0.4)];
      line(...at(x, y), ...at(c, d), { wide: 3.4, over: 2, strong: 0.85 });
      [x, y] = [c, d];
    }
    for (let i = 0; i < 84; i++) {
      const b = -2.6 - random() * 26;
      const a = s * (47.5 + random() ** 1.6 * 10);
      line(...at(a, b), ...at(a + s * 1.9, b - 1.9), { strong: 0.13 + random() * 0.26, wide: 1.8, over: 8, twice: 0 });
    }
    // Firs, as one draws them while thinking
    for (const [a, tall] of [[49.6, 6], [53, 9.4], [55.4, 7]]) {
      line(...at(s * a, -1.2), ...at(s * a, -1.2 + tall), { strong: 0.4, wide: 1.6, twice: 0 });
      for (let i = 1; i < 9; i++) {
        const [up, out] = [-1.2 + tall * (0.12 + i * 0.1), (1 - i / 9.6) * tall * 0.2];
        line(...at(s * a - out, up - 0.45), ...at(s * a + out, up - 0.45 + loose(0.3)), { strong: 0.34, wide: 1.5, over: 3, twice: 0 });
      }
    }
  }
  for (const { a, b, high, kind } of BEAMS) {
    if (a[2] < 0 || a[2] !== b[2]) continue;
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const [nx, ny] = [(-(b[1] - a[1]) / long) * high * 0.5, ((b[0] - a[0]) / long) * high * 0.5];
    const isThin = kind !== "arch";
    if (isThin) {
      // At this size a beam is one line.
      line(...at(a[0], a[1]), ...at(b[0], b[1]), kind === "lath" ? { wide: 1.3, strong: 0.42, over: 1, twice: 0 } : { wide: 2.4, strong: 0.85, over: 3, twice: 0.4 });
      continue;
    }
    line(...at(a[0] + nx, a[1] + ny), ...at(b[0] + nx, b[1] + ny), { wide: 3.4, strong: 0.9, over: 6 });
    line(...at(a[0] - nx, a[1] - ny), ...at(b[0] - nx, b[1] - ny), { wide: 3.4, strong: 0.9, over: 6 });
    for (let i = 1; i < long * 1.6; i++) {
      const u = i / (long * 1.6);
      const [x, y] = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
      line(...at(x - nx * 0.8, y - ny * 0.8), ...at(x + nx * 0.8 + 0.06, y + ny * 0.8), { strong: 0.22, wide: 1.4, over: 1, twice: 0 });
    }
  }
  // Somebody stands on it, very small.
  {
    const [x, y] = at(0.35, deckAt(0));
    const high = 1.72 * scale;
    pen.strokeStyle = pen.fillStyle = "rgba(48,44,46,.95)";
    pen.lineWidth = 2.6;
    pen.beginPath();
    pen.arc(x, y - high * 0.9, 3.4, 0, 6.4);
    pen.fill();
    pen.beginPath();
    pen.moveTo(x, y - high * 0.8);
    pen.lineTo(x + 0.6, y - high * 0.45);
    pen.lineTo(x - 3.6, y);
    pen.moveTo(x + 0.6, y - high * 0.45);
    pen.lineTo(x + 4.2, y);
    pen.moveTo(x, y - high * 0.74);
    pen.lineTo(x + 7, y - high * 0.6);
    pen.stroke();
  }
  // Measures
  const base = 1206;
  const [left] = at(-HALF, 0);
  const [right] = at(HALF, 0);
  line(left, base, right, base, { strong: 0.6, wide: 1.8 });
  for (const x of [left, right]) line(x - 12, base + 14, x + 12, base - 14, { wide: 2.6 });
  write("92 M", W / 2 - 190, base - 62, 50, { wide: 5 });
  write(notes.span, W / 2 - 2, base - 46, 28, { strong: 0.5 });
  write(notes.title, 96, 92, 74, { wide: 7 });
  write("N. LIND", 100, 200, 38, { strong: 0.65 });
  write(notes.wood, 1310, 262, 32, { strong: 0.6 });
  line(1300, 290, ...at(9, 2.2), { strong: 0.4, wide: 1.6 });
  write(notes.walk, W / 2 - notes.walk.length * 10, 1010, 32, { strong: 0.55 });
  // Eleven years in one corner
  let x = 1270;
  for (const [i, year] of ["2015", "2016", "2018", "2021", "2024"].entries()) {
    const from = x;
    x = write(year, x, 96, 36, { strong: 0.5 + i * 0.06 }) + 18;
    line(from - 8, 118 + loose(8), x - 24, 110 + loose(8), { strong: 0.7, wide: 3 });
  }
  write("2026", 1270, 164, 46, { wide: 5.4, strong: 0.9 });
  return canvas;
}
