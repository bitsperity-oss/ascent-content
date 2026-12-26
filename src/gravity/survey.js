// The same summer image as in 'sand', the same timbers as on the
// physical miniature. Both point to the light band on the upstream rock.
import { colors, glow, isCalm, line, mix, oval, plane, random, smooth, spark, tau, tooth } from "../../shared/together/print.js";
import { arc, box, letter, mono, sans } from "../../shared/together/typeset.js";
import { summerPhoto, waterline } from "../../shared/together/reach.js";
import { BEAMS, HALF, WIDTH } from "./bridge/model.js";

const { sin, cos, min, max, PI } = Math;
const sun = "#ffda8b", cream = "#fff2cc", moss = "#98ebcb";

export function night(c, w, h, dice = random(442)) {
  c.fillStyle = colors(c.createLinearGradient(0, 0, w * 0.3, h), [[0, "#111629"], [0.47, "#21364a"], [0.89, "#14172f"], [1, "#0b1425"]]);
  c.fillRect(0, 0, w, h);
  glow(c, w * 0.24, h * 0.4, w * 0.56, "#b36b4557", "#73362500", h * 0.48);
  for (let i = 0; i < 731; i++) {
    const x = w * dice(), y = h * dice(), r = 0.2 + 1.21 * dice() ** 3;
    oval(c, x, y, r, r, ["#ffffe594", "#fff3c965", "#e7f2ff9f"][i % 3]);
    if (i % 112 === 0) spark(c, x, y, 4.5, sun);
  }
  tooth(c, w, h, 0.063);
}

function notebook(c, x, y, w, h, paper, turn) {
  c.translate(x, y);
  c.rotate(turn);
  c.shadowBlur = 20;
  c.shadowOffsetY = 12;
  c.shadowColor = "#02021aba";
  box(c, -w / 2 - 9, -h / 2 - 9, w + 18, h + 18, 3, paper);
  c.shadowColor = "transparent";
  c.translate(-w / 2, -h / 2);
}

function ring(c, x, y, size, reveal, ink) {
  if (reveal <= 0) return;
  c.save();
  c.translate(x, y);
  c.rotate(-0.2);
  c.lineWidth = 3.2;
  for (let j = 0; j < 2; j++) {
    c.globalAlpha *= j ? 0.48 : 1;
    c.strokeStyle = ink;
    c.beginPath();
    c.ellipse(j * 3, j * 2, size * 1.42, size, 0, 1, 1 + tau * reveal);
    c.stroke();
  }
  c.restore();
}

let photo;
function photograph(c, width, height, zoom, discovery) {
  photo ??= summerPhoto();
  const geo = waterline(photo.width, photo.height);
  const focus = geo.tide / photo.height;
  const unit = min(width, height * photo.width / photo.height);
  const tilt = mix(1, isCalm ? 1.32 : 1.87, zoom);
  const k = tilt * max(width / photo.width, height / photo.height);
  const y = mix(height * 0.5, height * 0.485, zoom) - mix(photo.height * 0.5, geo.tide, zoom) * k;
  const x = (width - photo.width * k) * 0.5;
  c.save();
  c.beginPath();
  c.rect(0, 0, width, height);
  c.clip();
  c.drawImage(photo, x, y, photo.width * k, photo.height * k);
  if (discovery > 0) {
    const cy = y + focus * photo.height * k;
    const px = x + (geo.left - 38) * k;
    glow(c, px, cy, unit * 0.14, "#ffd36765", "#ffae6700", unit * 0.06);
    ring(c, px, cy, unit * 0.052, discovery, cream);
  }
  c.restore();
}

export function evidence({ c, w, h, tall, cache }, s, de) {
  cache("night", (g) => night(g, w, h));
  const mid = w * 0.5;
  const width = min(w * 0.85, h * 0.985), height = width * 0.55;
  const y = h * (tall ? 0.407 : 0.418);
  letter(c, de ? "Letzten Sommer" : "Last summer", mid, h * 0.088, tall ? 55 : 44, cream, w * 0.88);
  c.save();
  notebook(c, mid, y, width, height, "#ffeccc", -0.035 * (1 - s.zoom));
  photograph(c, width, height, s.zoom, s.circle);
  c.restore();
  if (s.known) {
    c.save();
    c.globalAlpha *= s.known;
    letter(c, de ? "„Bis hierher.“" : "“It came up to here.”", mid, h * 0.748, tall ? 47 : 40, sun, w * 0.881);
    c.restore();
  }
}

// A scaled elevation from the very same list used to make the timber
// bridge in 3D. A photo alone can't give a survey height in metres.
function elevation(c, width, height, reveal, zoom, de) {
  c.save();
  c.beginPath();
  c.rect(0, 0, width, height);
  c.clip();
  const d = random(368);
  const sky = colors(c.createLinearGradient(0, 0, width * 0.64, height), [[0, "#e5d3b2"], [0.4, "#fff3cf"], [1, "#ecdbac"]]);
  c.fillStyle = sky;
  c.fillRect(0, 0, width, height);
  const u = width / 554;
  c.scale(u, u);
  const w = width / u, h = height / u;
  const left = 72, right = w - left, middle = w * 0.5;
  const k = (right - left) / (HALF * 2);
  const y = h * 0.43;
  const tide = h * 0.729;
  for (let i = 0; i < w; i += 13) line(c, [i, 0, i, h], "#31506422", 0.68);
  for (let i = 0; i < h; i += 13) line(c, [0, i, w, i], "#31506422", 0.68);
  const ink = "#274055";
  for (const dir of [-1, 1]) {
    const x = dir < 0 ? left : right;
    const px = (offset) => x + dir * offset;
    plane(c, [px(75), y + 1, px(3), y + 5, px(-2), y + 18, px(7), y + 21, px(2), y + 37, px(-14), y + 54, px(-22), y + 87, px(-34), h, px(75), h], "#a89478ab");
    for (let j = 0; j < 68; j++) {
      const fx = px(d() * 75), fy = y + d() * (h - y - 10) + 10;
      line(c, [fx, fy, fx - dir * d() * 18, fy + d() * 22], "#5c535444", 0.9 + d() * 1.4);
    }
    const edge = [px(69), y + 1, px(3), y + 5, px(-2), y + 18, px(7), y + 21, px(2), y + 37, px(-14), y + 54, px(-22), y + 87, px(-34), h];
    line(c, edge, ink, 2.8);
    line(c, [x, 21, x, y - 6], "#263c4b95", 1.25);
    line(c, [x, 34, middle + dir * 62, 34], ink, 1.9);
    plane(c, [x, 34, px(-16), 29, px(-16), 39], ink);
  }
  letter(c, 2 * HALF + " m", middle, 34, 28, ink, 96, sans);
  const breadth = (de ? "Breite " : "Width ") + (2 * WIDTH).toFixed(2).replace(".", de ? "," : ".") + " m";
  letter(c, breadth, middle, 72, 22, ink, 201, sans);
  for (const { a, b, wide } of BEAMS) {
    if (a[2] < -0.01 && b[2] < -0.01) continue;
    const x1 = middle + a[0] * k, x2 = middle + b[0] * k;
    const y1 = y - a[1] * k, y2 = y - b[1] * k;
    line(c, [x1, y1, x2, y2], ink, 0.63 + wide * k);
  }
  for (let i = 0; i < 123; i++) {
    const x = 90 + d() * (w - 195), y = h * (0.926 + d() * 0.09);
    line(c, [x, y, x + d() * 44, y + 2 * d()], "#176275ac", 0.67 + d() * 2);
  }
  if (reveal) {
    c.save();
    const length = (w - 56) * reveal;
    c.setLineDash([12, 4]);
    line(c, [28, tide, 28 + length, tide], "#a13f2e", 4);
    c.setLineDash([]);
    if (reveal < 1) {
      const tip = 28 + length;
      line(c, [tip + 15, tide - 16, tip + 137, tide - 144], "#bf542c", 16);
      line(c, [tip + 16, tide - 20, tip + 138, tide - 148], "#f4a755", 6);
      plane(c, [tip, tide, tip + 10, tide - 22, tip + 22, tide - 10], "#cb986a");
      plane(c, [tip, tide, tip + 3, tide - 8, tip + 8, tide - 3], "#1d2234");
    }
    c.globalAlpha *= smooth((reveal - 0.66) * 3);
    const label = de ? "Hochwasser" : "High water";
    letter(c, label, middle, tide + 27, 24, "#973a2b", 186, sans);
    c.restore();
  }
  ring(c, left - 11, tide, 27, zoom, "#af4329");
  c.restore();
}

export function compare({ c, w, h, tall, cache }, s, de) {
  cache("paper", (g) => night(g, w, h));
  const width = min(w * (tall ? 0.812 : 0.427), h * (tall ? 0.408 : 0.84));
  const height = width * 0.564;
  const mid = w / 2, dy = height / 2;
  const heading = s.accept ? de ? "Nora prüft Fassung 2" : "Nora checks version 2"
    : de ? "Öffentlicher Änderungsvorschlag" : "Public change proposal";
  letter(c, heading, mid, h * (tall ? 0.077 : 0.095), tall ? 47 : 46, s.accept ? moss : cream, w * 0.884);
  const source = de ? "Foto vom Ufer" : "Photo of the bank";
  const position = (i) => [
    mid + (tall ? 0 : (i - 0.5) * w * 0.48),
    h * (tall ? (i ? 0.615 : 0.29) : 0.457),
  ];
  for (let i = 0; i < 2; i++) {
    const [x, y] = position(i);
    const v = i && s.draw === 1 ? 1 : 0;
    const label = i || s.first ? (de ? "Fassung " : "Version ") + (v + 1) + "  ·  " + s.versions[v].slice(0, 7) : source;
    const opacity = i ? s.proposal : s.reference;
    if (!opacity) continue;
    c.save();
    c.globalAlpha *= opacity;
    const place = !isCalm ? x + 37 * (1 - opacity) * (i ? 1 : -1) : x;
    letter(c, label, place, y - dy - (tall ? 49 : 42), tall ? 36 : 29, v ? moss : sun, width, i || s.first ? mono : sans);
    notebook(c, place, y, width, height, "#ffefd2", 0);
    if (!i && !s.first) photograph(c, width, height, s.photo, s.match);
    else elevation(c, width, height, i ? s.draw : 0, i ? s.look * (1 - s.draw) : s.first, de);
    c.restore();
  }
  if (s.look || s.accept) {
    c.save();
    c.globalAlpha *= s.accept || s.look;
    const line = s.accept ? de ? "Ansicht   ·   Maße   ·   Hochwasserlinie" : "Elevation   ·   Dimensions   ·   Flood line"
      : s.match ? de ? "Die Hochwasserlinie" : "The high-water mark" : de ? "Was fehlt?" : "What’s missing?";
    letter(c, line, mid, h * (tall ? 0.782 : 0.747), tall ? 36 : 35, s.accept ? moss : cream, w * 0.91, sans);
    c.restore();
  }
}

// Ten separate pages can all refer to the same underlying job.
function recommendation(c, x, y, unit, index) {
  c.save();
  c.translate(x, y);
  c.rotate((index % 2 ? -0.07 : 0.045) + 0.027 * sin(13 * index));
  c.scale(unit, unit);
  c.shadowColor = "#1e111e97";
  c.shadowBlur = 12;
  c.shadowOffsetY = 6;
  box(c, -31, -42, 62, 84, 3, "#f7e6bf");
  c.shadowColor = "transparent";
  const shape = [];
  for (let i = 0; i < 10; i++) {
    const a = i * PI / 5 - PI / 2;
    const r = i % 2 ? 8 : 18;
    shape.push(cos(a) * r, sin(a) * r - 14);
  }
  plane(c, shape, "#b26a23");
  line(c, [-20, 12, 21, 12], "#7b5946", 2);
  line(c, [-20, 19, 9 + sin(index * 9) * 7, 19], "#7b5946", 2);
  line(c, [-20, 26, 19, 26], "#7b5946", 2);
  c.restore();
}
export function testimony({ c, w, h, tall, cache }, s, de) {
  cache("night", (g) => night(g, w, h));
  const mid = w / 2, dx = min(w * 0.239, 322);
  const u = min(h / 872, w / 821);
  const title = de ? "Wessen Urteil wiegt mehr?" : "Whose judgement carries more weight?";
  letter(c, title, mid, h * 0.113, tall ? 55 : 47, cream, w * 0.891);
  const row = h * 0.317;
  const bottom = h * 0.569;
  const origin = mid - dx;
  const spacing = min(dx * 0.39, 93 * u);
  for (let i = 0; i < 10; i++) {
    const x = origin + (i % 5 - 2) * spacing;
    const y = row + (i < 5 ? -1 : 1) * 47 * u;
    const amount = smooth(s.ten * 1.65 - i * 0.069);
    if (!amount) continue;
    c.save();
    c.globalAlpha *= amount;
    if (s.same) {
      c.save();
      c.globalAlpha *= s.same;
      arc(c, x, y, x + (x - origin) * 0.17, bottom - 0.062 * h, origin, bottom, "#ffcf8480", 2.2);
      c.restore();
    }
    c.restore();
  }
  for (let i = 0; i < 10; i++) {
    const x = origin + (i % 5 - 2) * spacing;
    const y = row + (i < 5 ? -1 : 1) * 47 * u;
    const amount = smooth(s.ten * 1.65 - i * 0.069);
    if (!amount) continue;
    c.save();
    c.globalAlpha *= amount;
    recommendation(c, x, y + (isCalm ? 0 : (1 - amount) * 38 * u), u, i);
    c.restore();
  }
  if (s.same) {
    c.save();
    c.globalAlpha *= s.same;
    glow(c, origin, bottom, 105 * u, "#ffa33d47");
    spark(c, origin, bottom, 19 * u, sun);
    letter(c, de ? "Ein Auftrag" : "One job", origin, h * 0.652, tall ? 39 : 33, sun, dx * 1.74, sans);
    c.restore();
  }
  if (s.detail) {
    const place = mid + dx;
    c.save();
    c.globalAlpha *= s.detail;
    const cap = min(dx * 1.79, 453 * u);
    c.save();
    notebook(c, place, row + 12 * u, cap, 203 * u, "#ffedc7", 0.043 * s.detail);
    elevation(c, cap, 203 * u, 1, 0, de);
    c.restore();
    arc(c, place, row + 130 * u, place - 14 * u, bottom - 46 * u, place, bottom, moss, 2.4);
    glow(c, place, bottom, 99 * u, "#c2ffe552");
    spark(c, place, bottom, 18 * u, moss);
    letter(c, de ? "Selbst geprüft" : "First-hand review", place, h * 0.652, tall ? 39 : 33, moss, dx * 1.79, sans);
    c.restore();
  }
  if (s.limit) {
    c.save();
    c.globalAlpha *= s.limit;
    letter(c, de ? "Wer hat was gesehen?" : "Who actually saw the work?", mid, h * 0.753, tall ? 44 : 39, cream, w * 0.91);
    c.restore();
  }
}
