// A little paper stage within the stage. Ida can still see the dark side of
// the mountain; we can lift the scenery and see the surviving copy as well.
import { colors, glow, isCalm, line, mix, oval, plane, print, random, smooth, spark, tau, tooth } from "../../shared/together/print.js";

const { sin, cos } = Math;

function theatre(w, h, tall) {
  const scale = Math.min(1.45, w / 1060, h / (tall ? 1335 : 819));
  const inside = (x) => Math.abs(x / w - 0.636);
  const height = (x, i) => h * (0.418 + i * 0.063) +
    Math.sin(x / w * (6 + i * 1.4) + i * 3.11) * scale * (i < 3 ? 77 : 40) +
    26 * sin(x / 133 + i * 42) * scale + (tall ? 60 : 0) * scale;
  const edge = (x) => h * (0.735 - 0.47 * Math.exp(-9 * inside(x) ** 1.35)) + 10 * sin(x / 22);
  return { w, h, scale, height, edge, tall };
}

function pine(g, x, y, s, color) {
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  g.fillStyle = color;
  g.fillRect(-0.7, -22, 1.4, 25);
  for (let i = 0; i < 4; i++) {
    const tip = -35 + i * 6.2;
    const r = 5 + i * 0.99;
    plane(g, [0, tip, r, tip + 13, 1, tip + 11, -r * 1.14, tip + 14], color);
  }
  g.restore();
}

function cut(g, { w, h }, floor, color, trees, dice) {
  g.save();
  g.beginPath();
  g.moveTo(-2, h + 30);
  for (let x = -2; x < w + 35; x += 9) g.lineTo(x, floor(x) + dice() * 4);
  g.lineTo(w + 12, h + 40);
  g.closePath();
  g.shadowColor = "#1a0d31b8";
  g.shadowBlur = 17;
  g.shadowOffsetY = -8;
  g.shadowOffsetX = 0;
  g.fillStyle = color;
  g.fill();
  g.shadowColor = "transparent";
  g.lineWidth = 2.4;
  g.strokeStyle = "#ffccad79";
  g.stroke();
  for (let j = 0; j < trees; j++) {
    const x = dice() * w;
    pine(g, x, floor(x) + 2, 0.68 + dice() ** 2 * 1.4, color);
  }
  g.restore();
}

function cottage(g, x, y, scale, paint, lit) {
  g.save();
  g.translate(x, y);
  g.scale(scale, scale);
  g.rotate(-0.04);
  g.shadowOffsetX = 6;
  g.shadowColor = "#24153784";
  g.shadowBlur = 4;
  plane(g, [-31, 8, -31, -42, -4, -76, 33, -50, 29, 8], paint);
  g.shadowBlur = 0;
  g.shadowOffsetX = 0;
  plane(g, [15, -47, 15, -79, 24, -77, 25, -44], "#261d39");
  plane(g, [-44, -33, -7, -86, 45, -49, 37, -37, -4, -71, -35, -31], "#301d49");
  line(g, [-42, -32, -6, -85, 43, -49], "#ffca9279", 2);
  g.fillStyle = lit ? "#ffeebe" : "#1d1b3c";
  for (let i = 0; i < 4; i++) g.fillRect(i % 2 ? 0 : -14, i < 2 ? -42 : -27, 11, 12);
  g.restore();
}

function back(g, shape, house) {
  const { w, h, height, scale } = shape;
  const dice = random(7465);
  g.fillStyle = colors(g.createLinearGradient(0, 0, 0, h * 0.72), [[0, "#161334"], [0.35, "#493668"], [0.73, "#b06782"], [1, "#ffc690"]]);
  g.fillRect(0, 0, w, h);
  const mx = w * 0.18, my = h * (shape.tall ? 0.089 : 0.169);
  glow(g, mx, my, scale * 189, "#ffcb8266");
  oval(g, mx, my, 28 * scale, 28 * scale, "#ffdc9b");
  oval(g, mx + 11 * scale, my - 9 * scale, 25 * scale, 25 * scale, "#443360");
  for (let i = 0; i < 500; i++) {
    const x = dice() * w, y = dice() * h * 0.54;
    if (i % 21) oval(g, x, y, dice() * 1.9, 1, "#ffdab2ad");
    else spark(g, x, y, dice() * 5 + 2, "#f5d6b1");
  }
  for (const [i, color] of ["#b07186", "#8d5878", "#704769", "#56375c", "#47294f", "#291f3f"].entries()) {
    const ground = (x) => height(x, i);
    if (i === 4) {
      for (let j = 0; j < 5; j++) {
        const x = w * (0.084 + j * 0.07);
        cottage(g, x, ground(x), scale * (0.74 + dice() * 0.38), "#623457", false);
      }
    }
    cut(g, shape, ground, color, i > 0 ? 20 + i * 8 : 0, dice);
    if (i === 2) cottage(g, house.x, house.y, scale * 1.35, "#793c4c", true);
  }
  tooth(g, w, h, 0.135);
}

function searcher(c, x, y, s, t) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  for (const n of [-1, 1]) {
    line(c, [n * 7, -43, n * 9, -4, n * 9 + 6, -3], "#100f26", 8);
  }
  oval(c, 0, -89, 15, 17, "#ffab73");
  plane(c, [-13, -80, -8, -95, 14, -96, 17, -100, 8, -109, -12, -108, -21, -98, -19, -82], "#241739");
  oval(c, -16, -100, 9.5, 9.5, "#281933");
  oval(c, 8, -89, 1.6, 1.6, "#2c1a34");
  plane(c, [14, -90, 19, -85, 13, -85], "#ffad72");
  plane(c, [-15, -79, 8, -80, 23, -29, -27, -32], "#ac3e4c");
  line(c, [-15, -75, 12, -77], "#ffb65d", 9);
  line(c, [0, -67, 15, -51, 35, -61], "#df6c55", 10);
  oval(c, 36, -61, 6, 5, "#ffd190");
  c.rotate(0.026 * sin(t));
  plane(c, [32, -78, 40, -81, 46, -57, 38, -54], "#100d29");
  line(c, [34, -76, 38, -64], "#ffe5b6", 2.5);
  glow(c, 34, -76, 44, "#ffd78a74");
  c.restore();
}

function list(c, x, y, scale, de, show, mark) {
  if (show === 0) return;
  c.save();
  c.translate(x, y + (isCalm ? 0 : 26 * (1 - smooth(show))));
  c.scale(scale, scale);
  c.rotate(-0.028);
  c.globalAlpha = smooth(show);
  c.shadowBlur = 23;
  c.shadowColor = "#13062392";
  c.shadowOffsetY = 12;
  c.fillStyle = "#ffe6b4";
  c.fillRect(-260, -99, 520, 200);
  c.shadowColor = "transparent";
  c.fillStyle = "#432440";
  c.textAlign = "center";
  c.font = "500 32px Fraunces";
  c.fillText(de ? "Amaras Relays" : "Amara’s relays", 0, -50);
  c.font = "500 24px Plex Sans";
  line(c, [-205, -32, 205, -32], "#9e504860");
  const addresses = de ? ["tal", "wald"] : ["dale", "woods"];
  for (const [i, host] of addresses.entries()) {
    c.fillStyle = i ? "#341b37" : "#88525a";
    c.fillText("wss://" + host + ".example", 0, 8 + i * 54);
  }
  if (mark > 0) {
    c.lineWidth = 2.8;
    c.strokeStyle = "#b1493b";
    c.beginPath();
    c.ellipse(0, 54, 169, 30, -0.02, 0, tau * smooth(mark));
    c.stroke();
  }
  c.restore();
}

export function hillside(film, words) {
  const state = { see: 0, list: 0, mark: 0, find: 0, receive: 0 };
  const shot = print(film, "hillside", ({ c, w, h, tall, cache, t }) => {
    const shape = theatre(w, h, tall);
    const { height, edge, scale: u } = shape;
    const { see, list: known, mark, find, receive } = state;
    const house = { x: w * 0.717, y: height(w * 0.717, 2) - 12 * u };
    const x1 = house.x - 3 * u, y1 = house.y - 38 * u;
    cache("night", (g) => back(g, shape, house));
    glow(c, x1, y1, 100 * u, "#ffad4d9e");
    spark(c, x1, y1, u * (10 + 3 * sin(t * 3)), "#fff4b6");
    c.save();
    if (isCalm) c.globalAlpha = 1 - see;
    else c.translate(0, h * 0.48 * smooth(see));
    cache("ridge", (g) => {
      const dice = random(8331);
      cut(g, shape, edge, "#2f1e47", 120, dice);
      cut(g, shape, (x) => edge(x) + 97, "#201934", 52, dice);
    });
    c.restore();
    cache("front", (g) => {
      const dice = random(4899);
      cut(g, shape, (x) => h * 0.695 - 36 * sin(x / w * 4), "#17132d", 0, dice);
      for (let i = 0; i < 70; i++) {
        const x = dice() * w;
        if (x > w * 0.11 && x < w * 0.38) continue;
        pine(g, x, h * 0.705 - 36 * sin(x / w * 4), (0.74 + dice() ** 3 * 2.65) * u, "#16122b");
      }
    });
    const ix = w * 0.216, iy = 0.695 * h - 36 * sin(ix / w * 4);
    searcher(c, ix, iy, 1.35 * u, isCalm ? 0 : t * 1.4);
    const x0 = ix + 46 * u, y0 = iy - 94 * u;
    const de = words.language === "de";
    c.textAlign = "center";
    c.font = "500 " + u * (tall ? 38 : 28) + "px Plex Sans";
    c.fillStyle = "#f4ce98";
    c.fillText("Ida", ix, iy + 44 * u);
    c.globalAlpha = smooth(see);
    c.fillText(de ? "Wald" : "Woods", x1, house.y + 43 * u);
    c.globalAlpha = 1;
    const point = (fraction) => [mix(x0, x1, fraction), mix(y0, y1, fraction) - 108 * u * Math.sin(fraction * Math.PI)];
    for (let i = 0; i < 40 * find; i++) {
      const [x, y] = point(i / 40);
      oval(c, x, y, 2.8 * u, 2.8 * u, "#ffe8a5");
    }
    if (find > 0) {
      const [x, y] = point(receive ? 1 - smooth(receive) : smooth(find));
      glow(c, x, y, 53 * u, "#ffa33dcd");
      if (!receive) spark(c, x, y, 13 * u, "#ffffde");
      else {
        c.save();
        c.translate(x, y);
        c.scale(u, u);
        c.rotate(isCalm ? 0 : 0.17 * cos(t * 6));
        c.fillStyle = "#ffecbb";
        c.fillRect(-22, -15, 44, 30);
        line(c, [-21, -13, 0, 4, 21, -13], "#8f5257", 2.5);
        c.restore();
      }
    }
    list(c, w * 0.51, h * 0.19, u * (tall ? 1.42 : 1), de, known, mark);
  });
  return { ...shot, state, move: (name, seconds) => film.during(seconds, (k) => (state[name] = k)) };
}
