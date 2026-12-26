// Two prints from the very same negative. Even the tear belongs to both.
// Amara compares the complete identifier with the copy from breakfast.
import { colors, glow, isCalm, line, mix, oval, plane, print, random, smooth, spark, tooth } from "../../shared/together/print.js";
import { sound } from "../../shared/together/sound.js";
import { pictures } from "./card.js";
import { drawKey } from "./key.js";

function cloth(c, w, h) {
  const dice = random(71);
  c.fillStyle = colors(c.createLinearGradient(0, 0, w * 0.64, h), [[0, "#35494a"], [0.61, "#10262f"], [1, "#071522"]]);
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < 17; i++) {
    const x = dice() * w;
    const beam = colors(c.createLinearGradient(x, 0, x + 250, h), [[0, "#ffecbc12"], [1, "#ffde8e00"]]);
    plane(c, [x, 0, x + dice() * 65, 0, x + 470, h, x + 390, h], beam);
  }
  for (let i = 0; i < 1800; i++) {
    const x = dice() * w, y = dice() * h;
    oval(c, x, y, 0.3 + dice() * 1.8, 0.4 + dice() * 1.4, dice() > 0.5 ? "#f5c28252" : "#fffcdb35");
  }
  tooth(c, w, h, 0.09);
}
function profile(c, name, candidate, language, scan, matched, imprint) {
  const w = 428, h = 448;
  c.fillStyle = "#ece1cb";
  c.shadowBlur = 33;
  c.shadowOffsetY = 16;
  c.shadowColor = "#01121c94";
  c.beginPath();
  c.roundRect(-w / 2, -h / 2, w, h, 7);
  c.fill();
  c.shadowBlur = c.shadowOffsetY = 0;
  c.save();
  c.beginPath();
  c.rect(-w / 2, -h / 2, w, h);
  c.clip();
  c.fillStyle = colors(c.createLinearGradient(-160, -295, 148, 50), [[0, "#fffbe9"], [0.65, "#f5eedb"], [1, "#ebdbc1"]]);
  c.fillRect(-w / 2, -h / 2, w, h);
  c.translate(-w / 2, -h / 2);
  tooth(c, w, h, 0.063);
  c.restore();
  c.save();
  c.beginPath();
  c.rect(-83, -195, 166, 166);
  c.clip();
  c.drawImage(pictures, 0, 280, 240, 240, -83, -195, 166, 166);
  plane(c, [84, -92, 63, -87, 67, -84, 42, -80, 71, -82, 68, -85, 84, -86], "#fbf6e5");
  c.restore();
  c.fillStyle = "#1e3437";
  c.textAlign = "center";
  c.font = "480 36px Fraunces";
  c.fillText("Nora Lind", 0, 16);
  line(c, [-182, 38, 182, 38], "#90765b75", 1.3);
  c.font = '23px "Plex Mono"';
  const lines = candidate.match(/.{1,21}/g);
  for (let i = 0; i < lines.length; i++) {
    const base = 78 + i * 31;
    const seen = smooth((scan * 3 - i) * 1.4);
    c.fillStyle = "#23444a";
    c.fillText(lines[i], 0, base);
    if (seen) {
      c.save();
      c.globalAlpha *= seen;
      const match = lines[i] === name.slice(i * 21, i * 21 + 21);
      line(c, [-151, base + 6, 151, base + 6], match ? "#32766c" : "#aa5941", 1.65);
      c.restore();
    }
  }
  if (scan > 0 && scan < 1 && !isCalm) {
    const y = 44 + 106 * scan;
    glow(c, 0, y, 200, "#fba22aae", "#ffcb6700", 22);
    line(c, [-177, y, 177, y], "#fff8d5", 2);
  }
  if (imprint) {
    c.save();
    c.globalAlpha *= imprint;
    const ink = matched ? "#18645a" : "#913e2c";
    c.fillStyle = ink;
    c.font = '610 24px "Plex Sans"';
    const de = language === "de";
    const label = matched ? (de ? "Stimmt überein" : "Exact match") : (de ? "Andere Kennung" : "Different key");
    const x = -c.measureText(label).width / 2 - 15;
    if (matched) line(c, [x - 3, 186, x + 4, 193, x + 17, 176], ink, 3.8);
    else {
      line(c, [x, 178, x + 14, 192], ink, 3.3);
      line(c, [x + 14, 178, x, 192], ink, 3.3);
    }
    c.fillText(label, 15, 194);
    c.restore();
  }
}

export async function compare(film, teller, words, saved) {
  const keys = [drawKey().name, saved];
  let turn = 0, scan = 0, imprint = 0;
  const shot = print(film, "twins", ({ c, w, h, t, tall, cache }) => {
    cache("satin", (g) => cloth(g, w, h));
    const s = tall ? Math.min((h * 0.66) / 942, w / 472) : Math.min(w / 1045, h * 0.59 / 448);
    const center = h * 0.448;
    const spread = 245 * s;
    const angle = isCalm ? 0 : (1 - scan) * 0.047;
    const de = words.language === "de";
    // A ribbon from the original contact to the matching card.
    c.save();
    c.globalAlpha = smooth(scan * 4);
    const top = center - (tall ? 480 : 242) * s;
    c.textAlign = "center";
    c.fillStyle = "#ffe6b4";
    c.font = '500 ' + Math.min(Math.max(22, s * 25), 41) + 'px "Plex Sans"';
    c.fillText(de ? "Vergleich mit Amaras Kontakt" : "Checking Amara’s saved contact", w * 0.5, top - 26);
    c.restore();
    for (let i = 0; i < 2; i++) {
      const shown = i ? turn : 1;
      if (!shown) continue;
      const dir = i ? 1 : -1;
      const reach = isCalm ? 1 : turn;
      const x = w / 2 + (tall ? 0 : dir * spread * reach);
      const y = center + (tall ? spread * dir * reach : 0);
      c.save();
      c.translate(x, y);
      c.rotate(angle * dir * (i ? 1.5 : 1));
      c.scale(s, s);
      c.globalAlpha = shown;
      if (keys[i] === saved) {
        glow(c, 0, 0, 398, "rgba(255,215,112," + imprint * 0.78 + ")", "#ffbe4400");
      }
      profile(c, saved, keys[i], words.language, scan, keys[i] === saved, imprint);
      if (keys[i] === saved && imprint) spark(c, 186, -170, 15 * imprint, "#bf7722");
      c.restore();
    }
    if (!isCalm) for (let j = 0; j < 52; j++) {
      const a = j * 2.71;
      const x = (w * 0.5 + w * Math.cos(a) + 1.1 * w + t * 5) % w;
      const y = h * ((Math.sin(a * 1.6) + 1 + t * 0.018) % 1);
      const r = 1.1 + Math.cos(a * 1.83 + t);
      oval(c, x, y, r, r, "#ffdf973f");
    }
  });
  teller.ready("twins", "compare", "take");
  void sound.cue("page");
  await shot.fade(1, 0.67);
  const two = teller.tell("twins", { rest: 0.5 });
  await film.wait(teller.at("twins", words.language === "de" ? "Zweimal" : "Two"));
  void sound.cue("page", { pan: 0.3 });
  await film.during(1.34, (k) => (turn = smooth(k)));
  await two;
  const found = teller.tell("compare", { rest: 0.85 });
  film.comparison = keys.map((candidate) => candidate === saved);
  await film.wait(teller.at("compare", words.language === "de" ? "öffentlichen" : "public"));
  await film.during(2.4, (k) => (scan = smooth(k)));
  void sound.note("glass", 78, { loud: 0.16, wet: 0.7 });
  await film.during(0.45, (k) => (imprint = smooth(k)));
  await found;
  await shot.fade(0);
  shot.remove();
}
