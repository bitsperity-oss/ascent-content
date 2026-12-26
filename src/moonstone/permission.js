// Presses in a repeatable example. The two requests belong to the same
// client. A one-off approval applies to a single pending request, even
// when a later one has the same words. A kind grant has no content filter.
import { colors, glow, isCalm, line, oval, print, random, smooth, spark, tau, tooth } from "../../shared/together/print.js";

export function permissions(request, once) {
  let used = false;
  return (next) => {
    if (once) {
      if (used || request !== next) return false;
      used = true;
      return true;
    }
    return request.app === next.app && request.kind === next.kind;
  };
}

function fibres(c, w, h, light) {
  const d = random(9827);
  for (let i = 0; i < 1800; i++) {
    const x = d() * w;
    const y = d() * h;
    line(c, [x, y, x + d() * 9 - 5, y + d() * 5 - 2], light ? "#4c422a10" : "#b2eafa0c", d() + 0.3);
  }
  tooth(c, w, h, light ? 0.072 : 0.13);
}

function seal(c, path, k) {
  c.save();
  c.scale(isCalm ? 1 : 1 + (1 - smooth(k)) * 0.46, isCalm ? 1 : 1 + (1 - smooth(k)) * 0.46);
  c.globalAlpha *= smooth(k * 3);
  c.save();
  c.shadowBlur = 7;
  c.shadowOffsetY = 5;
  c.shadowColor = "#58290775";
  const tint = colors(c.createLinearGradient(-40, -42, 18, 45), [
    [0, "#e1a452"], [0.28, "#9d3e21"], [0.54, "#662118"], [0.92, "#b84a28"], [1, "#882616"],
  ]);
  const dice = random(37);
  c.beginPath();
  for (let i = 0; i <= 76; i++) {
    const a = i / 76 * tau;
    const r = 51 + Math.sin(a * 7.0) * 2.8 + dice() * 2.2;
    c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  c.fillStyle = tint;
  c.fill();
  c.restore();
  oval(c, 0, 0, 47, 47, "#4d140e");
  oval(c, 0, 0, 45, 45, tint);
  c.scale(39, 39);
  c.strokeStyle = "#ffda8b";
  c.lineWidth = 0.052;
  c.setLineDash([smooth(k) * 62, 100]);
  c.stroke(path);
  c.restore();
}

export function twoLetters(film, words, requests, outlines) {
  const broad = permissions(requests[0], false);
  const once = permissions(requests[0], true);
  const decisions = [requests.map(broad), requests.map(once)];
  const seals = {};
  const state = { second: 0, seal: 0, back: 0, limit: 0 };
  const shot = print(film, "permission", ({ c, w, h, tall, cache, t }) => {
    const de = words.language === "de";
    const paths = seals[words.language] ??= outlines(words.language).map((outline) => new Path2D(outline));
    const scale = Math.min(1.34, h / (tall ? 1330 : 810), w / (tall ? 724 : 1270));
    const { second, seal: done, back, limit } = state;
    const rule = back > 0.5 ? 1 : 0;
    cache("blue", (g) => {
      g.fillStyle = "#07111e";
      g.fillRect(0, 0, w, h);
      glow(g, w * 0.47, 0, h, "#474b76", "#07111e");
      fibres(g, w, h, false);
      const dice = random(554);
      for (let i = 0; i < 740; i++) {
        const x = dice() * w, y = dice() * h;
        oval(g, x, y, 0.5 + dice(), 0.5 + dice(), "#ceddff70");
        if (i % 79 === 0) spark(g, x, y, 3 + dice() * 4, "#ffe8cd99");
      }
    });
    c.translate(w * 0.5, h * 0.45);
    c.scale(scale, scale);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "500 40px Fraunces";
    c.fillStyle = "#ffe6b0";
    c.globalAlpha = 1 - Math.sin(Math.PI * back);
    c.fillText(rule ? (de ? "Nur diese Anfrage" : "Just this request") :
      (de ? "Alle kurzen Textbeiträge" : "All short text posts"), 0, tall ? -408 : -225, 675);
    c.globalAlpha = 1;
    for (let i = 0; i < 2; i++) {
      const k = i ? smooth(second) : 1;
      const showing = i ? (1 - smooth(back) + smooth(limit)) * k : 1;
      c.save();
      const push = isCalm ? 0 : (1 - showing) * 84;
      c.globalAlpha = showing;
      c.translate(tall ? 0 : i ? 304 : -304, (tall ? i ? 208 : -155 : 0) + push);
      c.rotate((i ? 1 : -1) * (0.044 + (isCalm ? 0 : Math.sin(t * 0.6 + i) * 0.006)));
      c.save();
      c.shadowColor = "#010816c0";
      c.shadowBlur = 38;
      c.shadowOffsetY = 17;
      c.fillStyle = colors(c.createLinearGradient(-155, -145, 245, 153), [[0, "#eee7d4"], [0.67, "#fff9e9"], [1, "#d4c9ac"]]);
      c.fillRect(-280, -147, 560, 294);
      c.restore();
      c.save();
      c.translate(-280, -147);
      // The short fibres have a fixed grain, including while the paper moves.
      const dice = random(309);
      for (let n = 0; n < 180; n++) {
        const x = dice() * 555, y = dice() * 291;
        line(c, [x, y, x + dice() * 4, y + dice() * 3], "#5c432021");
      }
      c.restore();
      c.fillStyle = "#574e43";
      c.font = "500 25px Plex Sans";
      c.fillText(de ? "Chat-App   ·   Text   ·   Typ 1" : "Chat app   ·   Text   ·   Kind 1", 0, -103);
      line(c, [-248, -70, 248, -70], "#93836766");
      c.fillStyle = "#212839";
      c.font = "500 38px Fraunces";
      const post = words.of("posts")[requests[i].name];
      const lines = i ? (de ? ["Ich verkaufe", "meine Werkstatt."] : ["I’m selling", "my workshop."]) : [post];
      lines.forEach((text, n) => c.fillText(text, 0, -8 + (n - (lines.length - 1) / 2) * 43, 510));
      const allowed = decisions[rule][i];
      const written = i ? (rule ? smooth(limit) : smooth(done)) : 1;
      c.globalAlpha *= written;
      c.font = "550 29px Plex Sans";
      c.fillStyle = allowed ? "#425c4b" : "#994623";
      c.fillText(allowed ? (de ? "Unterschrieben" : "Signed") : (de ? "Erneut fragen" : "Ask again"), -46, 99);
      c.translate(185, 97);
      if (allowed) seal(c, paths[i], written);
      else {
        c.beginPath();
        c.arc(0, 0, 37, 0, tau);
        c.strokeStyle = "#994623";
        c.lineWidth = 2.5;
        c.setLineDash([5, 6]);
        c.stroke();
        c.font = "500 47px Fraunces";
        c.fillText("?", 0, 3);
      }
      c.restore();
    }
  });
  return { ...shot, decisions, set: (key, seconds) => film.during(seconds, (k) => (state[key] = k)) };
}

// Illustrated extract of the permission view. Texture for the piece of
// slate in the user's palm. Sized independently of language and window.
export function accessPlate(g, tall, de, revoked) {
  const from = document.createElement("canvas");
  const w = from.width = tall ? 824 : 1320, h = from.height = tall ? 730 : 782;
  const c = from.getContext("2d");
  c.fillStyle = "#17233e";
  c.fillRect(0, 0, w, h);
  glow(c, w * 0.25, 0, h, "#455176");
  c.fillStyle = "#faf3da";
  c.textAlign = "center";
  c.font = "500 68px Fraunces";
  c.fillText("Moonstone", w / 2, h * 0.17);
  line(c, [w * 0.12, h * 0.24, w * 0.88, h * 0.24], "#d9c18c7d", 3);
  c.font = "500 45px Plex Sans";
  c.fillText(de ? "Noras Freigaben" : "Nora’s permissions", w / 2, h * 0.34);
  c.fillStyle = "#f4d8a6";
  c.font = "500 59px Fraunces";
  c.fillText(de ? "Chat-App" : "Chat app", w / 2, h * 0.51);
  c.font = "500 44px Plex Sans";
  c.fillStyle = "#f1f0ef";
  c.fillText(revoked ? (de ? "Kein Zugriff" : "Access removed") : (de ? "Kurze Textbeiträge" : "Short text posts"), w / 2, h * 0.62);
  c.fillStyle = revoked ? "#b9ddcb" : "#eed5a9";
  c.beginPath();
  c.roundRect(w * 0.15, h * 0.73, w * 0.7, h * 0.17, 22);
  c.fill();
  c.font = "560 47px Plex Sans";
  c.fillStyle = "#17243d";
  c.fillText(revoked ? (de ? "Entzogen" : "Revoked") : (de ? "Zugang entziehen" : "Revoke access"), w / 2, h * 0.836, w * 0.68);
  return { map: g.texture({ from, mips: true }), wide: w, high: h };
}
