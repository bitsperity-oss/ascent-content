// A field sketch from the river. Main current from left to right.
// Two families of paths: passing the boulder and recirculating in its lee.
// The gold leaf slips from one into the other. This illustrates one
// observation, it is not a prediction of the river's velocity field.
import { colors, glow, isCalm, line, oval, plane, random, smooth, spark, tau, tooth } from "../../shared/together/print.js";
import { arc } from "../../shared/together/typeset.js";

const { sin, cos, exp, PI, min, max } = Math;

function rock(c, x, y, r, ratio, turn, d, big = false) {
  const shape = [];
  const count = big ? 25 : 11;
  for (let i = 0; i < count; i++) {
    const a = i * tau / count;
    const k = 0.9 + d() * 0.22;
    shape.push(cos(a) * r * k, sin(a) * r * k);
  }
  c.save();
  c.translate(x, y);
  c.rotate(turn);
  c.scale(1, ratio);
  const dark = big ? "#132c31" : "#11292d7a";
  const tint = big ? ["#b2baa1", "#70867e", "#344e50"] : d() < 0.28 ?
    ["#c98958", "#946648", "#542f2a"] : ["#79a091", "#4d7168", "#21484c"];
  if (big) {
    c.save();
    c.translate(0.13 * r, 0.135 * r);
    c.shadowColor = dark;
    c.shadowBlur = 22;
    plane(c, shape, "#05242fbf");
    c.restore();
  } else oval(c, 0.21 * r, 0.22 * r, 1.07 * r, r, dark);
  plane(c, shape, colors(c.createLinearGradient(-r * 0.7, -r, r * 0.6, r * 0.72), [[0, tint[0]], [0.63, tint[1]], [1, tint[2]]]));
  line(c, shape.slice(count + 1 - (count + 1) % 2, count * 2 - 4), "#fff0a37a", big ? 2.4 : 0.72);
  for (let i = 0; i < (big ? 42 : 5); i++) {
    const start = 2 * Math.floor(d() * (count - 3));
    plane(c, [r * (d() - 0.5), r * (d() - 0.5), ...shape.slice(start, start + 6)], i % 2 ? "#17263217" : "#f2e7b80f");
  }
  if (big) {
    for (let i = 0; i < 3250; i++) {
      const a = d() * tau, dist = r * 0.93 * Math.sqrt(d());
      const px = dist * cos(a), py = dist * sin(a);
      oval(c, px, py, 0.35 + d() ** 3 * 3, 0.45 + d(), i % 2 ? "#e1ddaa45" : "#1d384448", d() - 0.17);
    }
    for (let i = 0; i < 7; i++) {
      const px = (d() - 0.75) * r;
      const py = (d() * 0.63 - 0.62) * r;
      arc(c, px, py, px + 9 * d(), py + 16 * d(), px + r * d(), py + r * 0.76 * d(), "#102b3579", 1.8);
    }
    // A cushion of sunlit moss.
    for (let i = 0; i < 480; i++) {
      const a = PI * (0.9 + d() * 0.8), dist = r * (0.84 + d() * 0.22 - 0.18 * cos(11 * a) ** 2);
      const px = dist * cos(a), py = dist * sin(a);
      const long = d() ** 2 * 4.7;
      oval(c, px, py, 1.4 + long * 0.59, 2.1 + long, i % 3 ? "#34462ae1" : "#7f8e36df", a);
      line(c, [px, py, px - 2, py - long - 2.1], i % 4 ? "#b9be50bb" : "#fdde86d5", 1.53);
    }
  }
  c.restore();
}
function leaf(c, x, y, angle, r, autumn) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.scale(r / 50, r / 50);
  oval(c, 6, 8, 41, 22, "#0016209e", -0.07);
  const half = (up, tint) => {
    const edge = [-37, 0];
    for (let i = 0; i < 27; i++) {
      const k = i / 27;
      edge.push(-37 + 89 * k, up * (2 + 23 * sin(PI * k ** 0.8) ** 0.8 + (i % 2) * 2));
    }
    edge.push(52, -1);
    plane(c, edge, tint);
    for (let i = 0; i < 8; i++) {
      const px = -35 + i * 8.67;
      const k = sin(PI * (i + 1) / 9);
      arc(c, px, 0, px + 14, -up, px + 13, up * (k * 18 + 1), "#772d125b", 1.3);
      arc(c, px, 0, px + 12, 0, px + 12, up * k * 18, "#ffefa574", 0.79);
    }
  };
  half(1, autumn ? "#ec8412" : "#869d32");
  half(-1, autumn ? "#ffcc41" : "#b9c93e");
  arc(c, -62, -7, -38, 4, 50, -1, autumn ? "#fff6ae" : "#cad984", 1.91);
  oval(c, -12, 10, 4.3, 3.53, "#ffd984");
  oval(c, -13.1, 8.9, 1.65, 1.41, "#fffce7");
  c.restore();
}

function below(c, w, h, x, y, r) {
  const d = random(712);
  c.fillStyle = "#183e44";
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < 470; i++) {
    const px = d() * w, py = d() * h;
    rock(c, px, py, (0.038 + 0.28 * d() ** 3) * r, 0.64 + d() * 0.39, d() * PI, d);
  }
  const water = colors(c.createLinearGradient(0, 0, w * 0.35, h), [
    [0, "#0b2936f0"], [0.44, "#1e7075b2"], [0.75, "#135665d5"], [1, "#0d3445f5"]]);
  c.fillStyle = water;
  c.fillRect(0, 0, w, h);
  const glowY = y - r * 0.99;
  glow(c, x + r * 2.6, glowY, r * 4.6, "#e7f39247");
  for (let i = 0; i < 430; i++) {
    const px = x - r * 2.3 + d() * (w - x + 3 * r);
    const py = glowY + r * ((d() + d() - 1) * 1.91 + 0.56 * sin(px / 174));
    const a = d() * 26;
    arc(c, px - a, py, px, py - 4 * d(), px + a * 0.68, py + 2.7 * d(), "#dbf7ae29", 0.25 + 2.35 * d());
  }
  glow(c, x + 1.2 * r, y, r * 2.39, "#07252f8a", "#07233000", r * 1.1);
  tooth(c, w, h, 0.08);
}

export function drift(u) {
  // Main current enters at the crown of the turning path. Clockwise
  // circulation reverses the x velocity along its lower half.
  if (u < 0.34) {
    const k = u / 0.34;
    return [-2.9 + k * 5.32, -0.75 - 0.64 * sin(k * PI) ** 2, 0.13 - sin(2 * PI * k) * 0.31];
  }
  const a = (u - 0.34) / 0.66 * PI * 1.53;
  return [2.42 + 0.95 * sin(a), -0.75 * cos(a), a + 0.13];
}

export function river({ c, w, h, cache, t }, s) {
  const x = w * 0.313, y = 0.442 * h;
  const r = min(0.116 * w, 0.184 * h);
  const clock = isCalm ? 1.26 : t;
  const d = random(54);
  cache("gravel", (g) => below(g, w, h, x, y, r));
  // Streaks part at the nose of the rock, then reunite.
  for (let i = 0; i < 235; i++) {
    const height = d() * h;
    const px = (d() + clock * (0.057 + 0.093 * d())) % 1 * (w + 190) - 190;
    const width = (0.115 + d()) * r;
    const turn = (q) => {
      const along = (q - x) / r;
      const across = (height - y) / r;
      const bypass = across > 0 ? 1 : -1;
      const thick = (0.68 + 0.54 * exp(-0.74 * across ** 2)) * exp(-0.32 * (along - 0.24) ** 2);
      const wake = 0.82 * exp(-0.61 * (along - 2.64) ** 2 - 0.94 * across ** 2);
      return height + r * (bypass * (thick + wake) + 0.042 * sin(along * 2 + i * 4 + clock));
    };
    const f = turn(px), m = turn(px + width * 0.5), end = turn(px + width);
    if (i % 27 === 0) {
      leaf(c, px + width, end, -0.6 + sin(clock * 2 + i) * 0.5, 0.133 * r, false);
    } else {
      arc(c, px, f, px + width * 0.5, m * 2 - (f + end) / 2, px + width, end, i % 4 ? "#b3ffd841" : "#0844536f", i % 4 ? d() * 1.55 + 0.52 : 2.65);
      if (i % 11 === 0) oval(c, px + width, end, 2.73, 1.19, "#e5fff19c");
    }
  }
  const cx = x + r * 2.42;
  for (let i = 0; i < 90; i++) {
    const k = 0.18 + d() * 0.97;
    const a = clock * (0.58 + 0.21 * d()) / k + tau * d();
    const length = 0.05 + 0.84 * d();
    const px = (v) => cx + r * 0.95 * k * cos(v);
    const py = (v) => y + r * 0.75 * k * sin(v);
    const blue = i % 4 ? "#ccffe560" : "#03374499";
    const trace = [];
    for (let j = 0; j <= 10; j++) {
      const v = a - length * (1 - 0.1 * j);
      trace.push(px(v) + r * 0.062 * sin(3 * v + k) + r * 0.015 * cos(i + v * 9),
        py(v) + r * 0.037 * cos(v * 4 + 0.34 * clock));
    }
    line(c, trace, blue, i % 4 ? 1.32 : 2.67);
    if (i % 3 === 0) oval(c, px(a), py(a), 1.8, 2.28, "#ffffdf73", a);
  }
  cache("rock", (g) => rock(g, x, y, r, 0.88, -0.18, random(476), true));
  for (let i = 0; i < 150; i++) {
    const a = PI * (0.34 + 1.36 * d() + 0.035 * sin(clock * 1.3));
    const q = 1.08 + 0.12 * d();
    const shimmer = 0.52 + 0.38 * sin(clock * 3.3 + i);
    oval(c, x + q * r * cos(a), y + q * r * 0.87 * sin(a), d() * 2.3 + 0.8, 1 + d() * 5, "rgba(228,255,248," + shimmer + ")", a - 0.16);
  }
  // In the foreground, unambiguous flow in the other direction.
  for (let i = 0; i < 3; i++) {
    const u = (0.157 + 0.344 * i + 0.133 * clock) % 1;
    const px = u * (w + 130) - 65;
    const py = y + r * (1.45 + 0.17 * sin(0.017 * px + i) + 0.36 * (i % 2));
    arc(c, px - 0.77 * r, py + 4, px - 0.29 * r, py - 4.5, px, py, "#e1ebbe73", 1.48);
    leaf(c, px, py, -0.07 + 0.035 * cos(i + clock), 0.172 * r, false);
  }
  const at = isCalm ? 0.565 + 0.312 * smooth(s.voyage) : s.voyage;
  // A short wake is left by the gold leaf as it turns.
  const path = [];
  for (let i = 0; i <= 35; i++) {
    const [px, py] = drift(max(0, at - (35 - i) * 0.0058));
    path.push(x + r * px, y + r * py);
  }
  line(c, path, "#f5f8bf82", 2);
  const [dx, dy, spin] = drift(at);
  const px = x + r * dx, py = y + r * dy;
  glow(c, px, py, r * 0.89, "#ffda5658");
  leaf(c, px, py, spin + 0.134 * sin(clock * 2.1), r * 0.348, true);
  if (!isCalm) spark(c, px - r * 0.071, py + r * 0.054, 2.7 + 2.2 * sin(clock * 3), "#ffffceba");
  c.fillStyle = colors(c.createRadialGradient(w / 2, y, r * 1.4, w / 2, y, Math.hypot(w, h) * 0.55), [[0, "#04253600"], [0.76, "#08182656"], [1, "#071422c1"]]);
  c.fillRect(0, 0, w, h);
}
