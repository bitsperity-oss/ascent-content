// Miniatures for the potter's price book. Each is lit from the left.
// The eleventh object, the shell, is kept out of the ten-item basket.
import { colors, line, oval } from "../../shared/together/print.js";
import { loaf } from "../../shared/together/bread.js";

const honey = ["#fff1c8", "#f7b044", "#ae4222", "#66231c"];
const clay = ["#ffd1a0", "#e78950", "#a03826", "#572029"];
const blue = ["#e6efd3", "#78c5b9", "#328384", "#1a3e50"];
const bark = ["#e69b5a", "#a84d2d", "#73221f", "#3b1b20"];

function carve(c, path, paint, width) {
  const shape = new Path2D(path);
  if (width) {
    c.lineWidth = width;
    c.strokeStyle = paint;
    c.stroke(shape);
  } else {
    c.fillStyle = paint;
    c.fill(shape);
  }
}
function wash(c, palette, angle = 18) {
  return colors(c.createLinearGradient(-40, -angle, 38, angle), palette.map((ink, i) => [[0, 0.27, 0.72, 1][i], ink]));
}
export function jug(c, x, y, width, angle = 0) {
  c.save();
  c.translate(x, y);
  c.scale(width / 97, width / 97);
  c.rotate(angle);
  const gold = wash(c, clay);
  const handle = "M18 -30 C58 -47 51 9 23 14";
  carve(c, handle, "#652722", 12);
  carve(c, handle, "#b85736", 8);
  carve(c, "M22 -34 C47 -39 54 -11 35 5", "#f49b5b", 3);
  carve(c, "M-35 -49 C-11 -56 2 -52 23 -50 C8 -10 43 -10 35 22 C26 57 -25 56 -39 24 C-49 3 -18 -14 -22 -33Z", gold);
  carve(c, "M-22 -27 Q0 -21 19 -27 L19 -19 Q-3 -14 -24 -20Z", "#713526");
  carve(c, "M-41 13 Q-3 25 36 13 L34 21 Q-4 35 -39 21Z", "#813c29");
  carve(c, "M-34 -49 Q-9 -55 23 -50 Q-3 -36 -34 -49", "#56241d");
  carve(c, "M-34 -49 Q-2 -37 23 -50", "#ffd394", 3);
  carve(c, "M-32 9 Q-5 16 31 9 M-37 25 Q-1 35 32 25", "#f8c779", 2);
  oval(c, -21, -2, 6, 13, "#ffdda581", 0.76);
  oval(c, -10, -33, 2.8, 6, "#fff6bf70", 0.1);
  c.restore();
}

export function shell(c, x, y, w) {
  c.save();
  c.translate(x, y);
  c.scale(w / 98, w / 98);
  c.rotate(-0.2);
  for (let k = -4; k <= 4; k++) {
    c.save();
    c.translate(0, 31);
    c.rotate(k * 0.28);
    c.scale(1, 1 - k * k * 0.019);
    carve(c, "M0 5 Q-8 -21 -10 -54 C-12 -75 12 -75 10 -54 Q8 -18 0 5", wash(c, honey, 94));
    carve(c, "M-6 -57 Q-5 -43 -1 -4", "#ffedb4", 2);
    c.restore();
  }
  oval(c, 0, 31, 12, 4, "#ffe8a6");
  c.restore();
}

export function good(c, i, x, y, width) {
  if (i === 0) return loaf(c, x, y, width, -0.22);
  if (i === 5) return jug(c, x, y, width * 0.81, -0.02);
  c.save();
  c.translate(x, y);
  c.scale(width / 105, width / 105);
  const gold = wash(c, honey), green = wash(c, blue), brown = wash(c, bark);
  if (i === 1) {
    // Candle.
    carve(c, "M-16 -14 H17 V40 Q1 48 -16 40Z", gold);
    oval(c, 0, -14, 16, 5, "#ffdfa7");
    line(c, [1, -14, -3, -29], "#61251e", 3);
    carve(c, "M5 -57 Q0 -43 8 -34 C20 -10 -33 -14 5 -57", "#ffc24e");
    oval(c, -3, -29, 4, 9, "#fff7bb", 0.22);
    carve(c, "M-45 33 Q-32 55 0 53 Q36 55 45 33 Q0 44 -45 33Z", green);
  } else if (i === 2) {
    // Fish.
    c.rotate(-0.5);
    carve(c, "M-8 -18 L-2 -32 L13 -29 L17 -12 M30 0 Q38 -11 53 -16 Q41 0 53 17 Q38 16 30 0", "#f99c64");
    carve(c, "M-53 0 Q-25 -45 36 0 Q-22 46 -53 0", green);
    carve(c, "M-53 0 Q-22 15 36 0 Q-22 46 -53 0", "#fff3c9b2");
    carve(c, "M-21 -18 Q-10 -2 -22 15 M-9 4 L-19 18 L3 9", "#31757e", 3);
    oval(c, -35, -3, 5, 5, "#0b2936");
    oval(c, -37, -5, 2, 2, "#f9edbf");
  } else if (i === 3) {
    // Shoes.
    c.rotate(0.24);
    for (let k = 0; k < 2; k++) {
      c.translate(k ? 23 : -11, k ? 16 : -7);
      carve(c, "M-4 -46 H30 L35 29 Q-36 37 -42 29 Q-49 5 -18 4 Q0 4 -4 -46", k ? brown : "#9b4625");
      carve(c, "M-43 29 Q-22 32 35 28", "#f2ae60", 8);
      carve(c, "M-7 -15L7 -17M-9 -6L5 -8M-10 2L5 1M-6 -40H30", "#ffdf8c", 3);
    }
  } else if (i === 4) {
    // Pear.
    carve(c, "M-3 -25 C-14 -64 31 -48 32 -60 Q32 -33 -3 -28", green);
    line(c, [-4, -22, -13, -48], "#f2bb7d", 5);
    carve(c, "M-17 -21 C-13 -44 12 -36 14 -19 C16 -3 39 -2 34 25 C28 53 -34 51 -36 22 Q-38 10 -25 -3 Q-19 -9 -17 -21", gold);
    oval(c, -21, 12, 6, 11, "#fff4a989", 0.52);
  } else if (i === 6) {
    // Honey jar.
    carve(c, "M-22 -33H22 V-26C40 -19 40 1 32 34 Q0 47 -32 34 C-40 1 -40 -19 -22 -26Z", gold);
    carve(c, "M-36 1 Q-2 8 36 1 L34 22Q0 28 -34 22Z", "#fff2be");
    carve(c, "M-26 -45 H26L35 -22Q0 -30 -35 -22Z", "#f3af87");
    line(c, [-25, -35, 25, -35], "#743823", 5);
    oval(c, -25, -6, 4, 11, "#ffedb280", 0.32);
    oval(c, 0, 13, 9, 6, "#dc7a22");
    line(c, [-2, 9, -2, 17], "#65312c", 5);
  } else if (i === 7) {
    // Wool.
    for (let j = 0; j < 3; j++) {
      c.save();
      c.translate(-3 + j * 2, 25 - j * 24);
      carve(c, "M-29 -14H42V12H-29C-60 12 -58 -14 -29 -14", j !== 1 ? green : "#e47652");
      carve(c, "M18 -14 V12 M26 -14 V12 M-24 0 H42", "#ffeaba91", 3);
      c.restore();
    }
  } else if (i === 8) {
    // Spade.
    c.rotate(0.63);
    line(c, [0, -32, 0, 32], "#e4a95c", 8);
    carve(c, "M-15 -54H15Q14 -29 0 -29 Q-14 -29 -15 -54", "#fac77b", 7);
    carve(c, "M-26 7 H26 Q26 57 0 58Q-26 57 -26 7", green);
    line(c, [0, 9, 0, 43], "#fff3bb7a", 5);
  } else {
    // Apples.
    for (let j = 0; j < 3; j++) {
      c.save();
      c.translate([23, -22, 0][j], j === 2 ? -17 : 16);
      c.rotate(0.3 - j * 0.26);
      c.scale(0.48, 0.48);
      carve(c, "M-3 -23 Q-5 -66 43 -68 Q29 -25 -3 -23", green);
      carve(c, "M-2 -24 C34 -53 66 -21 43 18 Q24 55 0 40Q-31 50 -43 13C-60 -27 -36 -48 -2 -24", wash(c, ["#ffc17d", "#fe7851", "#ae2926", "#731522"]));
      oval(c, -29, -7, 6, 13, "#ffffc385", 0.37);
      c.restore();
    }
  }
  c.restore();
}
