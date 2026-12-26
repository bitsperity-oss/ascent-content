// A daily close is one point of light, first in date order and then
// in order of magnitude. Keep the date, rank and colour on the same
// object. The nearest point on either side of the centre is rank ± 1.
import { glow, isCalm, mix, oval, smooth, spark, tau } from "../../shared/together/print.js";
import { letter, sans } from "../../shared/together/typeset.js";
import { periods } from "./figures.js";

const { sin, cos, abs, min, max, PI, floor } = Math;
const sun = "#ffda8b", foam = "#ecf8ee", dim = "#b4cbd7";
const palette = ["#6b9ca1", "#83bfbd", "#99d6cf", "#a9e3da", "#ffe29a"];
const bands = periods.map(p => {
  const groups = palette.map(() => []);
  for (const point of p.days) {
    const { rank, date, year, size } = point;
    // Seven rows per year, with a little space between the years.
    // 1,278 lights per wing, eighteen rows of seventy-one.
    const delta = rank - p.centre;
    const column = floor((abs(delta) - 1) / 18);
    const band = size > 1000 ? 4 : min(3, floor(rank / p.days.length * 4));
    groups[band].push({
      day: floor(date / 7) / 52, row: (year * 8 + date % 7) / 54,
      phase: 2.71 * (date + year * 367), centre: !delta,
      side: Math.sign(delta), u: column / 70,
      v: (((abs(delta) - 1) % 18) / 17 - .5) * 2,
    });
  }
  return groups;
});

function fade(c, alpha, paint) {
  if (alpha <= 0) return;
  c.save();
  c.globalAlpha *= alpha;
  paint();
  c.restore();
}

function group({ c, w, h, t }, s, de, i, vertical) {
  const year = periods[i].year, years = year + " – " + (year + 6);
  const mid = w / 2;
  const span = min(vertical ? w * .91 : w * .454, (vertical ? 1 : .86) * h);
  const offset = vertical ? mid : mid + (i ? 1 : -1) * (span / 2 + w * .024);
  const age = vertical ? .21 + i * .333 : .247;
  const top = h * (age + (vertical ? .042 : .064));
  const depth = h * (vertical ? .205 : .365);
  const left = offset - span * .5 + min(81, span * .154);
  const wide = offset + span * .467 - left;
  const dy = depth / 54, dx = wide / 52;
  const label = vertical ? 35 : 32;
  const value = i ? s.later : s.earlier;
  const number = periods[i].jumps + (de ? " Tage" : " days");
  const calendar = 1 - smooth(s.order / .33);
  fade(c, calendar, () => {
    letter(c, years, vertical ? offset - span * .25 : offset, h * age, label, foam, span * .47, sans);
    for (let k = 0; k < 7; k++) {
      const y = top + dy * (k * 8 + 3);
      letter(c, String(year + k), left - 12, y, vertical ? 24 : 20, dim, min(70, span * .13), sans, "right");
    }
    fade(c, value, () => {
      const x = vertical ? offset + span * .23 : offset;
      const y = vertical ? h * age : h * .757;
      glow(c, x, y, 143, "#efbb6c29", "#eeaf6400", 43);
      letter(c, number, x, y, vertical ? 39 : 42, sun, span * .49);
    });
  });

  // One axis for both sorted sets. The middle stays in the same place
  // on rotation. The column nearest it contains the closest neighbours.
  const cy = h * (vertical ? .342 + i * .338 : .356 + i * .314);
  const gap = min(66, w * .069);
  const wing = w * .442 - gap;
  const height = min(56, h * .047, w * .05);
  const drift = isCalm ? 0 : t * .85;
  const hue = i ? "#a6cfff" : "#b0e5cf";
  const sorted = smooth((s.order - .62) / .38);
  fade(c, sorted, () => {
    glow(c, mid, cy, w * .46, i ? "#739cf21f" : "#92dbb821", "#0b264400", height * 2);
    letter(c, years, mid, cy - h * .095, vertical ? 35 : 29, foam, w * .6, sans);
    const y = cy + h * .101;
    fade(c, s.centre, () => {
      for (const sign of [-1, 1]) {
        const half = periods[i].centre.toLocaleString(de ? "de" : "en");
        const x = mid + sign * (wing * .56 + gap);
        letter(c, half, x, y, vertical ? 33 : 26, hue, wing * .72, sans);
      }
    });
    const read = i ? s.second : s.first;
    fade(c, read, () => {
      const size = periods[i].median.toLocaleString(de ? "de" : "en", { minimumFractionDigits: 2 });
      letter(c, size + " %", mid, y, vertical ? 47 : 40, sun, w * .34);
    });
  });

  const rad = min(dy * .34, dx * .37, 2.09);
  const end = min(wing / 71 * .38, 2.12);
  for (let j = 0; j < bands[i].length; j++) {
    const large = j === palette.length - 1;
    const emphasis = s.large * (1 - sorted * .8);
    const density = large ? 1 : 1 - .5 * emphasis;
    function field(draw, fraction) {
      fade(c, density * fraction, () => {
        c.beginPath();
        for (const p of bands[i][j]) {
          const first = s.days === 1 ? 1 : isCalm ? s.days : smooth(3 * s.days - p.day * 1.4 - p.row * .6);
          if (!first) continue;
          const k = draw === 1 || draw === 0 ? draw : smooth(draw * 1.68 - p.row * .38 - p.day * .3);
          const x0 = left + p.day * wide, y0 = top + p.row * depth;
          const x1 = mid + p.side * (gap + p.u * wing);
          const billow = sin(PI * p.u);
          const wave = cos(p.u * 6.7 + i + drift) * billow * .18;
          const y1 = p.centre ? cy : cy + height * (p.v * (.56 + .48 * billow) + wave);
          const flight = sin(PI * k);
          const x = mix(x0, x1, k) + flight * 55 * sin(p.phase);
          const y = mix(y0, y1, k) - flight * (57 + 45 * cos(p.phase)) + (isCalm ? 0 : (1 - first) * 36);
          const r = first * mix(rad, end, k) * (large ? 1 + .58 * emphasis : 1);
          c.moveTo(x + r, y);
          c.arc(x, y, r, 0, tau);
        }
        // The first grains turn from teal to gold in time with their halos.
        c.fillStyle = large
          ? `rgb(${mix(169, 255, s.large)} ${mix(227, 226, s.large)} ${mix(218, 154, s.large)})`
          : palette[j];
        c.fill();
      });
    }
    if (isCalm) {
      // Dissolve directly between the two layouts. A fade to the empty
      // night would briefly remove all of the evidence during the sort.
      field(0, 1 - s.order);
      field(1, s.order);
    } else {
      field(s.order, 1);
    }
  }

  // A warm corona marks the rare days in each calendar. The core stays
  // intact while the corona fades for the rearrangement.
  fade(c, calendar * s.large, () => {
    for (const p of bands[i][4]) {
      const x = left + p.day * wide, y = top + p.row * depth;
      const warm = isCalm ? 1 : 1 + .16 * sin(drift * 1.22 + p.phase);
      glow(c, x, y, 11 * warm, "#ffd071a8", "#f79c3900");
      oval(c, x, y, rad * 1.42, rad * 1.42, "#fff1bd");
    }
  });
  fade(c, sorted * s.centre, () => {
    const breath = isCalm ? 1 : 1 + .05 * sin(drift * 2.3);
    const r = gap * .49 * breath;
    glow(c, mid, cy, r * 2.13, "#ffc967b2", "#ffc17000");
    c.beginPath();
    c.arc(mid, cy, r, 0, tau);
    c.strokeStyle = "#ffdf9f9e";
    c.lineWidth = 1.36;
    c.stroke();
    spark(c, mid, cy, r * .86);
    oval(c, mid, cy, r * .16, r * .16, "#fff7e2");
  });
}

export function lights(frame, s, de) {
  const { c, w, h } = frame;
  const vertical = w < h * 1.19;
  const first = de ? "Ein Punkt, ein Tag" : "One dot for each day";
  const large = de ? "Mehr als 10 % an einem Tag" : "More than 10% in one day";
  const order = de ? "Nach Größe geordnet" : "In order of size";
  const middle = de ? "Der Punkt in der Mitte" : "The dot in the middle";
  const text = s.order > .5 ? s.centre > .5 ? middle : order : s.large > .5 ? large : first;
  const transition = max(sin(PI * s.large), sin(PI * s.centre), sin(PI * s.order));
  const label = de ? "Bitstamp · BTC/USD · je 2.557 Tage" : "Bitstamp · BTC/USD · 2,557 days each";
  const measure = de ? "Median · Bewegung zum Vortag" : "Median · size of the daily move";
  fade(c, 1 - transition, () => {
    letter(c, text, w / 2, h * .091, vertical ? 53 : 47, foam, w * .91);
    letter(c, s.centre > .5 ? measure : label, w / 2, h * .148, vertical ? 32 : 26, s.centre > .5 ? sun : dim, w * .87, sans);
  });
  for (let i = 0; i < 2; i++) group(frame, s, de, i, vertical);
}
