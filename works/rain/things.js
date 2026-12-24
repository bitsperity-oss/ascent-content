// The six things that hold water: how they look and how they sound.
// `shape` is the outline from the foot to the rim, as [half the width, height], where 1 is the width of the bucket.
export const THINGS = [
  { name: "bucket", metal: ["#2a313d", "#8b97a8", "#4d5867", "#cfd9e6", "#3a4452"], shape: [[0.34, 0], [0.36, 0.05], [0.47, 0.86], [0.5, 0.9]], glow: "150,185,230", notes: [50, 53, 55, 57, 60], voice: "tin" },
  { name: "pot", metal: ["#3b130a", "#c46a35", "#7c3318", "#ffc08a", "#54200f"], shape: [[0.36, 0], [0.45, 0.08], [0.5, 0.3], [0.47, 0.5], [0.5, 0.56]], glow: "255,140,80", notes: [57, 60, 62, 65, 67], voice: "copper" },
  { name: "bowl", metal: ["#20303a", "#7fa9ac", "#48686f", "#e6f2ea", "#2c434b"], shape: [[0.2, 0], [0.19, 0.05], [0.36, 0.14], [0.47, 0.3], [0.5, 0.44]], glow: "140,225,210", notes: [62, 65, 67, 69, 72], voice: "clay" },
  { name: "jar", glass: "165,215,200", shape: [[0.3, 0], [0.34, 0.04], [0.34, 0.58], [0.27, 0.68], [0.29, 0.78]], glow: "165,255,190", notes: [65, 67, 69, 72, 74], voice: "jar" },
  { name: "glass", glass: "190,205,255", foot: 0.5, shape: [[0.05, 0.42], [0.2, 0.5], [0.3, 0.68], [0.3, 0.86], [0.26, 1.1]], glow: "190,190,255", notes: [69, 72, 74, 77, 79], voice: "glass" },
  { name: "bell", metal: ["#3a2507", "#d99a2f", "#8a5b15", "#fff0b0", "#54370b"], shape: [[0.07, 0], [0.08, 0.06], [0.26, 0.1], [0.28, 0.36], [0.42, 0.52]], glow: "255,215,110", notes: [74, 77, 79, 81, 84], voice: "bell" },
];

const FLAT = 0.2; // how flat a circle looks from where we stand

/** The outline, with soft bends, from the foot on the left over the rim to the foot on the right. */
function outline(c, shape, s) {
  const left = shape.map(([r, y]) => [-r * s, -y * s]);
  const right = shape.map(([r, y]) => [r * s, -y * s]).reverse();
  const bend = (points) => {
    for (let i = 1; i < points.length - 1; i++) {
      const [x, y] = points[i];
      const [nx, ny] = points[i + 1];
      if (i === points.length - 2) c.quadraticCurveTo(x, y, nx, ny);
      else c.quadraticCurveTo(x, y, (x + nx) / 2, (y + ny) / 2);
    }
  };
  c.beginPath();
  c.moveTo(...left[0]);
  bend(left);
  c.ellipse(0, right[0][1], right[0][0], right[0][0] * FLAT, 0, Math.PI, 0, true);
  bend(right);
  c.ellipse(0, right.at(-1)[1], right.at(-1)[0], right.at(-1)[0] * FLAT, 0, 0, Math.PI);
  c.closePath();
}

const rimOf = ({ shape }) => shape.at(-1);
export const heightOf = (thing) => rimOf(thing)[1];
export const mouthOf = (thing) => rimOf(thing)[0];

/** Half the width of a thing at a height. */
function widthAt({ shape }, y) {
  const i = Math.max(1, shape.findIndex(([, at]) => at >= y));
  const [[r0, y0], [r1, y1]] = [shape[i - 1], shape[i]];
  return r0 + (r1 - r0) * Math.min(1, Math.max(0, (y - y0) / (y1 - y0)));
}

const ellipse = (c, y, r) => {
  c.beginPath();
  c.ellipse(0, y, r, r * FLAT, 0, 0, Math.PI * 2);
};

/** Draws a thing standing at 0,0. `lit` is how much a drop just made it shine, `moon` how much moonlight there is. */
export function drawThing(c, thing, s, { level, lit, wave, moon, time }) {
  const [rim, top] = rimOf(thing);
  const y = -top * s;
  const r = rim * s;
  c.save();
  c.lineCap = "round";
  if (thing.name === "bucket") {
    c.strokeStyle = "#7d8898";
    c.lineWidth = s * 0.022;
    c.beginPath();
    c.ellipse(0, y, r * 0.98, s * 0.44, 0, Math.PI * 1.02, Math.PI * 1.98);
    c.stroke();
  }
  if (thing.name === "pot") {
    c.strokeStyle = "#7c3318";
    c.lineWidth = s * 0.055;
    for (const side of [-1, 1]) {
      c.beginPath();
      c.ellipse(side * s * 0.52, -s * 0.36, s * 0.09, s * 0.08, 0, 0, Math.PI * 2);
      c.stroke();
    }
  }
  if (thing.foot) {
    const g = c.createLinearGradient(-s * 0.2, 0, s * 0.2, 0);
    g.addColorStop(0, `rgba(${thing.glass},.15)`);
    g.addColorStop(0.45, `rgba(${thing.glass},.75)`);
    g.addColorStop(1, `rgba(${thing.glass},.15)`);
    c.fillStyle = g;
    c.fillRect(-s * 0.016, -s * 0.46, s * 0.032, s * 0.46);
    c.strokeStyle = `rgba(${thing.glass},.7)`;
    c.lineWidth = 1.2;
    ellipse(c, 0, s * 0.23);
    c.fillStyle = `rgba(${thing.glass},.12)`;
    c.fill();
    c.stroke();
  }

  if (thing.glass) {
    const foot = thing.shape[0][1];
    // Water first, then the glass around it.
    const at = foot + 0.03 + (top - foot - 0.1) * level;
    if (level > 0.01) {
      c.save();
      outline(c, thing.shape, s);
      c.clip();
      const water = c.createLinearGradient(0, -at * s, 0, -foot * s);
      water.addColorStop(0, `rgba(${thing.glow},${0.42 + lit * 0.4})`);
      water.addColorStop(1, `rgba(${thing.glow},.16)`);
      c.fillStyle = water;
      c.fillRect(-s, -at * s, s * 2, s * 2);
      c.restore();
      surface(c, thing, -at * s, widthAt(thing, at) * s * 0.96, lit, wave, time);
    }
    outline(c, thing.shape, s);
    const g = c.createLinearGradient(-s * 0.34, 0, s * 0.34, 0);
    g.addColorStop(0, `rgba(${thing.glass},.5)`);
    g.addColorStop(0.12, `rgba(${thing.glass},.08)`);
    g.addColorStop(0.7, `rgba(${thing.glass},.04)`);
    g.addColorStop(0.9, "rgba(255,196,120,.32)");
    g.addColorStop(1, "rgba(255,210,150,.62)");
    c.fillStyle = g;
    c.fill();
    c.strokeStyle = `rgba(${thing.glass},.55)`;
    c.lineWidth = 1.3;
    c.stroke();
    c.strokeStyle = "rgba(255,255,255,.55)";
    c.lineWidth = s * 0.018;
    c.beginPath();
    c.moveTo(-widthAt(thing, top * 0.82) * s * 0.7, -top * s * 0.82);
    c.lineTo(-widthAt(thing, top * 0.6) * s * 0.74, -top * s * 0.6);
    c.stroke();
    ellipse(c, y, r);
    c.strokeStyle = "rgba(255,238,215,.75)";
    c.lineWidth = 1.4;
    c.stroke();
  } else {
    outline(c, thing.shape, s);
    const g = c.createLinearGradient(-s * 0.5, 0, s * 0.5, 0);
    thing.metal.forEach((colour, i) => g.addColorStop([0, 0.22, 0.52, 0.8, 1][i], colour));
    c.fillStyle = g;
    c.fill();
    const shade = c.createLinearGradient(0, y, 0, 0);
    shade.addColorStop(0, "rgba(0,0,0,0)");
    shade.addColorStop(1, "rgba(3,5,12,.72)");
    c.fillStyle = shade;
    c.fill();
    if (thing.name === "bucket") {
      c.save();
      c.clip();
      c.lineWidth = s * 0.02;
      for (const [at, colour] of [[0.24, "rgba(0,0,0,.35)"], [0.26, "rgba(255,255,255,.14)"], [0.62, "rgba(0,0,0,.35)"], [0.64, "rgba(255,255,255,.16)"]]) {
        c.strokeStyle = colour;
        c.beginPath();
        c.ellipse(0, -at * s, widthAt(thing, at) * s, widthAt(thing, at) * s * FLAT, 0, 0, Math.PI);
        c.stroke();
      }
      c.restore();
    }
    // Inside: the dark back wall, and the water that rises towards the rim.
    ellipse(c, y, r);
    c.fillStyle = "#05070d";
    c.fill();
    if (level > 0.01) {
      c.save();
      c.clip();
      surface(c, thing, y + (1 - level) * r * FLAT * 1.25, r * (0.9 + level * 0.1), lit, wave, time);
      c.restore();
    }
    ellipse(c, y, r);
    c.strokeStyle = thing.metal[3];
    c.lineWidth = s * 0.02;
    c.stroke();
  }
  // Moonlight comes from behind and lies on the rim.
  if (moon > 0.01) {
    c.globalCompositeOperation = "lighter";
    c.strokeStyle = `rgba(190,215,255,${moon * 0.8})`;
    c.lineWidth = s * 0.016;
    c.beginPath();
    c.ellipse(0, y, r, r * FLAT, 0, Math.PI * 1.1, Math.PI * 1.9);
    c.stroke();
  }
  c.restore();
}

function surface(c, thing, y, r, lit, wave, time) {
  const g = c.createLinearGradient(-r, 0, r, 0);
  g.addColorStop(0, `rgba(${thing.glow},.35)`);
  g.addColorStop(0.6, `rgba(${thing.glow},${0.5 + lit * 0.5})`);
  g.addColorStop(1, "rgba(255,225,175,.7)");
  ellipse(c, y, r);
  c.fillStyle = g;
  c.fill();
  if (wave >= 1) return;
  c.save();
  c.clip();
  c.strokeStyle = `rgba(255,255,255,${(1 - wave) * 0.9})`;
  c.lineWidth = 1.4;
  for (const late of [0, 0.25]) {
    if (wave < late) continue;
    ellipse(c, y + Math.sin(time * 20) * 0.4, r * (wave - late) * 1.2);
    c.stroke();
  }
  c.restore();
}
