// Both dials have the same scale. The outer track is the provider, the
// inner one Ida’s wallet. Compare the readings, never two track lengths.
import { colors, glow, isCalm, line, mix, oval, plane, random, smooth, spark, tau, tooth } from "../../shared/together/print.js";
import { letter, sans } from "../../shared/together/typeset.js";
import { bezel, gold, moss, paper, track } from "./bench.js";
import { provider, self, smoothPath, saved } from "./measure.js";

const { sin, cos, PI, min } = Math;
function enamel(c, w, h, tall, faces, r) {
  c.fillStyle = colors(c.createLinearGradient(0, 0, w * 0.21, h), [
    [0, "#102226"], [0.45, "#265257"], [1, "#101d26"]]);
  c.fillRect(0, 0, w, h);
  const draw = random(128);
  const mid = h * 0.43;
  // Fine guilloché lines under the enamel.
  for (let k = 0; k < 72; k++) {
    const points = [];
    for (let x = -4; x < w + 12; x += 8) {
      const t = x / w;
      points.push(x, mid + (k - 36) * 6 + 27 * cos(t * 37 + k * 0.09) + 32 * sin(t * 5 + k * 0.1));
    }
    line(c, points, k % 2 ? "#89d1aa23" : "#1017263b", draw() + 0.28);
  }
  for (const [x, y] of faces) {
    glow(c, x, y, r * 1.5, "#061423c7");
    bezel(c, x, y, r, 60, 4);
    for (const rad of [235, 169]) track(c, x, y, r * rad / 280, 0, 1, "#10262eeb", r * 0.054);
  }
  tooth(c, w, h, 0.047);
}

// The same window is reflected in both brass rims. Keep the two
// scales and their hands completely still while the values are read.
function reflection(c, x, y, r, angle, light) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  const a = r * 0.948;
  c.globalAlpha *= light;
  glow(c, a, 0, r * 0.257, "#fff2bc42");
  c.beginPath();
  c.arc(0, 0, r, 0, tau);
  c.arc(0, 0, r * 0.92, 0, tau, true);
  c.clip("evenodd");
  const span = r * 0.5;
  c.fillStyle = colors(c.createLinearGradient(0, -span, 0, span), [
    [0, "#ffce8400"], [0.33, "#ffcc7b41"], [0.45, "#ffefbad8"],
    [0.5, "#ffffedff"], [0.54, "#ffeca8b3"], [0.65, "#fcdcb148"], [1, "#efbf7600"]]);
  c.fillRect(0, -span, r, span * 2);
  c.restore();
}

export function twoClocks({ c, w, h, tall, cache, t = 0 }, s, de) {
  const cy = h * (tall ? 0.45 : 0.457);
  const r = min(w * (tall ? 0.228 : 0.172), h * (tall ? 0.147 : 0.212));
  const apart = tall ? w * 0.246 : min(w * 0.202, r * 1.52);
  const faces = [[w / 2 - apart, cy], [w / 2 + apart, cy]];
  cache("enamel", (g) => enamel(g, w, h, tall, faces, r));
  const now = isCalm ? 0 : t;
  const sun = sin(now * 0.38 + 0.2);
  glow(c, w * (0.32 + 0.27 * sun), cy - r * 1.24, r * 2.45, "#ceeeab14");
  const first = s.easy ? smoothPath : provider;
  const title = de ? "BEISPIEL   ·   84.000 SATS BEIM EMPFÄNGER" : "EXAMPLE   ·   84,000 SATS RECEIVED";
  letter(c, title, w / 2, h * (tall ? 0.11 : 0.061), tall ? 27 : 21, paper, w * 0.89, sans);
  const route = s.easy ? de ? "Anbieter bereit" : "Provider ready" : de ? "Anbieter ruft an" : "Provider calls";
  const direct = de ? "Eigene Wallet" : "Own wallet";
  const mark = (x, y, q, j) => {
    if (j) oval(c, x, y, q, q, moss);
    else plane(c, [x, y - q, x + q, y, x, y + q, x - q, y], gold);
  };
  if (s.a) {
    const y = h * (tall ? 0.177 : 0.129), gap = min(w * 0.05, 54);
    const x = w / 2, max = w * 0.377;
    c.save();
    c.globalAlpha *= s.a;
    letter(c, route, x - gap, y, tall ? 33 : 25, gold, max, sans, "right");
    mark(x - gap + 20, y, tall ? 10 : 8, false);
    letter(c, direct, x + gap, y, tall ? 33 : 25, moss, max, sans, "left");
    mark(x + gap - 20, y, tall ? 8.3 : 6.7, true);
    c.restore();
  }
  for (const [i, [x, y]] of faces.entries()) {
    const angle = -2.02 + 0.47 * sin(now * 0.48 - i * 0.27) - 0.23 * i;
    reflection(c, x, y, r, angle, 0.79 + sun * 0.18);
    reflection(c, x, y, r, angle + PI, 0.45 - sun * 0.15);
    const k = i ? "active" : "elapsed";
    const seen = s[k];
    const name = i ? de ? "Idas eigener Aufwand" : "Ida’s own time" : de ? "Bis zum Empfang" : "Until receipt";
    const size = r / 280;
    c.save();
    c.globalAlpha *= 0.31 + 0.69 * smooth(seen * 4);
    letter(c, name, x, y - r - (tall ? 64 : 34), tall ? 36 : 28, paper, 1.88 * apart);
    c.restore();
    // Two tracks and two readings, one per route.
    for (let j = 0; j < 2; j++) {
      const tint = j ? moss : gold;
      const visible = j ? s.own : s.a;
      if (!seen || !visible) continue;
      const rad = size * (j ? 169 : 235);
      const value = j ? self[k] : mix(first[k], provider[k], 1 - s.changed);
      const minutes = value * smooth(seen) * smooth(visible);
      const angle = minutes / 60 * tau - PI / 2;
      c.save();
      c.globalAlpha *= smooth(seen * 3) * smooth(visible * 3);
      c.lineCap = "round";
      track(c, x, y, rad, 0, minutes / 60, tint, 12 * size);
      const px = x + rad * cos(angle), py = y + rad * sin(angle);
      glow(c, px, py, 26 * size, j ? "#88ffbebe" : "#fcc565c1");
      spark(c, px, py, 8.6 * size, paper);
      mark(x - size * 109, y + (j ? 51 : -51) * size, 12 * size, j);
      letter(c, String(Math.round(minutes)) + " min", x + size * 17, y + (j ? 51 : -51) * size, 56 * size, tint, r * 0.73, sans, "center", 570);
      c.restore();
    }
    line(c, [x - r * 0.36, y, x + r * 0.36, y], "#fae5a165", 1.3);
  }
  if (s.delta) {
    const note = (s.easy ? de ? "Anbieter spart Ida 2 Minuten" : "Provider saves Ida 2 minutes"
      : de ? "Ida gewinnt " + saved + " Minuten" : "Ida gets " + saved + " minutes back");
    c.save();
    c.globalAlpha *= s.delta;
    c.shadowColor = "#0e1c2a";
    c.shadowBlur = 12;
    letter(c, note, w / 2, h * (tall ? 0.67 : 0.747), tall ? 50 : 38, s.easy ? gold : moss, w * 0.815);
    c.restore();
  }
}
