// What stands on the pages: in the bank's large book, and in the small ones that everybody in the village has.
import { createPages, paper } from "./book.js";
import { isSmall } from "./stage.js";

const INK = "#1c2440";
const face = (size, weight = 600) => `${weight} ${size}px Fraunces, Georgia, serif`;
/** Writes a word as large as it fits into `wide`. */
function write(c, text, x, y, size, { wide = Infinity, align = "center", ink = INK, weight } = {}) {
  c.font = face(size, weight);
  const long = c.measureText(text).width;
  if (long > wide) c.font = face((size * wide) / long, weight);
  c.textAlign = align;
  c.textBaseline = "middle";
  c.fillStyle = ink;
  c.fillText(text, x, y);
  return Math.min(long, wide);
}
/** A line that somebody has written and nobody needs to read. */
function scribble(c, x, y, long, size, seed) {
  c.beginPath();
  for (let t = 0; t <= long; t += size * 0.12) {
    const k = t / size + seed * 7.3;
    const gap = Math.sin(k * 1.1 + seed) > 0.86;
    c[t === 0 || gap ? "moveTo" : "lineTo"](x + t, y - size * (0.2 * Math.sin(k * 5.2) + 0.13 * Math.sin(k * 9.7 + seed) + (Math.sin(k * 1.9 + seed) > 0.8 ? 0.3 : 0)));
  }
  c.lineWidth = size * 0.09;
  c.lineCap = c.lineJoin = "round";
  c.strokeStyle = "rgb(28 36 64 / .42)";
  c.stroke();
}
function rule(c, x, y, long, w, tone = "rgb(120 84 40 / .35)") {
  c.fillStyle = tone;
  c.fillRect(x, y, long, w);
}
function patch(c, x, y, w, h, tone) {
  c.fillStyle = tone;
  c.beginPath();
  c.roundRect(x - w / 2, y - h / 2, w, h, h * 0.22);
  c.fill();
}
/** The stone, as one draws it. */
function stone(c, x, y, r) {
  c.beginPath();
  for (let i = 0; i <= 40; i++) {
    const a = (i / 40) * 6.2832;
    const far = r * (1 + 0.035 * Math.sin(a * 3 + 1) + 0.02 * Math.sin(a * 7));
    c[i ? "lineTo" : "moveTo"](x + Math.cos(a) * far, y + Math.sin(a) * far);
  }
  c.moveTo(x + r * 0.27, y);
  c.arc(x, y, r * 0.27, 0, 6.2832, true);
  const tone = c.createRadialGradient(x - r * 0.3, y - r * 0.4, 0, x, y, r * 1.1);
  tone.addColorStop(0, "#d8c8a4");
  tone.addColorStop(1, "#9a8765");
  c.fillStyle = tone;
  c.fill("evenodd");
  c.lineWidth = r * 0.07;
  c.strokeStyle = "#4c3d28";
  c.stroke();
}

/** Each owner has a colour, so that one sees from far away what stands in a book. */
export const OWNER = { ida: "#7fd3cc", amara: "#ffb930", me: "#b3121d" };
export const SMALL = { stone: 0, ida: 1, checked: 2, amara: 3, me: 4, empty: 5 };
export function createSmallPages(of) {
  const w = isSmall ? 320 : 400;
  return createPages({
    cells: 6, columns: 3, w, h: Math.round(w * 1.3),
    paint(c, i, w, h) {
      paper(c, w, h, i === 0);
      const mid = w * (i === 0 ? 0.47 : 0.53);
      const name = (key, y, size, ink) => (patch(c, mid, y, w * 0.84, h * 0.27, OWNER[key]), write(c, of(key), mid, y + size * 0.03, size, { wide: w * 0.76, ink, weight: 700 }));
      const gone = (key, y) => {
        const long = write(c, of(key), mid, y, w * 0.2, { wide: w * 0.6, ink: "rgb(28 36 64 / .55)" });
        rule(c, mid - long / 2 - w * 0.04, y - w * 0.012, long + w * 0.08, w * 0.024, "#8a2a22");
      };
      if (i === SMALL.stone) {
        stone(c, mid, h * 0.36, w * 0.33);
        write(c, of("stone"), mid, h * 0.79, w * 0.235, { wide: w * 0.84, weight: 700 });
      } else if (i !== SMALL.empty) {
        write(c, of("belongs"), mid, h * 0.17, w * 0.2, { wide: w * 0.84, weight: 700 });
        if (i === SMALL.ida || i === SMALL.checked) name("ida", h * 0.5, w * 0.36);
        if (i === SMALL.amara) gone("ida", h * 0.36), name("amara", h * 0.63, w * 0.34);
        if (i === SMALL.me) gone("amara", h * 0.36), name("me", h * 0.63, w * 0.36, "#fff4ea");
        if (i === SMALL.checked) {
          c.beginPath();
          c.moveTo(mid - w * 0.16, h * 0.82);
          c.lineTo(mid - w * 0.04, h * 0.9);
          c.lineTo(mid + w * 0.2, h * 0.73);
          c.lineWidth = w * 0.075;
          c.lineCap = c.lineJoin = "round";
          c.strokeStyle = "#17803f";
          c.stroke();
        }
      }
    },
  });
}

export const LARGE = { accounts: 0, before: 1, after: 2, oldLeft: 3, old: 4, forged: 5 };
/** Where the pen writes, as a part of the height from the top. */
export const ROW = { after: 0.585, forged: 0.66 };
export function createLargePages(of) {
  const w = isSmall ? 680 : 1000;
  return createPages({
    cells: 6, columns: 3, w, h: Math.round(w * 1.3),
    paint(c, i, w, h) {
      paper(c, w, h, i === LARGE.accounts || i === LARGE.oldLeft, i >= LARGE.oldLeft ? "#ead9b4" : undefined);
      const [l, r] = i === LARGE.accounts || i === LARGE.oldLeft ? [0.08, 0.86] : [0.14, 0.92];
      const row = (y, k) => {
        rule(c, w * l, h * (y + 0.026), w * (r - l), w * 0.002);
        scribble(c, w * l, h * y, w * (0.2 + 0.14 * Math.abs(Math.sin(k * 2.7))), w * 0.05, k);
        scribble(c, w * (r - 0.2), h * y, w * 0.18, w * 0.045, k + 20);
      };
      if (i === LARGE.accounts) {
        write(c, of("accounts"), w * 0.47, h * 0.1, w * 0.095, { weight: 500 });
        rule(c, w * l, h * 0.15, w * (r - l), w * 0.005);
        for (let k = 0; k < 11; k++) row(0.21 + k * 0.066, k);
      } else if (i <= LARGE.after) {
        for (const [y, k] of [[0.1, 12], [0.17, 13], [0.24, 14], [0.75, 15], [0.82, 16], [0.89, 17]]) row(y, k);
        const line = (y, name, sum, size, isStrong) => {
          if (isStrong) patch(c, w * 0.53, h * y, w * 0.86, h * 0.125, "#ffd06a");
          write(c, name, w * 0.145, h * y, size, { align: "left", wide: w * 0.3, weight: 700 });
          write(c, sum, w * 0.915, h * y, size, { align: "right", wide: w * 0.5, weight: 700 });
        };
        line(0.42, of("you"), of("before"), w * 0.13, true);
        rule(c, w * l, h * (ROW.after + 0.05), w * (r - l), w * 0.003);
        if (i === LARGE.after) line(ROW.after, of("spent"), of("after"), w * 0.105);
      } else if (i === LARGE.oldLeft) {
        write(c, of("old"), w * 0.47, h * 0.12, w * 0.085, { weight: 500, wide: w * 0.8 });
        stone(c, w * 0.47, h * 0.42, w * 0.3);
        for (let k = 0; k < 4; k++) row(0.72 + k * 0.066, k + 30);
      } else {
        write(c, of("stone"), w * 0.53, h * 0.2, w * 0.15, { weight: 700 });
        write(c, of("belongs"), w * 0.53, h * 0.37, w * 0.13, { weight: 600 });
        const key = i === LARGE.old ? "ida" : "me";
        patch(c, w * 0.53, h * ROW.forged, w * 0.8, h * 0.22, OWNER[key]);
        write(c, of(key), w * 0.53, h * (ROW.forged + 0.01), w * 0.25, { wide: w * 0.7, weight: 700, ink: key === "me" ? "#fff4ea" : INK });
      }
    },
  });
}
