// Tomás’s sourdough boules. The scoring, bubbles and dusting are baked
// together once per illustration. Variant 0 is the loaf we follow home.
import { colors, glow, line, oval, random, tau, tooth } from "./print.js";

const { sin, cos } = Math;

function bake(c, variant) {
  const d = random(7401 + variant * 17);
  const a = 0.96 + d() * 0.06;
  const edge = new Path2D();
  for (let i = 0; i <= 138; i++) {
    const t = i / 138 * tau;
    const r = 0.99 + sin(t * 3) * 0.025 + cos(t * 8) * 0.011 + d() * 0.009;
    edge.lineTo(204 * r * cos(t), 135 * r * sin(t) * a);
  }
  edge.closePath();
  c.save();
  c.shadowBlur = 20;
  c.shadowColor = "#1a0909bf";
  c.shadowOffsetY = 16;
  c.fillStyle = "#512015";
  c.fill(edge);
  c.restore();
  c.save();
  c.clip(edge);
  c.fillStyle = colors(c.createRadialGradient(-52, -64, 18, 5, 0, 164), [
    [0, "#ffe1a0"], [0.31, "#eeb467"], [0.56, "#d6893d"], [0.81, "#b35926"], [1, "#632a1b"],
  ]);
  c.fillRect(-220, -145, 440, 290);
  for (let j = 0; j < 570; j++) {
    const x = d() * 413 - 206, y = d() * 280 - 140;
    const r = 2.2 + d() ** 2 * 18;
    oval(c, x, y, r, r * 0.69, d() < 0.5 ? "#74341711" : "#ffeab413", d() - 0.5);
  }
  for (let i = 0; i < 9800; i++) {
    const x = d() * 411 - 206, y = d() * 280 - 140;
    const r = 0.21 + d() ** 3 * 1.65;
    const dust = d() + 0.22 * sin(x * 0.06 + y * 0.033) - 0.12 * y / 140;
    oval(c, x, y, r, r * 0.84, dust > 0.68 ? "#fff0c27d" : dust > 0.33 ? "#ffcd8654" : "#5c251431");
  }
  // Three crescents where the crust opened in the oven.
  for (const [i, offset] of [-98, 0, 99].entries()) {
    c.save();
    c.translate(offset, i === 1 ? -5 : -1);
    c.rotate(0.45 + variant * 0.013 + 0.092 * i);
    c.scale(1, i === 1 ? 1 : 0.79);
    const slit = new Path2D();
    slit.moveTo(6, -105);
    slit.bezierCurveTo(-40, -57, -38, 63, 10, 102);
    for (let j = 0; j < 45; j++) {
      const t = j / 44;
      slit.lineTo(7 + 7 * sin(t * Math.PI) + 2.6 * (d() - 0.5), 102 - t * 207);
    }
    slit.closePath();
    c.lineWidth = 6;
    c.strokeStyle = "#f4bb72";
    c.stroke(slit);
    c.fillStyle = colors(c.createLinearGradient(-34, 0, 19, 0), [
      [0, "#9d481c"], [0.07, "#40170b"], [0.33, "#a44d21"], [0.67, "#cb7429"], [0.89, "#efae58"], [1, "#a9532e"],
    ]);
    c.fill(slit);
    c.clip(slit);
    for (let k = 0; k < 221; k++) {
      const x = d() * 50 - 33, y = d() * 192 - 96;
      const r = 0.6 + d() ** 2 * 4;
      oval(c, x, y, r, r * 0.73, "#ffdfa464", -0.5);
      oval(c, x - 1, y - 1.7, r, r * 0.78, "#56220c82", -0.5);
    }
    c.restore();
  }
  // Toasted oat flakes along the edge.
  for (let i = 0; i < 76; i++) {
    const t = d() * tau, a = d() * 3.2;
    const x = (160 + d() * 46) * cos(t), y = (101 + d() * 38) * sin(t);
    const w = 3 + d() * 5;
    oval(c, x, y + 1.9, w, 2.8, "#52250c86", a);
    oval(c, x - 1, y, w, 2.3, "#e5ba79", a);
    oval(c, x - 1, y - 0.4, w * 0.87, 0.8, "#f7e0b0", a);
  }
  c.fillStyle = colors(c.createLinearGradient(0, -135, 0, 130), [[0, "#ffe0a247"], [0.64, "#94361900"], [1, "#480e04a6"]]);
  c.fillRect(-220, -160, 440, 320);
  c.restore();
}

const tins = new Map();
/** width is the breadth of the crust, excluding its small contact shadow. */
export function loaf(c, x, y, width, tilt = 0, variant = 0) {
  const key = variant % 4;
  if (!tins.has(key)) {
    const tile = document.createElement("canvas");
    tile.width = 784;
    tile.height = 584;
    const ctx = tile.getContext("2d");
    ctx.translate(392, 292);
    ctx.scale(1.6, 1.6);
    bake(ctx, key);
    tins.set(key, tile);
  }
  c.save();
  c.translate(x, y);
  c.rotate(tilt);
  c.scale(width / 406, width / 406);
  c.drawImage(tins.get(key), -245, -182.5, 490, 365);
  c.restore();
}

export function plank(c, w, h) {
  const d = random(37);
  c.fillStyle = "#341b17";
  c.fillRect(0, 0, w, h);
  glow(c, w * 0.44, h * 0.28, 0.63 * w, "#b77041ee", "#341b17");
  c.save();
  for (let i = 0; i < 1400; i++) {
    const y = d() * h, slope = (d() - 0.5) * 0.019;
    const wave = d() * tau;
    const grain = [];
    for (let x = -46; x <= w + 62; x += 35) grain.push(x, y + Math.sin(x / 177 + wave) * (1.7 + 4 * sin(y * 0.07)) + x * slope);
    line(c, grain, i % 2 ? "#3f201923" : "#f1b99011", d() ** 3 * 3 + 0.32);
  }
  for (let y = h * 0.13; y < h; y += 180 + d() * 52) {
    line(c, [0, y, w, y + 3], "#1d121285", 3);
    line(c, [0, y + 2, w, y + 5], "#ffd5964c", 1.4);
  }
  c.restore();
  tooth(c, w, h, 0.11);
}

export function steam(c, x, y, size, seconds) {
  c.save();
  for (let i = 0; i < 5; i++) {
    const step = (i * 3.75 + seconds * 0.28) % 1;
    const r = size * (0.03 + step * 0.13);
    c.globalAlpha = 0.16 * sin(step * Math.PI);
    const px = x + sin(i * 5 + step * 4) * size * 0.25;
    glow(c, px, y - size * 0.45 * step, r, "#fffad7", "transparent", r * 2.82);
  }
  c.restore();
}
