// The lines of a palm, drawn where the hand lies flat: x from -0.7 to 0.9, y from -0.3 to 2.2, in tenths of a metre.
// They are soft folds and no strokes: each is drawn wide and faint, and once more thin.
import * as THREE from "three";

const SIZE = 1024;
const X = (x) => ((x + 0.7) / 1.6) * SIZE;
const Y = (y) => (1 - (y + 0.3) / 2.5) * SIZE;

export function palmMap() {
  const canvas = Object.assign(document.createElement("canvas"), { width: SIZE, height: SIZE });
  const c = canvas.getContext("2d");
  c.fillStyle = "#000";
  c.fillRect(0, 0, SIZE, SIZE);
  c.fillStyle = "#fff";
  c.globalCompositeOperation = "lighter";
  /** A fold along a curve, which swells and runs out at both ends. */
  const fold = ([a, b, d, e], wide, deep) => {
    const steps = 160;
    for (const [w, much] of [[wide * 2.6, 0.022], [wide * 1.3, 0.05], [wide * 0.6, 0.1]]) for (let i = 0; i <= steps; i++) {
      const t = i / steps, u = 1 - t;
      const [x, y] = [0, 1].map((k) => a[k] * u ** 3 + 3 * b[k] * u * u * t + 3 * d[k] * u * t * t + e[k] * t ** 3);
      const swell = Math.sin(Math.PI * t) ** 0.6;
      c.globalAlpha = Math.min(1, deep * much * swell);
      c.beginPath();
      c.ellipse(X(x), Y(y), w * (0.45 + 0.55 * swell), w * 0.64 * (0.45 + 0.55 * swell), 0, 0, 7);
      c.fill();
    }
  };
  fold([[0.31, 0.72], [0.04, 0.71], [-0.07, 0.38], [0.06, 0.08]], 6, 1);
  fold([[0.3, 0.7], [0.12, 0.64], [-0.1, 0.61], [-0.31, 0.38]], 5, 0.85);
  fold([[-0.46, 0.6], [-0.22, 0.56], [-0.02, 0.66], [0.06, 0.81]], 5, 0.9);
  fold([[-0.03, 0.16], [-0.07, 0.3], [-0.03, 0.5], [-0.05, 0.7]], 4, 0.3);
  fold([[-0.24, 0], [-0.1, -0.045], [0.08, -0.045], [0.24, 0.02]], 5, 0.7);
  fold([[-0.2, -0.05], [-0.07, -0.09], [0.08, -0.09], [0.2, -0.045]], 4, 0.4);
  fold([[0.34, 0.68], [0.37, 0.61], [0.42, 0.56], [0.49, 0.53]], 4, 0.5);
  fold([[0.52, 0.91], [0.56, 0.86], [0.61, 0.82], [0.67, 0.8]], 4, 0.6);
  // The folds of the fingers, on every joint one and a fainter one beside it.
  const fingers = [[[0.21, 0.98, 0.1], [0.19, 1.33, 0.085], [0.17, 1.575, 0.075]], [[0, 1, 0.1], [-0.06, 1.38, 0.088], [-0.09, 1.64, 0.078]], [[-0.21, 0.93, 0.095], [-0.3, 1.26, 0.082], [-0.37, 1.51, 0.072]], [[-0.41, 0.82, 0.085], [-0.47, 1.07, 0.07], [-0.53, 1.26, 0.062]]];
  const from = [[0.21, 0.89], [0, 0.92], [-0.19, 0.84], [-0.38, 0.74]], lean = [0.06, 0.02, -0.12, -0.2];
  fingers.forEach((finger, f) => finger.forEach(([x0, y0, w0], i) => {
    const [x, y, w] = [from[f][0] + (x0 - from[f][0]) * 1.17, from[f][1] + (y0 - from[f][1]) * 1.17, w0 * 0.86];
    for (const [up, deep] of i === 1 ? [[0.012, 0.55], [-0.016, 0.32]] : [[0, 0.5]]) {
      const tilt = lean[f] * w;
      fold([[x - w, y + up - tilt], [x - w * 0.4, y + up - 0.016], [x + w * 0.4, y + up - 0.016], [x + w, y + up + tilt]], 4, deep);
    }
  }));
  const map = new THREE.CanvasTexture(canvas);
  map.anisotropy = 8;
  return map;
}
