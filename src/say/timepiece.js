// An enamel clock. The hour and minute hands are driven by the two actual
// created_at values that were checked. Each cut in the bezel is one signed byte.
import { colors, glow, isCalm, line, mix, oval, plane, print, random, smooth, spark, tau, tooth } from "../../shared/together/print.js";

const stamp = (event) => new Date(event.created_at * 1000).toISOString().slice(11, 16);
const gold = "#fbda96";
const green = "#86dbcf";

function enamel(g, sig) {
  const brass = colors(g.createLinearGradient(-137, -220, 195, 207), [
    [0, "#533f35"], [0.18, "#fcf2ce"], [0.2, "#f5cf81"], [0.45, "#9d6841"], [0.62, "#51382c"], [0.79, "#dd9457"], [1, "#fae4a0"],
  ]);
  const face = colors(g.createRadialGradient(-32, -98, 10, 0, 0, 231), [
    [0, "#385657"], [0.3, "#224047"], [0.85, "#102732"], [1, "#06111b"],
  ]);
  g.save();
  g.shadowColor = "#020909ed";
  g.shadowOffsetY = 18;
  g.shadowBlur = 44;
  oval(g, 0, 0, 239, 239, brass);
  g.restore();
  oval(g, 0, 0, 228, 228, face);
  for (const [radius, color] of [[236, "#453021"], [233, "#cd996d"], [220, gold], [213, "#c78e58"], [183, "#8c7c53"], [143, "#ab8848"], [96, "#ac945842"]]) {
    g.beginPath();
    g.arc(0, 0, radius, 0, tau);
    g.strokeStyle = color;
    g.lineWidth = 0.9;
    g.stroke();
  }
  g.save();
  g.rotate(tau / 256);
  for (let i = 0; i < 64; i++) {
    const byte = parseInt(sig.slice(2 * i, 2 * i + 2), 16);
    const y = 110 + byte * 0.122;
    line(g, [0, -104, 0, -y], "#d9c79d63", 1.1);
    oval(g, 0, -y, 1.25, 1.25, "#ffddac");
    g.rotate(tau / 64);
  }
  g.restore();
  for (let i = 0; i < 60; i++) {
    g.save();
    g.rotate(i * tau / 60);
    line(g, [0, -206, 0, i % 5 ? -198 : -189], i % 5 ? "#f5deaa8a" : gold, i % 5 ? 1.8 : 3.5);
    if (i % 5 === 0) spark(g, 0, -165, 6, gold);
    g.restore();
  }
  // Twin leaf springs hand engraved into the inner ring.
  g.save();
  for (let i = 0; i < 24; i++) {
    g.strokeStyle = "#90cfbf46";
    g.lineWidth = 1;
    g.beginPath();
    g.ellipse(0, -67, 7, 27, -0.37, 0, tau);
    g.stroke();
    g.rotate(tau / 24);
  }
  g.restore();
  g.textAlign = "center";
  g.font = "500 18px Plex Sans";
  g.fillStyle = "#f4ddac";
  g.fillText("UTC", 0, -36);
}

function hands(c, seconds, ink) {
  function hand(angle, span, weight) {
    c.save();
    c.rotate(angle);
    c.shadowColor = "#070b0d";
    c.shadowOffsetY = 4;
    c.shadowBlur = 7;
    plane(c, [-weight, 17, -weight, -span * 0.68, 0, -span, weight, -span * 0.68, weight, 17, 0, 28], ink);
    line(c, [0, 20, 0, -span * 0.86], "#ffffffad", 1.3);
    c.restore();
  }
  hand(seconds / 43200 * tau, 123, 6.7);
  hand(seconds / 3600 * tau, 198, 4.3);
}

export function timepiece(film, words, signed, corrected, valid) {
  let k = 0;
  const shot = print(film, "clock", ({ c, w, h, tall, cache, t }) => {
    const de = words.language === "de";
    const scale = Math.min(1.38, h / (tall ? 1470 : 780), w / (tall ? 740 : 1140));
    const x = w * (tall ? 0.50 : 0.303), y = h * (tall ? 0.292 : 0.448);
    cache("enamel", (g) => {
      g.fillStyle = "#05161b";
      g.fillRect(0, 0, w, h);
      glow(g, x, y, h, "#315156", "#05161b");
      const dice = random(631);
      for (let i = 0; i < 780; i++) {
        const a = dice() * tau, r = 248 * scale + dice() ** 2 * h * 0.87;
        oval(g, x + Math.sin(a) * r, y - Math.cos(a) * r, 0.7 + dice(), 0.5 + dice(), "#f4c18a64");
      }
      g.save();
      g.translate(x, y);
      g.scale(scale, scale);
      enamel(g, signed.sig);
      g.restore();
      tooth(g, w, h, 0.095);
    });
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);
    hands(c, signed.created_at, gold);
    c.globalAlpha = smooth(k * 3);
    hands(c, mix(signed.created_at, corrected.created_at, isCalm ? 1 : smooth(k)), green);
    c.globalAlpha = 1;
    oval(c, 0, 0, 11, 11, gold);
    oval(c, 0, 0, 5, 5, "#4b3631");
    const a = -0.61 + (isCalm ? 0 : t * 0.064);
    const px = 234 * Math.sin(a), py = -234 * Math.cos(a);
    glow(c, px, py, 66, "#ffcb8478");
    spark(c, px, py, 10, "#fffce7");
    c.restore();

    c.save();
    c.translate(tall ? w / 2 : w * 0.71, tall ? y + scale * 306 : y - scale * 132);
    c.scale(scale, scale);
    c.textAlign = "center";
    for (let i = 0; i <= 1; i++) {
      if (i) {
        c.globalAlpha = smooth((k - 0.18) * 1.8);
        c.translate(0, 192);
        line(c, [-130, -40, 130, -40], "#f4c18a61");
      }
      c.font = "500 29px Plex Sans";
      c.fillStyle = "#fff4dc";
      c.fillText(i ? (de ? "Korrigierte Kopie" : "Corrected copy") : (de ? "Jonas’ Uhr" : "Jonas’s clock"), 0, 0);
      c.fillStyle = i ? green : gold;
      c.font = "500 68px Fraunces";
      c.fillText(stamp(i ? corrected : signed), 0, 71);
      c.fillStyle = "#fff4dc";
      c.font = "500 29px Plex Sans";
      c.fillText((i ? valid.changed : valid.original) ? (de ? "✓  Unterschrift gültig" : "✓  Valid signature") :
        (de ? "×  Unterschrift ungültig" : "×  Invalid signature"), 0, 114, 480);
    }
    c.restore();
  });
  return { ...shot, reveal: () => film.during(1.38, (n) => (k = n)) };
}
