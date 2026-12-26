// The same ten payments need only two people. A different question:
// what is the best price still available after a market order for three?
import { colors, glow, isCalm, line, mix, oval, random, smooth, spark, tau, tooth } from "../../shared/together/print.js";
import { arc, letter, sans, serif } from "../../shared/together/typeset.js";
import { roles, ember } from "./frost.js";
import { annual, books } from "./figures.js";
import { lights } from "./lights.js";

const { sin, cos, min, max, PI, floor } = Math;
const sun = "#ffda8b", foam = "#ecf8ee", moss = "#a7e4c6", lake = "#a9e3fa", dim = "#b4cbd7";
const palette = [sun, moss, lake];

function water(c, w, h) {
  const d = random(742);
  c.fillStyle = colors(c.createLinearGradient(0, 0, w * 0.6, h), [[0, "#09162f"], [0.6, "#133b47"], [1, "#07182f"]]);
  c.fillRect(0, 0, w, h);
  glow(c, w * 0.5, h * 0.4, w * 0.68, "#24565c", "#06132970", h * 0.65);
  for (let i = 0; i < 65; i++) {
    c.save();
    const x = w * 0.34 + sin(0.06 * i) * w * 0.27;
    const y = h * 0.42 + i * 0.0061 * h;
    c.translate(x, y);
    c.rotate(-0.15);
    c.beginPath();
    c.ellipse(0, 0, w * (0.32 + i * 0.01), h * (0.13 + i * 0.009), 0, 0, tau);
    c.strokeStyle = i % 4 ? "#83c9e016" : "#b8e4e518";
    c.lineWidth = d() * 1.7 + 0.25;
    c.stroke();
    c.restore();
  }
  for (let i = 0; i < 740; i++) {
    const x = w * d(), y = h * d();
    oval(c, x, y, d() * 1.8, d() * 1.8, "#dce8c84a");
    if (i % 7 === 0) glow(c, x, y, d() * 17, "#ffcb7022");
  }
  tooth(c, w, h, 0.073);
}

function strands({ c, w, h, tall, t }, s, de) {
  const x = w / 2;
  const band = min(1100, 0.88 * w);
  const a = 0.5 * (w - band);
  const top = h * 0.14;
  const height = min(860, h * 0.4);
  const time = isCalm ? 1 : t;
  const f = s.overlap;
  letter(c, de ? "Ein möglicher Weg" : "One possible path", x, top, tall ? 68 : 60, foam, band);
  const label = de ? "Monetarisierung" : "Monetisation";
  letter(c, label, x, top + (tall ? 84 : 62), tall ? 45 : 30, sun, band, sans);
  for (let i = 0; i < 3; i++) {
    const base = h * 0.5 + (i - 1) * height * 0.43;
    const u = smooth(s.roles * 4.5 - i * 0.95);
    c.save();
    c.globalAlpha *= u;
    const is = palette[i];
    const x1 = a + mix(0.035 + i * 0.314, 0.018 + i * 0.084, f) * band;
    const x2 = a + mix(0.258 + i * 0.314, 0.817 + i * 0.073, f) * band;
    const y = base + (tall ? 26 : 20);
    const stop = mix(x1, x2, u);
    const yAt = (v, j) => y + (j - 4.5) * 2.8 * sin(PI * v) + 10 * sin((2 * v + 0.35 * i) * PI + 0.7 * time) * sin(PI * v);
    for (let j = 0; j < 10; j++) {
      const flow = [];
      for (let k = 0; k <= 60; k++) flow.push(mix(x1, stop, k / 60), yAt(k / 60, j));
      line(c, flow, is + (j % 4 ? "7b" : "c7"), j % 4 ? 1.5 : 2);
    }
    for (let j = 0; j < 10; j++) {
      const v = (0.1 * j + time * 0.043) % 1;
      const px = mix(x1, stop, v), py = yAt(v, j);
      glow(c, px, py, 32, is + "86");
      oval(c, px, py, 3.5, 3.5, is);
    }
    spark(c, stop, y, 13, is);
    glow(c, x1, y, 22, is + "7a");
    oval(c, x1, y, 6, 6, is);
    const title = roles[i][de ? 0 : 1];
    const m = tall ? band * 0.57 : min(band * 0.44, 435);
    const center = min(w - a - m * 0.5, max(a + m * 0.5, (x1 + stop) * 0.5));
    letter(c, title, center, base - (tall ? 38 : 28), tall ? 51 : 41, is, m);
    c.restore();
  }
}

function circulation({ c, w, h, tall, t }, s, de) {
  const { passes, people } = s;
  const count = floor(passes);
  const u = isCalm ? count : passes;
  const r = min(413, w * 0.307), rh = min(h * 0.16, r * 0.69);
  const mid = w / 2, base = h * 0.462;
  const nameY = base + rh + (tall ? 61 : 39);
  const title = de ? "Immer dieselben Sats" : "The very same sats";
  letter(c, title, mid, h * 0.155, tall ? 59 : 56, foam, w * 0.92);
  letter(c, de ? "an einem Tag" : "in one day", mid, h * 0.155 + (tall ? 75 : 58), tall ? 44 : 33, dim, w * 0.85, sans);
  c.save();
  c.beginPath();
  c.ellipse(mid, base, r, rh, 0, 0, tau);
  c.setLineDash([1.5, 11]);
  c.strokeStyle = "#b1d5e999";
  c.lineWidth = 2.8;
  c.stroke();
  c.restore();
  const at = (turn) => [mid - r * cos(PI * turn), base - rh * sin(PI * turn)];
  for (let i = 0; i < 2; i++) {
    const [x, y] = at(i);
    const color = i ? moss : sun;
    const flash = count % 2 === i ? 1 - (u - count) : 0;
    for (let j = 0; j < 7; j++) {
      c.beginPath();
      c.ellipse(x, y, 44 + j * 7, 44 + j * 7, 0, 0, tau);
      c.strokeStyle = color + (j === 0 ? "ca" : "33");
      c.lineWidth = j === 0 ? 2 : 1;
      c.stroke();
    }
    glow(c, x, y, 133 + flash * 47, color + "50");
    // The coin returns along the lower arc. Keep both names clear of it,
    // also on a phone where the orbit is taller and the type larger.
    line(c, [x, y + 95, x, nameY - (tall ? 38 : 32)], color + "6d", 1.5);
    letter(c, i ? "Tomás" : "Nora", x, nameY, tall ? 50 : 43, color, w * 0.27);
  }
  for (let j = 0; j < 19 && u > 0 && u < 10; j++) {
    const [x, y] = at(u - (19 - j) * 0.014);
    oval(c, x, y, j * 0.37, j * 0.37, "#ffe39195");
  }
  const [x, y] = at(u);
  ember(c, x, y, 34, isCalm ? 0 : -PI * u);
  spark(c, x + 24, y - 25, isCalm ? 8 : 10 + 3 * sin(2 * t));
  letter(c, String(count), mid, base - 16, 106, sun);
  letter(c, de ? count === 1 ? "Zahlung" : "Zahlungen" : count === 1 ? "payment" : "payments", mid, base + 52, tall ? 35 : 32, foam, r * 1.25, sans);
  c.globalAlpha *= people;
  letter(c, de ? "2 Menschen" : "2 people", mid, max(h * 0.738, nameY + 78), tall ? min(65, h * .061) : 48, foam, w * 0.88);
}

function stairs({ c, w, h, tall }, s, de) {
  const mid = w / 2;
  const sold = min(3, floor(s.sold * 3.14));
  const top = h * (tall ? 0.129 : 0.114);
  letter(c, de ? "Verkauf von je 3 Einheiten" : "Selling 3 units in each market", mid, top, tall ? 53 : 51, foam, w * 0.89);
  const caption = de ? "Je 1 Einheit pro Gebot · Startkurs 100" : "One unit per bid · initial price 100";
  letter(c, caption, mid, top + (tall ? 78 : 57), tall ? 35 : 29, dim, 0.91 * w, sans);
  const r = min(w * 0.228, 318);
  const base = h * (tall ? 0.37 : 0.386);
  const delta = min(h * 0.012, 19.5);
  const gap = r * 0.568;
  for (let i = 0; i < 2; i++) {
    c.save();
    const x = mid + (r * 1.065) * (i === 0 ? -1 : 1);
    const offers = books[i];
    const hue = palette[1 - i];
    const left = x - gap, right = x + gap;
    const label = (de ? "Markt " : "Market ") + (i ? "B" : "A");
    letter(c, label, x, h * 0.282, tall ? 48 : 36, hue, 1.8 * r);
    line(c, [x - r * 0.95, base, x + r * 0.95, base], "#c8eef788", 1.6);
    for (const [j, bid] of offers.entries()) {
      const progress = smooth((s.bids - j * 0.115 - i * 0.39) * 3.5);
      const px = mix(left, right, j / 2);
      const py = base + (100 - bid) * delta;
      const active = sold > j;
      const sale = smooth(s.sold * 3.14 - j);
      c.save();
      c.globalAlpha *= progress;
      const bottom = base + 21.6 * delta;
      const lift = colors(c.createLinearGradient(px, py, px, bottom), [[0, hue + (active ? "99" : "46")], [1, hue + "00"]]);
      c.fillStyle = lift;
      c.fillRect(px - gap * 0.41, py, gap * 0.82, bottom - py);
      line(c, [px - gap * 0.41, py, px + gap * 0.41, py], hue, active ? 5.4 : 2.8);
      letter(c, String(bid), px, py - 31, 40, active ? hue : foam, gap * 0.94, sans);
      if (sale > 0) {
        const yy = py - (isCalm ? 0 : 94 * (1 - sale));
        glow(c, px, yy, 68, hue + "97");
        spark(c, px, yy, 14, foam);
      }
      c.restore();
    }
    if (sold) {
      const last = offers[sold - 1];
      letter(c, "100 → " + last, x, h * 0.705, tall ? 54 : 51, hue, 1.7 * r, serif);
    }
    c.restore();
  }
  c.save();
  c.globalAlpha *= s.depth;
  letter(c, de ? "Markttiefe · ein Beispiel" : "Market depth · an example", mid, h * 0.793, tall ? 40 : 30, dim, w * 0.94, sans);
  c.restore();
}

function waves({ c, w, h, tall, t }, s, de) {
  const x = w / 2;
  const titleY = h * 0.099;
  letter(c, de ? "Kursschwankungen" : "Price volatility", x, titleY, tall ? 68 : 54, foam, w * 0.89);
  const caption = "BTC/USD · Bitstamp · " + (de ? "annualisiert" : "annualised");
  letter(c, caption, x, titleY + (tall ? 79 : 53), tall ? 39 : 30, dim, w * 0.88, sans);

  const first = 2012, right = min(0.94 * w, x + 616), left = w - right + 69;
  const base = h * (tall ? 0.601 : 0.595);
  const amp = (base - h * 0.247) / 150;
  const width = (right - left) / annual.length;
  const at = (i) => left + width * (i + 0.5);
  for (const n of [0, 50, 100, 150]) {
    const y = base - n * amp;
    line(c, [left + 1, y, right, y], n ? "#d0eff433" : "#badee58a", n ? 1.4 : 2);
    letter(c, n + " %", left - 11, y, tall ? 31 : 25, dim, 88, sans, "right");
  }
  const short = s.rise > 0.5;
  const compare = short ? [11, 12] : [1, 13];
  const time = isCalm ? 0 : t;
  for (const [i, amount] of annual.entries()) {
    const show = smooth(s.years * 3.2 - i * 0.157);
    const x = at(i);
    const k = compare.includes(i) ? s.compare : 0;
    const hue = k ? sun : lake;
    const top = base - amp * amount * (isCalm ? 1 : show);
    const a = width * 0.48;
    c.save();
    c.globalAlpha *= show * (1 - 0.53 * (s.compare - k));
    // The highest point is fixed to the measured value, even as the
    // tail and the reflection move. No smoothed or interpolated years.
    const bottom = base - top;
    const curve = new Path2D();
    curve.moveTo(x - a, base);
    curve.bezierCurveTo(x - 0.52 * a, base - bottom * 0.065, x - 0.86 * a, top, x, top);
    curve.bezierCurveTo(x + 0.78 * a, top, x + 0.44 * a, top + bottom * 0.86, x + a, base);
    c.fillStyle = colors(c.createLinearGradient(0, top, 0, base + 1), [[0, hue + "ef"], [0.57, hue + "7a"], [1, hue + "21"]]);
    c.fill(curve);
    c.strokeStyle = hue;
    c.lineWidth = k ? 3.6 : 1.7;
    c.stroke(curve);
    c.save();
    c.clip(curve);
    for (let j = 0; j < 17; j++) {
      const y = top + (0.17 + 0.053 * j) * bottom;
      const swell = (2 * j + i + time) * 0.75;
      arc(c, x - a, y - a * 0.69, x + a, y + sin(swell) * 6, x + a, y + a * 0.55, hue + "a8", 1.3);
    }
    c.restore();
    glow(c, x, top + 1, (k ? 2 : 1) * width, hue + "55");
    oval(c, x, top, k ? 6.7 : 3.6, k ? 6.7 : 3.6, foam);
    if (k) spark(c, x, top, 14, sun);
    c.restore();
    const labelEvery = width < 72 ? 3 : 2;
    if (i === 0 || i === 13 || (i % labelEvery === 0 && i < 12)) {
      letter(c, String(first + i), x, base + (tall ? 38 : 32), tall ? 29 : 25, dim, 79, sans);
    }
  }
  if (s.compare) {
    c.save();
    c.globalAlpha *= s.compare * (1 - Math.sin(s.rise * PI));
    const numbers = compare.map((i) => annual[i].toLocaleString(de ? "de" : "en", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " %");
    const gap = min(319, w * 0.22);
    const y = h * (tall ? 0.734 : 0.715);
    for (let i = 0; i < 2; i++) {
      const px = x + (2 * i - 1) * gap;
      letter(c, String(first + compare[i]), px, y - (tall ? 42 : 16), tall ? 39 : 27, foam, gap * 1.5, sans);
      letter(c, numbers[i], px, y + 32, tall ? 57 : 47, sun, gap * 1.65);
    }
    letter(c, short ? "↗" : "↘", x, y + 18, tall ? 66 : 58, sun, 86, sans);
    c.restore();
  }
}

export function twoMarkets(frame, s, de) {
  const { c, w, h, cache } = frame;
  c.save();
  c.globalAlpha *= smooth(s.roles * 4);
  cache("water", (g) => water(g, w, h));
  c.restore();
  const draw = (value, illustration) => {
    if (value <= 0) return;
    c.save();
    c.globalAlpha *= value;
    illustration(frame, s, de);
    c.restore();
  };
  draw(s.roles * (1 - s.speed), strands);
  draw(s.speed * (1 - s.book), circulation);
  draw(s.book * (1 - s.chart), stairs);
  draw(s.chart * (1 - s.calendar), waves);
  draw(s.calendar, lights);
}
