// What the two phones see. The blue relief is the same four-pointed
// impression as in the envelope. Short references stand in for the serials.
import { colors, glow, isCalm, line, mix, oval, plane, random, smooth, spark, tau, tooth } from "../../shared/together/print.js";
import { arc, box, letter, mono, sans, serif } from "../../shared/together/typeset.js";
import { loaf, plank } from "../../shared/together/bread.js";

const { sin, cos, min, max, PI } = Math;
const sun = "#ffda8b", cream = "#fff2cc", moss = "#98ebcb", coral = "#ffad83", ink = "#322b30";

function copper(c, x, y, radius, lit) {
  c.save();
  c.translate(x, y);
  c.scale(radius / 51, radius / 51);
  const gold = colors(c.createLinearGradient(-46, -23, 24, 49), [[0, "#ffe398"], [0.24, "#d99545"], [0.55, "#ffc763"], [0.76, "#df8338"], [1, "#965426"]]);
  oval(c, 0, 3, 51, 51, "#763d18");
  oval(c, 0, 0, 51, 51, gold);
  for (let j = 0; j < 42; j++) {
    const t = tau * j / 42;
    line(c, [43 * cos(t), 43 * sin(t), 48 * cos(t), 48 * sin(t)], "#7337168f", 2);
  }
  oval(c, 0, 0, 39, 39, "#a0502066");
  c.rotate(0.17);
  for (let j = 0; j <= 1; j++) {
    c.translate(-j, -2 * j);
    const color = j ? sun : "#633414";
    letter(c, "B", 0, 1, 60, color, 48, sans, "center", 680);
    for (const x of [-8, 3]) for (const i of [-1, 1]) line(c, [x, 20 * i, x, 27 * i], color, 4);
  }
  if (lit) spark(c, -33, -30, 19, cream);
  c.restore();
}

function desk(c, w, h) {
  plank(c, w, h);
  const d = random(92);
  for (let j = 0; j < 231; j++) {
    const x = w * d(), y = h * d();
    line(c, [x, y, x + d() ** 3 * w * 0.39, y + d() * 2], "#16091141", d() * 0.8);
  }
  glow(c, w * 0.31, h * 0.412, w * 0.6, "#f7b46773", "#ff914100", h * 0.51);
  c.fillStyle = colors(c.createLinearGradient(0, 0, 0, h), [[0, "#100f23ee"], [0.24, "#241324b1"], [0.4, "#3d1c1720"], [0.66, "#44211a77"], [0.82, "#22141cd9"], [1, "#100f21"]]);
  c.fillRect(0, 0, w, h);
  tooth(c, w, h, 0.052);
}

function carbon(c, x, y, r) {
  c.save();
  c.translate(x, y);
  c.scale(r / 50, r / 50);
  oval(c, 0, 1.6, 51, 51, "#fef0c2");
  oval(c, 0, 0, 50.8, 50.8, "#414770");
  oval(c, 0, 0, 49.1, 49.1, "#fff3c1");
  oval(c, 0, 0, 47.7, 47.7, "#2a4269");
  for (let j = 0; j < 32; j++) {
    c.rotate(tau / 32);
    oval(c, 0, 43.1, 1.7, 1.7, "#e5d6a8");
    line(c, [0, 12, 0, 38], "#52729b", 1.68);
  }
  for (let i = 0; i < 4; i++) {
    c.rotate(PI / 2);
    plane(c, [0, 0, -11.9, -10.8, 0, -38, 11.9, -10.8], "#739dc4");
    plane(c, [0, 0, -11.9, -10.8, 0, -38], "#fff3cc");
    oval(c, 18, 18, 2.5, 2.5, sun);
  }
  oval(c, 0, 0, 3.6, 3.6, cream);
  c.restore();
}

function note(c, x, y, scale, ref, a, stamp = 1, fresh = 0) {
  const d = random(27);
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.scale(scale, scale);
  c.shadowBlur = 12;
  c.shadowColor = "#1f0a18a3";
  c.shadowOffsetY = 8;
  const paper = colors(c.createLinearGradient(-136, -82, 147, 94), [[0, "#e8d2a3"], [0.16, "#fff7da"], [0.48, "#ffebbe"], [0.83, "#f3d9a8"], [1, "#ddbf91"]]);
  box(c, -144, -91, 288, 182, 3, paper);
  c.shadowColor = "transparent";
  for (let j = 0; j < 181; j++) {
    const x = (d() - 0.5) * 274, y = (d() - 0.5) * 171;
    line(c, [x, y, x + d() * 7, y + d() * 4], j % 3 ? "#954b181e" : "#ffffeb90", 0.32 + d() * 1.07);
  }
  for (let j = 0; j < 2; j++) box(c, -134 + j * 5, -81 + j * 5, 268 - j * 10, 162 - j * 10, 3, "#30376777", 1.8 - j * 0.9);
  line(c, [-7, -61, -7, 62], "#6e53464a", 1.2);
  letter(c, ref.slice(0, 2), -66, -22, 43, ink, 97, mono);
  letter(c, ref.slice(2, 4), -66, 23, 43, ink, 97, mono);
  if (stamp > 0) {
    c.save();
    c.globalAlpha *= stamp;
    carbon(c, 62, 0, 55);
    c.restore();
  }
  if (fresh) {
    glow(c, 94, -41, 96, "#fffbde44");
    spark(c, 98, -36, 16 * fresh, "#fff7cc");
  }
  c.restore();
}

function phone(c, x, y, u, tilt, title, hue) {
  c.save();
  c.translate(x, y);
  c.rotate(tilt);
  c.scale(u, u);
  c.shadowColor = "#0e0a1fca";
  c.shadowBlur = 22;
  c.shadowOffsetY = 12;
  box(c, -154, -229, 308, 458, 42, "#0b121e");
  c.shadowColor = "transparent";
  box(c, -154, -234, 308, 458, 42, "#7b7166");
  box(c, -151, -231, 302, 452, 40, "#090f1a");
  box(c, -140, -219, 280, 425, 31, colors(c.createLinearGradient(0, -219, 0, 209), [[0, "#1c3342"], [0.5, "#27465c"], [1, "#11192a"]]));
  box(c, -36, -211, 72, 10, 6, "#0a111e");
  box(c, -51, 188, 102, 4.5, 4, "#eeeac5ae");
  line(c, [-109, -93, 109, -93], hue + "92", 1.4);
  letter(c, title, 0, -141, 43, hue, 227);
  c.restore();
}

function handset({ c, w, h, tall }, s, de) {
  const mid = w / 2, dx = min(w * 0.248, 332);
  const y = h * 0.482;
  const u = min(w / 765, h / 918);
  const [a, b] = [mid - dx, mid + dx];
  const title = de ? "Direkt von Handy zu Handy" : "Directly from phone to phone";
  letter(c, title, mid, h * 0.115, tall ? 55 : 44, cream, w * 0.895);
  phone(c, a, y, u, -0.07, "Ida", sun);
  phone(c, b, y, u, 0.068, "Tomás", moss);
  if (s.pass > 0 && s.pass < 1) {
    const now = s.pass;
    const lift = sin(PI * now);
    const value = min(h * 0.293, dx * 0.63);
    for (let j = 0; j < 11; j++) {
      const k = max(0, now - 0.024 * j);
      glow(c, mix(a, b, k), y - sin(k * PI) * value, 42 * u, "#f6b55b59");
    }
    note(c, mix(a, b, now), y - (isCalm ? 0 : lift * value), u * (0.787 + lift * 0.41), s.serial, -0.07 + 0.138 * now, 1, lift);
  } else note(c, s.pass ? b : a, y, u * 0.787, s.serial, s.pass ? 0.068 : -0.07, 1, s.pass);
  if (s.duplicate) {
    c.save();
    c.globalAlpha *= s.duplicate;
    note(c, a + 8, y, u * 0.787, s.serial, -0.07);
    c.restore();
  }
  if (s.pass > 0) {
    const captions = de ? ["Kopie möglich", "erhalten"] : ["can be copied", "received"];
    for (const i of [1, 0]) {
      c.save();
      c.globalAlpha *= i ? s.pass : s.duplicate;
      letter(c, captions[i], (i ? b - 8 : a + 8), y + 135 * u, 34 * u, i ? moss : sun, u * 225, sans);
      c.restore();
    }
  }
  const py = y + 265 * u;
  const size = min(dx * 0.59, u * 172);
  const base = min(py, h * 0.722);
  loaf(c, mid, base, size, -0.2, 1);
}

function die(c, x, y, u, de, k) {
  if (k <= 0) return;
  c.save();
  c.translate(x, y);
  c.scale(u * (1 + (isCalm ? 0 : 0.22 * (1 - k))), u * (1 + (isCalm ? 0 : 0.22 * (1 - k))));
  c.globalAlpha *= k;
  c.rotate(-0.2);
  box(c, -119, -29, 238, 58, 4, "#ffeac1dc");
  box(c, -119, -29, 238, 58, 4, "#a23621", 4);
  letter(c, de ? "EINGELÖST" : "SPENT", 0, 0, 34, "#932017", 222, sans, "center", 660);
  c.restore();
}

function redeem({ c, w, h, tall }, s, de, missing) {
  const mid = w / 2, dx = min(w * 0.235, 343), y = h * 0.479;
  const u = min(w / 794, h / 751);
  const left = mid - dx, right = mid + dx;
  const heading = missing ? de ? "Ein einzelner Tausch" : "One swap" : de ? "Was wird aus der Kopie?" : "What about the copy?";
  const label = missing ? de ? "Vertrauen bei der Einlösung" : "Trust at redemption" : de ? "Ein Schein · zwei Dateien" : "One note · two files";
  letter(c, heading, mid, h * 0.118, tall ? 56 : 49, cream, w * 0.92);
  letter(c, label, mid, h * 0.204, tall ? 36 : 28, sun, w * 0.88, sans);
  const entries = missing ? de ? ["alter Schein", "neuer Schein"] : ["old note", "new note"] : de ? ["Original", "Kopie"] : ["Original", "Copy"];
  const noteY = y + 4 * u;
  for (let i = 0; i < 2; i++) {
    const x = i === 0 ? left : right;
    letter(c, entries[i], x, h * (tall ? 0.336 : 0.297), (tall ? 44 : 33) * u, cream, w * 0.41, sans);
    if (!i || !missing) {
      note(c, x, noteY, u, s.serial, i === 0 ? -0.061 : 0.035);
      const reveal = missing ? s.lost : smooth(1.33 * s.used - i * 0.31);
      die(c, x, y + 40 * u, u, de, reveal);
      if (s.match && !s.used) {
        c.save();
        c.translate(x, y);
        c.rotate(i === 0 ? -0.061 : 0.035);
        c.scale(u, u);
        c.globalAlpha *= s.match;
        box(c, -111, -63, 94, 126, 14, "#03716b", 5);
        c.restore();
      }
    } else {
      c.save();
      c.globalAlpha *= 0.59 + 0.39 * s.lost;
      c.setLineDash([12, 11]);
      box(c, x - 144 * u, y - 91 * u, 288 * u, 182 * u, 6, "#ffdeaa", 4 * u);
      c.setLineDash([]);
      letter(c, "?", x, y, 92 * u, sun, 94 * u);
      c.restore();
    }
  }
  if (missing) {
    if (!s.lost) return;
    c.save();
    c.globalAlpha *= s.lost;
    letter(c, de ? "Die Mint könnte den neuen Schein verweigern." : "A mint could withhold the new note.", mid, h * 0.729,
      tall ? 39 : 33, coral, w * 0.888, sans);
    c.restore();
  } else if (s.safe) {
    const small = de ? "Tomás hat die neue Nummer" : "Tomás holds a fresh note";
    const lineY = h * 0.739;
    c.save();
    c.globalAlpha *= s.safe;
    letter(c, small, mid - w * 0.088, lineY, tall ? 37 : 31, moss, w * 0.68, sans);
    note(c, min(0.843 * w, mid + 321), lineY, 0.518 * u, s.newSerial, 0.054, 1, 0.96);
    c.restore();
  }
}

// One tray, seen almost directly from above. Its front travels with the
// handle. The notes stay with their holders, outside the mint.
function vault(c, x, y, u, opened, gleam) {
  c.save();
  c.translate(x, y);
  c.scale(u, u);
  const walnut = colors(c.createLinearGradient(-395, 0, 396, 53), [[0, "#6a351f"], [0.07, "#ba713c"], [0.36, "#7c381e"], [0.77, "#94512a"], [0.96, "#b46f40"], [1, "#52281e"]]);
  const brass = colors(c.createLinearGradient(-113, 0, 125, 22), [[0, "#a25118"], [0.14, "#fbc578"], [0.37, "#9d5425"], [0.62, "#fff09a"], [1, "#8c4118"]]);
  const pos = 10 + opened * 175;
  const rand = random(891);
  c.shadowBlur = 33;
  c.shadowOffsetY = 29;
  c.shadowColor = "#0e0818c9";
  box(c, -407, -19, 814, pos + 83, 8, "#4b221d");
  c.shadowColor = "transparent";
  box(c, -413, -26, 826, 34, 5, walnut);
  box(c, -413, -23, 826, 3, 1, "#edac60");
  for (const dir of [-1, 1]) {
    const p = dir * 399;
    box(c, p - 9, -5, 18, pos + 13, 2, walnut);
    box(c, p - 5, -5, 4, pos + 10, 2, "#f4b66c73");
  }
  c.save();
  c.beginPath();
  c.rect(-390, -7, 780, pos + 9);
  c.clip();
  box(c, -391, pos - 212, 782, 217, 2, "#213831");
  for (let i = 0; i < 723; i++) oval(c, rand() * 789 - 394, pos - rand() * 212, 1.52, 1, "#78846438");
  const stops = [[0, "#120b1cf7"], [0.32, "#100d2090"], [0.77, "#100d2000"], [1, "#100d2000"]];
  for (let i = 0; i < 12; i++) {
    const off = (i - 5.5) * 55;
    const r = 43.5;
    const cy = pos - 115 + (rand() - 0.5) * 10 + (i % 2) * 30;
    c.save();
    c.translate(off, cy);
    c.rotate((rand() - 0.62) * 1.3);
    oval(c, -6, 6, r * 1.14, r * 1.11, "#0b111686");
    copper(c, 0, 0, r, Math.abs(gleam - i) < 0.65 && opened > 0.94);
    c.restore();
  }
  box(c, -392, -7, 784, pos + 13, 1, colors(c.createLinearGradient(0, -7, 0, 119), stops));
  c.restore();

  c.translate(0, pos);
  box(c, -416, 5, 832, 66, 6, "#472117");
  box(c, -416, 0, 832, 61, 6, walnut);
  for (let i = 0; i < 100; i++) {
    const sx = rand() * 793 - 406, sy = rand() * 54 + 5;
    arc(c, sx, sy, min(sx + rand() * 52, 403), sy + 3, min(sx + rand() * 233, 408), sy, "#27142132", rand() * 1.88);
  }
  box(c, -408, 5, 816, 50, 3, "#eeb066c7", 1.8);
  for (const dir of [-1, 1]) {
    c.save();
    c.scale(dir, 1);
    // Alpine inlay, repeated in reverse on the other side of the handle.
    for (let i = 0; i < 8; i++) {
      const px = i * 31 + 142;
      line(c, [px, 40, px + 16, 20, px + 32, 40], "#f7c581ad", 2);
      line(c, [px, 20, px + 16, 40, px + 32, 20], "#5c231cb8", 1.4);
      oval(c, px + 16, 30, 2.8, 2.8, cream);
    }
    c.restore();
    oval(c, 85 * dir, 32, 19, 19, "#3a1715");
    oval(c, 85 * dir, 29, 17, 17, brass);
  }
  arc(c, -85, 32, -76, 80, 0, 72, "#241421be", 16);
  arc(c, 85, 32, 76, 80, 0, 72, "#241421be", 16);
  for (const dir of [-1, 1]) {
    arc(c, dir * 85, 29, dir * 75, 67, 0, 63, brass, 14);
    arc(c, dir * 85, 26, dir * 75, 64, 0, 60, "#fff2af98", 2.3);
  }
  c.restore();
}

function drawer({ c, w, h, tall, cache }, s, de) {
  const x = w / 2;
  const u = min(w / 914, h / 918);
  const rackY = h * (tall ? 0.415 : 0.366);
  const d = min(74 * u, w * 0.072);
  letter(c, de ? "Wo ist Idas Guthaben?" : "Which part belongs to Ida?", x, h * 0.112, tall ? 55 : 48, cream, w * 0.921);
  const y = h * (tall ? 0.287 : 0.236);
  cache("holders", (g) => {
    const rand = random(31);
    for (let i = 0; i < s.total; i++) {
      const k = i - (s.total - 1) * 0.5;
      const serial = Math.floor(4100 + rand() * 61100).toString(16);
      note(g, x + d * k, y + u * (1.63 * k * k - 13), 0.39 * u, serial, 0.057 * k + (rand() - 0.5) * 0.15);
    }
  });
  vault(c, x, rackY, u, s.open, 14 * s.glint - 1);
  if (s.known) {
    c.save();
    c.globalAlpha *= s.known;
    letter(c, de ? "Keine Kontostände aus dem Stempel" : "The stamp reveals no balances", x, h * 0.735,
      tall ? 38 : 32, moss, w * 0.878, sans);
    c.restore();
  }
}

export function onDesk(frame, s, de) {
  frame.cache("wood", (g) => desk(g, frame.w, frame.h));
  if (s.key === "hand") handset(frame, s, de);
  else if (s.key === "drawer") drawer(frame, s, de);
  else redeem(frame, s, de, s.key === "everybody");
}
