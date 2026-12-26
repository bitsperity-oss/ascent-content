// An illustrated insert. Its clock, reduced motion and composition follow
// the film; it owns no timer or input layer. offscreen sections are rebuilt
// on rotation and dropped with the shot, important on a small phone.
import { clamp, isCalm, smooth, mix } from "./film.js";
export { clamp, isCalm, smooth, mix };

export function random(seed = 3711) {
  return () => {
    seed |= 0;
    seed = seed + 0x6d2b79f5 | 0;
    let x = Math.imul(seed ^ seed >>> 15, 1 | seed);
    x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x;
    return ((x ^ x >>> 14) >>> 0) / 4294967296;
  };
}

export const tau = Math.PI * 2;
export function colors(g, stops) {
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}
export function line(c, points, ink, width = 1, fill = false) {
  c.beginPath();
  for (let i = 0; i < points.length; i += 2) {
    if (i) c.lineTo(points[i], points[i + 1]);
    else c.moveTo(points[i], points[i + 1]);
  }
  if (fill) {
    c.closePath();
    c.fillStyle = ink;
    c.fill();
  } else {
    c.lineWidth = width;
    c.strokeStyle = ink;
    c.stroke();
  }
}
export const plane = (c, points, ink) => line(c, points, ink, 0, true);
export function oval(c, x, y, w, h, color, angle = 0) {
  c.beginPath();
  c.ellipse(x, y, w, h, angle, 0, tau);
  c.fillStyle = color;
  c.fill();
}
export function glow(c, x, y, radius, from, to = "transparent", height = radius) {
  c.save();
  c.translate(x, y);
  c.scale(1, height / radius);
  c.fillStyle = colors(c.createRadialGradient(0, 0, 0, 0, 0, radius), [[0, from], [1, to]]);
  c.fillRect(-radius, -radius, 2 * radius, 2 * radius);
  c.restore();
}
export function spark(c, x, y, size, color = "#ffda88") {
  c.save();
  c.translate(x, y);
  c.scale(size, size);
  c.fillStyle = color;
  c.beginPath();
  c.moveTo(0, -1.32);
  for (let i = 0; i < 4; i++) {
    c.quadraticCurveTo(0.06, -0.07, i % 2 ? 1.32 : 1, 0);
    c.rotate(Math.PI / 2);
  }
  c.fill();
  c.restore();
}

// Stipple laid down once with the wash. Its grain stays attached to the paper.
export function tooth(c, w, h, strength = 0.06) {
  const size = 173;
  const tile = document.createElement("canvas");
  tile.width = tile.height = size;
  const ctx = tile.getContext("2d");
  const dotted = ctx.createImageData(size, size);
  const dice = random(794);
  for (let i = 0; i < dotted.data.length; i += 4) {
    dotted.data[i] = dotted.data[i + 1] = dotted.data[i + 2] = dice() < 0.5 ? 255 : 0;
    dotted.data[i + 3] = 255 * dice() * strength;
  }
  ctx.putImageData(dotted, 0, 0);
  c.fillStyle = c.createPattern(tile, "repeat");
  c.fillRect(0, 0, w, h);
}

export function print(film, name, draw, opacity = 0) {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.className = "together-print";
  canvas.dataset.print = name;
  canvas.style.opacity = opacity;
  const c = canvas.getContext("2d");
  const pages = new Map();
  const since = film.time;
  let unit, w, h, scale, last;
  function fit() {
    unit = Math.min(film.W, film.H) / 800;
    w = film.W / unit;
    h = film.H / unit;
    scale = unit * Math.min(film.ratio ?? 1, 2, Math.sqrt(2700000 / (film.W * film.H)));
    const width = Math.round(w * scale), height = Math.round(h * scale);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      pages.clear();
    }
  }
  function cache(key, paint, margin = 0, magnification = 1) {
    const density = Math.min(scale * magnification, Math.sqrt(4200000 / (w * h)));
    if (!pages.has(key)) {
      const frame = document.createElement("canvas");
      frame.width = Math.ceil((w + 2 * margin) * density);
      frame.height = Math.ceil((h + 2 * margin) * density);
      const g = frame.getContext("2d");
      g.lineJoin = g.lineCap = "round";
      g.setTransform(density, 0, 0, density, margin * density, margin * density);
      paint(g);
      pages.set(key, frame);
    }
    const frame = pages.get(key);
    c.drawImage(frame, -margin, -margin, frame.width / density, frame.height / density);
  }
  function paint() {
    fit();
    const t = film.time - since;
    if (last === t && pages.size && film.paused) return;
    last = t;
    c.save();
    c.setTransform(scale, 0, 0, scale, 0, 0);
    c.clearRect(0, 0, w + 1, h + 1);
    c.lineJoin = c.lineCap = "round";
    draw({ c, w, h, t, cache, unit, tall: w < 0.95 * h });
    c.restore();
  }
  fit();
  document.body.append(canvas);
  film.layers.add(paint);
  const shot = {
    paint,
    get size() { return { w, h, unit }; },
    opacity(value) { canvas.style.opacity = clamp(value); },
    fade(to, seconds = 0.8) {
      const from = Number(canvas.style.opacity);
      return film.during(seconds, (k) => shot.opacity(mix(from, to, smooth(k))));
    },
    remove() {
      film.layers.delete(paint);
      canvas.remove();
      canvas.width = canvas.height = 1;
      pages.clear();
    },
  };
  return shot;
}
