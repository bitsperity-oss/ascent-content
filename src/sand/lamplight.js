// The same water throws light on the worktop and on the two prints.
// No part of the photograph or its digital fingerprint is animated.
import { colors, glow, isCalm, line, oval, spark, smooth, tau } from "../../shared/together/print.js";

export function windowLight(c, w, h, seconds) {
  const t = isCalm ? 0 : seconds;
  c.save();
  c.globalCompositeOperation = "screen";
  const x = w * (.12 + .04 * Math.sin(.42 * t));
  const beam = c.createLinearGradient(x, 0, x + .24 * w, -.32 * h);
  c.fillStyle = colors(beam, [[0, "#ffe9ca00"], [.42, "#ffe8a518"], [.45, "#ffecab08"], [.65, "#f7e59918"], [1, "#ffe9ca00"]]);
  c.fillRect(0, 0, w, h);
  const gleam = colors(c.createLinearGradient(0, 0, w, 0), [[0, "#ffdeaa55"], [.38, "#ffecaa00"], [.62, "#96e7e800"], [1, "#90eee733"]]);
  c.translate(w * .5, h * .54);
  c.rotate(-.16);
  c.translate(-w * .5, -h * .54);
  c.strokeStyle = gleam;
  // Sparse bands of reflected sunlight, elongated along the water.
  for (let i = 0; i < 13; i++) {
    c.globalAlpha = .29 + .24 * Math.sin(.92 * t + 5.3 * i);
    c.lineWidth = 1.15 + 1.1 * Math.sin(2.1 * i + .47 * t);
    c.beginPath();
    for (let n = -7; n <= 94; n++) {
      const u = n / 86;
      const v = Math.sin(i * 6.53 + 15 * u - .7 * t) + .42 * Math.sin(38 * u + .43 * t + 4.7 * i);
      const y = (.38 + i * .06) * h + 18 * v + 7 * Math.sin(43 * u + .73 * t + i);
      if (n === -7) c.moveTo(u * w, y);
      else c.lineTo(u * w, y);
    }
    c.stroke();
  }
  c.restore();
}

// A hollow frame. As the address is read, the two halves of its
// underline move apart. The light arrives at a gap.
export function emptyFrame(c, width, height, elapsed, broken, sinceLink) {
  const t = isCalm ? 0 : elapsed;
  const half = width * .5, tall = height * .5;
  c.save();
  c.beginPath();
  c.rect(-half, -tall, width, height);
  c.clip();
  c.fillStyle = colors(c.createLinearGradient(0, -tall, 0, tall), [
    [0, "#10242d"], [.42, "#203e45"], [1, "#0b2330"],
  ]);
  c.fillRect(-half, -tall, width, height);
  glow(c, -half * .58 + Math.sin(.76 * t) * 55, -tall, .8 * half, "#e79a5345");
  glow(c, half * .57, tall + Math.sin(.54 * t) * 32, .91 * half, "#90dbd035");
  // Four marks, as on a contact sheet. No suggestion of the lost view.
  const space = 17 + 29 * (isCalm ? 0 : 1 - smooth(elapsed / 1.72));
  for (const i of [-1, 1]) for (const j of [-1, 1]) {
    const x = i * (half - space), y = j * (tall - space);
    line(c, [x, y - 25 * j, x, y, x - 25 * i, y], "#dfddb872", 1.75);
  }
  const split = smooth((sinceLink - .53) / 1.54);
  const v = isCalm ? broken : split;
  const x = (1 - smooth(t * .62)) * 12;
  c.save();
  c.translate(0, -111 + (isCalm ? 0 : x));
  c.strokeStyle = "#efd7ae";
  c.lineWidth = 2.45;
  for (const side of [-1, 1]) {
    c.save();
    c.translate(6 * side * v, side * v * 3);
    c.scale(side, side);
    line(c, [-2, 22, -32, 22, -32, -22, -2, -22], "#efd7ae", 2);
    line(c, [-32, 9, -15, -7, -1, 9], "#efd7ae", 2);
    c.restore();
  }
  oval(c, 21 + 6 * v, -12 + v * 3, 4, 4, "#ffe0a2");
  c.restore();
  if (broken > 0) {
    c.globalAlpha = smooth(broken);
    for (const i of [-1, 1]) {
      const end = 2 + 19 * v;
      const dy = 6 * v * i;
      line(c, [i * 163, 73, i * end, 73 + dy], "#eeba8d", 1.6);
      oval(c, i * end, 73 + dy, 3.1, 3.1, "#ffdb99");
    }
    if (!isCalm) {
      const u = smooth(sinceLink / 1.95);
      const point = -162 + 141 * u;
      c.globalAlpha *= .95 * smooth(3.1 - sinceLink);
      glow(c, point, 73 - 6 * u, 32, "#ffa76e91");
      spark(c, point, 73 - 6 * u, 6, "#fff3c9");
      const ripple = smooth((sinceLink - 1.3) / 1.55);
      c.globalAlpha *= ripple * (1 - ripple) * 3;
      c.beginPath();
      c.ellipse(-21, 67, 8 + ripple * 76, 8 + ripple * 27, 0, 0, tau);
      c.strokeStyle = "#ffd08b";
      c.lineWidth = 1.7;
      c.stroke();
    }
  }
  c.restore();
}

// One pass over both abbreviated strings. The actual equality check is
// the full comparison made by archive(), before either string appears.
export function compareInk(c, width, y, elapsed) {
  if (isCalm || elapsed <= 0 || elapsed > 3.6) return;
  const u = smooth(elapsed / 3.6);
  c.save();
  c.globalAlpha *= Math.sin(u * Math.PI) ** .68;
  const at = (u - .5) * width;
  glow(c, at, y, 56, "#b4fbe380", "transparent", 22);
  line(c, [-width / 2, y + 23, at, y + 23], "#c1efd3bb", 1.6);
  spark(c, at, y + 23, 4.3, "#e1fff9");
  c.restore();
}
