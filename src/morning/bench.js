// Ida’s brass sundial is cut into the bench. One turn is twelve hours.
// The shaving, sun stripe and shadow move through the same extra 75 minutes.
import { colors, glow, isCalm, line, mix, oval, plane, random, spark, tau, tooth } from "../../shared/together/print.js";
import { arc, box, letter, mono, sans } from "../../shared/together/typeset.js";
import { plank } from "../../shared/together/bread.js";
import { asTime, tools } from "./measure.js";

const { sin, cos, PI, min } = Math;
export const gold = "#ffd98e", paper = "#fff2cc", moss = "#b1f5d3";
const brass = [[0, "#7b4c23"], [0.24, "#f7c277"], [0.33, "#ffefad"], [0.58, "#ad632d"], [0.84, "#f2cd84"], [1, "#81431e"]];

export function dusk(c, w, h, tall) {
  plank(c, w, h);
  c.fillStyle = colors(c.createLinearGradient(0, 0, tall ? 0 : w, tall ? h : 0), [
    [0, "#162a30b9"], [0.34, "#482b2403"], [0.62, "#15272df2"], [1, "#101c26f1"]]);
  c.fillRect(0, 0, w, h);
  const grain = random(848);
  // A trace of sawdust catches the edge of the light.
  for (let i = 0; i < 1450; i++) {
    const x = w * ((tall ? 0.1 : 0) + grain() * (tall ? 0.92 : 0.5));
    const y = h * ((tall ? 0.39 : 0.64) + (grain() - 0.5) * 0.28);
    oval(c, x, y, 0.28 + grain() ** 3 * 3, 0.3 + grain() * 0.75, "#ffdb8d57", grain() * 3);
  }
  tooth(c, w, h, 0.04);
}

export function bezel(c, x, y, radius, count, marks) {
  c.save();
  c.translate(x, y);
  c.scale(radius / 280, radius / 280);
  const rim = colors(c.createLinearGradient(-230, -210, 254, 226), brass);
  c.shadowBlur = 21;
  c.shadowColor = "#1c0c06c6";
  c.shadowOffsetY = 9;
  oval(c, 0, 0, 281, 281, "#321913");
  c.shadowColor = "transparent";
  oval(c, 0, 0, 279, 279, rim);
  oval(c, 0, 0, 276, 276, "#56291c");
  oval(c, 0, 0, 273, 273, rim);
  oval(c, 0, 0, 258, 258, "#341e1c");
  oval(c, 0, 0, 256, 256, "#f3d288");
  oval(c, 0, 0, 254, 254, colors(c.createRadialGradient(-56, -130, 28, 0, 0, 262), [
    [0, "#235056"], [0.53, "#163b3e"], [1, "#101b21"]]));
  const noise = random(847);
  for (let i = 0; i < 260; i++) {
    c.beginPath();
    c.arc(0, 0, 259 + 14 * noise(), noise() * tau, noise() * tau);
    c.strokeStyle = i % 2 ? "#ffffbf0a" : "#5833280b";
    c.lineWidth = 0.5;
    c.stroke();
  }
  for (let i = 0; i < count; i++) {
    const a = i * tau / count - PI / 2;
    const main = !(i % (count / marks));
    const p = main ? 221 : 235;
    line(c, [p * cos(a), p * sin(a), 246 * cos(a), 246 * sin(a)], main ? paper : "#e4c884a6", main ? 2.85 : 1.32);
    if (!main) continue;
    const v = (i || count) * (marks === 12 ? 12 : 60) / count;
    letter(c, String(v), 200 * cos(a), 200 * sin(a), marks === 12 ? 23 : 29, gold, 60, mono, "center", 450);
  }
  for (let k = 0; k < 4; k++) {
    c.rotate(PI / 2);
    oval(c, 187.8, 187.8, 5.2, 5.2, "#5f391c");
    oval(c, 187.3, 187.1, 4.65, 4.65, "#f2ca89");
    line(c, [184, 184, 190, 190], "#6e361b", 1.38);
  }
  c.restore();
}

export function track(c, x, y, radius, start, end, color, width) {
  if (end <= start) return;
  c.beginPath();
  c.arc(x, y, radius, start * tau - PI / 2, end * tau - PI / 2);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}

function screw(c, x, y, size, angle) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  oval(c, 0, 1, size, size, "#41281b");
  oval(c, 0, -0.5, size - 1, size - 1, colors(c.createLinearGradient(-size, 0, size, size * 0.23), brass));
  line(c, [1.5 - size, -0.5, size - 1.5, -0.5], "#472712", 1.85);
  c.restore();
}

function shaving(c, x, y, curl, depth, width) {
  c.save();
  c.translate(x, y);
  // Curls of increasing radius with front and reverse faces.
  for (let i = 0; i < 112; i++) {
    const u = i / 112;
    const r = 28 - 21 * u;
    const a = u * tau * 1.53 + 0.14;
    const px = -cos(a) * r - u * curl, py = -sin(a) * r;
    const b = a + 0.112;
    const qx = -cos(b) * r - u * curl, qy = -sin(b) * r;
    const k = 0.5 + 0.5 * cos(a - 0.72);
    const wash = "hsl(" + (25 + 18 * k) + " 76% " + (36 + 48 * k) + "%)";
    plane(c, [px, py, qx, qy, qx + width, qy + depth, px + width, py + depth], wash);
    line(c, [px, py, qx, qy], "#ffe6b4", 1.08);
  }
  c.restore();
}

/** A side elevation of a real hand plane, with rosewood handles and a brass cap iron. */
function carpenter(c, x, y, size, curl, shift) {
  c.save();
  c.translate(x + shift, y);
  c.scale(size, size);
  c.rotate(-0.15);
  const iron = colors(c.createLinearGradient(-140, 0, 144, 0), [
    [0, "#688485"], [0.19, "#dce6d6"], [0.32, "#728789"], [0.59, "#b9d1c8"], [0.73, "#526768"], [1, "#c8d6cb"]]);
  const walnut = colors(c.createLinearGradient(50, -75, 96, 22), [
    [0, "#6e2418"], [0.4, "#e07f37"], [0.59, "#ae4625"], [0.81, "#77371e"], [1, "#502d20"]]);
  oval(c, -2, 47, 150, 17, "#0813187f");
  line(c, [-155, 44, 153, 44], "#fac6659a", 3);
  // Rear handle, with a hollow between the handle and the blade.
  const path = new Path2D("M 48 -76 Q 46 -92 90 -85 C 113 -84 115 -62 104 -48 C 86 -23 81 -11 116 5 Q 131 15 114 20 L 73 20 Q 31 16 59 -38 Q 76 -68 48 -76 Z");
  c.fillStyle = walnut;
  c.fill(path);
  c.lineWidth = 2.2;
  c.strokeStyle = "#51251b";
  c.stroke(path);
  arc(c, 53, -78, 105, -91, 87, -57, "#ffbd68", 2);
  arc(c, 76, -41, 47, 3, 96, 7, "#7f3919", 1.8);
  arc(c, 95, -44, 66, -8, 105, 3, "#e5914f", 1.3);
  screw(c, 86, -78, 6, 0.18);
  // Rosewood front knob and its fitting.
  box(c, -102, -8, 26, 34, 8, "#723320");
  oval(c, -89, -18, 24, 23, colors(c.createRadialGradient(-97, -27, 1, -92, -21, 28), [
    [0, "#ffbd75"], [0.48, "#bf5824"], [1, "#511f1c"]]));
  oval(c, -89, -36, 7, 3.5, gold);
  oval(c, -89, 11, 24, 7, "#e69842");
  // Steel sole and frog, adjuster, chip breaker and lever cap.
  plane(c, [-126, 12, -43, 7, -15, -12, 59, -12, 74, 9, 122, 12, 128, 33, -134, 33], "#0f2730");
  plane(c, [-26, 21, 42, -70, 56, -64, -8, 38], iron);
  plane(c, [-34, 19, 19, -53, 38, -45, -14, 23], colors(c.createLinearGradient(-18, -38, 21, -8), brass));
  line(c, [0, -30, 20, -54, 35, -48], paper, 2.8);
  box(c, -3, -48, 25, 9, 2, "#e8d9bf");
  screw(c, 10, -21, 10.1, -0.55);
  oval(c, 51, -14, 10, 5, "#bb864b", -0.58);
  plane(c, [-144, 24, -98, 16, -60, 16, -8, 3, 36, 3, 93, 18, 135, 21, 138, 38, -140, 38], "#396063");
  line(c, [-144, 24, -98, 16, -60, 16, -8, 3, 36, 3, 93, 18, 135, 21], "#e7d8ac", 2.6);
  box(c, -146, 33, 286, 8.6, 2.4, iron);
  line(c, [-143, 40, 137, 40], paper, 1.4);
  screw(c, 77, 26, 5.4, 0.61);
  screw(c, -96, 26, 5, -0.58);
  c.translate(-27, 20);
  c.scale(0.65 + 0.11 * curl, 0.54 + 0.23 * curl);
  c.rotate(0.1 + curl * 0.18);
  shaving(c, -38, -21, 21, 7, 19);
  c.restore();
}

export function bench({ c, w, h, tall, cache, t }, s, de) {
  const x = w * (tall ? 0.5 : 0.29);
  const y = h * (tall ? 0.285 : 0.432);
  const r = min(w * (tall ? 0.346 : 0.22), h * (tall ? 0.197 : 0.348));
  const size = r / 280;
  cache("bench", (g) => {
    dusk(g, w, h, tall);
    bezel(g, x, y, r, 60, 12);
  });
  const held = s.case === "high" || s.case === "low";
  const question = s.case === "question";
  const buy = tools[s.case] ?? tools.first, roll = s.hand / 720;
  if (!question) {
    track(c, x, y, 235 * size, 0, roll, held ? moss : gold, 9 * size);
    if (!held) track(c, x, y, 235 * size, 5 / 12, roll, "#ff8056", 9.5 * size);
    const a = roll * tau - PI / 2;
    if (s.hand > 0) {
      const px = x + 235 * size * cos(a), py = y + 235 * size * sin(a);
      glow(c, px, py, 40 * size, "#ffc66de0");
      spark(c, px, py, 10.5 * size, paper);
    }
  }
  const fire = mix(0.03, 0.38, s.evening);
  // The last hour turns the sunlight on the bench from yellow to copper.
  const ray = w * (tall ? 0.27 : 0.19);
  const beam = x + (isCalm ? 0 : s.evening * 0.22 * r);
  c.fillStyle = colors(c.createLinearGradient(beam - ray, y - 0.31 * ray, beam + ray, y + 0.31 * ray), [
    [0, "#ffc06500"], [0.23, "#ffba5d05"], [0.287, "#ffd69038"], [0.6, "#ffe8a105"], [1, "#ffac5c00"]]);
  c.fillRect(0, 0, w, h);
  glow(c, x, y + 0.1 * r, r, "rgba(255,132,49," + fire + ")");
  const action = isCalm ? 1 : s.stroke;
  carpenter(c, x, y - 0.031 * r, size * 1.04, action, (1 - action) * r * 0.093);
  if (!isCalm) for (let i = 0; i < 28; i++) {
    const u = (t / 7 + i * 0.713) % 1;
    oval(c, x - r * (0.32 + 0.23 * sin(11 * i + u)) + 53 * sin(i * 673), y - r * (u * 0.9 - 0.28), 1.72 * size, 0.84 * size, "rgba(255,223,160," + sin(u * PI) * 0.55 + ")", i + u * PI);
  }
  const left = w * (tall ? 0.5 : 0.751);
  const width = w * (tall ? 0.87 : 0.411);
  const cy = h * (tall ? 0.615 : 0.42), up = min(1.11, h / (tall ? 1530 : 780));
  const say = (phrase, dy, point, ink, family, weight) =>
    letter(c, phrase, left, cy + dy * up, point * (tall ? 1.12 : 1) * (tall ? up : 1), ink, width, family, "center", weight);
  if (question) {
    say(de ? "Bitcoin schenkt" : "Bitcoin gives you", -39, 62, paper);
    say(de ? "Lebenszeit" : "time back", 34, 77, gold);
    if (s.ask) {
      c.save();
      c.globalAlpha *= s.ask;
      say("?", 132, 85, paper);
      c.restore();
    }
    return;
  }
  say(held ? de ? "BEISPIEL  ·  100 € IN BITCOIN" : "EXAMPLE  ·  €100 IN BITCOIN"
    : de ? "BEISPIEL  ·  IDAS HOBEL" : "EXAMPLE  ·  IDA’S HAND PLANE", -152, 23, gold, sans, 570);
  const euro = (n) => de ? n + " €" : "€" + n;
  if (!held) {
    if (s.tag) say(euro(buy.price), -82, 61, paper);
    if (s.wage) say(de ? "bei " + euro(buy.wage) + " pro Stunde" : "at " + euro(buy.wage) + " per hour", -13, 30, paper, sans, 410);
    if (s.hand) say(asTime(Math.round(s.hand), de), 79, 58, buy === tools.dearer ? "#ffa681" : moss);
    if (buy === tools.dearer && s.hand === buy.minutes) say(de ? "1 Std. 15 Min. länger" : "1 h 15 min longer", 148, 29, paper, sans);
  } else {
    say(de ? "Hobel für 125 €" : "A €125 plane", -86, 45, paper);
    if (s.valued) {
      say(euro(buy.net + buy.price) + (de ? " nach Kosten" : " after costs"), -18, 32, paper, sans);
      say(euro(Math.abs(buy.net)) + (buy.net >= 0 ? de ? " übrig" : " left" : de ? " fehlen" : " short"), 59, 49, buy.net >= 0 ? moss : "#ffad85");
      if (s.hand) say(asTime(Math.round(s.hand), de) + (de ? " bei 20 €/Std." : " at €20/h"), 136, 32, gold, sans);
    }
  }
}
