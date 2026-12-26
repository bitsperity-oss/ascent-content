// Four little locks beneath the hands. Two share a password. A glint
// travels between them when the shop discloses it. The scene keeps only
// the two relevant accounts when space is tight.
import { colors, glow, isCalm, line, mix, oval, print, random, smooth, spark, tau, tooth } from "../../shared/together/print.js";

const { sin, PI } = Math;

function valley(c, w, h) {
  const rand = random(98271);
  c.fillStyle = colors(c.createLinearGradient(0, 0, 0, h), [
    [0, "#0b174214"], [.3, "#08173736"], [.5, "#102553ba"], [.75, "#171b3c"], [1, "#071224"],
  ]);
  c.fillRect(0, 0, w, h);
  glow(c, w * .5, h * .69, w * .56, "#b983633a", "transparent", h * .31);
  for (let i = 0; i < 170; i++) {
    const x = rand() * w;
    const y = (.19 + rand() * .62) * h;
    const r = rand() ** 3;
    c.globalAlpha = .15 + .7 * r;
    if (r > .86) spark(c, x, y, 3.2, "#c8ddff");
    else oval(c, x, y, .65 + r, .65 + r, "#d0e9fa");
  }
  c.globalAlpha = 1;
  for (let j = 0; j < 4; j++) {
    const n = Math.round(w / 9);
    const color = ["#263461", "#172747", "#0f1d36", "#081428"][j];
    const y = x => h * (.829 + .046 * j - (.103 - j * .021) * Math.abs(2 * x - 1)
      - Math.abs(sin(x * 13 + 37 * j)) * .041 + sin(x * 41 - 2 * j) * .006);
    const rim = [];
    for (let i = 0; i <= n; i++) {
      const px = i / n;
      rim.push(px * w, y(px) + (rand() - .56) * (j < 2 ? 11 : 4));
    }
    line(c, [...rim, w, h, 0, h], color, 0, true);
    line(c, rim, ["#6879a7", "#43517a", "#223453", "#1a2e47"][j], 1.2);
    if (j === 2) {
      // Windows light the footpath between the two slopes.
      for (let k = 0; k < 82; k++) {
        const u = rand(), x = w * u, v = y(u) + 10 + 48 * rand();
        if (u > .42 && u < .67) continue;
        const r = 1 + rand();
        glow(c, x, v, r * 7, "#ff994751");
        oval(c, x, v, r, r, "#ffce87");
      }
    }
    if (j === 3) {
      for (let k = 0; k < w / 4; k++) {
        const u = rand(), x = w * u, v = y(u) + 6;
        const height = 13 + rand() * 59 * Math.abs(2 * u - 1);
        for (let b = 0; b < 3; b++) {
          const left = height * (.08 + .04 * b);
          const base = v - height * .21 * (2 - b);
          line(c, [x, base - height * .58, x - left, base, x + left, base], color, 0, true);
        }
      }
    }
  }
  tooth(c, w, h, .052);
}

function lock(c, k, t) {
  const hot = k > .45;
  const edge = hot ? "#ffcc8f" : "#bcd2ff";
  const metal = colors(c.createLinearGradient(-18, -30, 20, 12), [
    [0, hot ? "#cc6d43" : "#627ac2"], [.21, edge], [.35, "#fffce8"], [.49, edge], [1, hot ? "#d1694a" : "#6f8cd4"],
  ]);
  glow(c, 0, 0, 108, hot ? "#f5743e59" : "#758fea40");
  for (const [r, a] of [[53, .24], [57, .6], [69, .14]]) {
    c.save();
    c.globalAlpha *= a;
    c.strokeStyle = edge;
    c.lineWidth = r === 57 ? 1.6 : 1;
    c.beginPath();
    c.arc(0, 0, r, 0, tau);
    c.stroke();
    c.restore();
  }
  c.save();
  c.rotate(isCalm ? 0 : t * .047);
  for (let i = 0; i < 36; i++) {
    line(c, [0, -62, 0, i % 9 === 0 ? -70 : -64], edge, i % 9 === 0 ? 2 : 1);
    c.rotate(tau / 36);
  }
  c.restore();

  // Release the right end before the shackle swings away from the body.
  const gate = isCalm ? k : smooth((k - .33) / .67);
  c.save();
  c.translate(-15, -3 - 10 * smooth(k * 3));
  c.rotate(-.97 * gate);
  c.beginPath();
  c.moveTo(0, 16);
  c.lineTo(0, -11);
  c.arc(15, -11, 15, PI, 2 * PI);
  c.lineTo(30, 0);
  c.lineWidth = 6.5;
  c.strokeStyle = metal;
  c.stroke();
  c.restore();

  c.beginPath();
  c.roundRect(-26, -6, 52, 39, 7);
  c.fillStyle = metal;
  c.fill();
  c.beginPath();
  c.roundRect(-23, -3, 46, 33, 5);
  c.fillStyle = colors(c.createLinearGradient(-17, -9, 7, 37), [
    [0, hot ? "#cd6740" : "#5c78be"], [.56, hot ? "#833c36" : "#263866"], [1, hot ? "#482331" : "#14264b"],
  ]);
  c.fill();
  oval(c, 0, 10, 5.6, 5.6, "#fff0be");
  line(c, [0, 13, 0, 21], "#fff0be", 4);
  spark(c, 21, -5, 6 + (isCalm ? 0 : sin(t * 2.4) * 2), "#fff5db");
}

export function twoDoors(film, stage, hands) {
  const compact = () => hands.length < 4 || film.isTall || film.W < 700;
  const x = i => (compact() ? [.25, .75] : [.381, .619, .143, .857])[i];
  const y = () => film.isTall ? .419 : .44;
  const step = { leak: -1 };
  // Hands, text and illustration use the same positions, even on rotation.
  for (const [i, one] of hands.entries()) {
    one.hanging = true;
    one.roll *= .46;
    one.words = () => ({
      x: (x(i) ?? -1) * film.W,
      y: film.H * (film.isTall ? .548 : film.H < 470 ? .606 : .624),
    });
    one.lay = () => {
      const u = x(i);
      if (one.label) {
        one.label.box.hidden = u == null;
        one.label.box.classList.toggle("pair", compact());
      }
      one.P.copy(stage.inPlane(2 * (u ?? -4) - 1, film.isTall ? .62 : .78)).setZ(.05);
      one.size = film.isTall ? Math.min(.86, film.W / film.H * 1.53) :
        Math.min(.77, film.W / film.H * (compact() ? .75 : .425));
    };
    one.lay();
  }
  const shot = print(film, "doors", ({ c, w, h, cache, t }) => {
    cache("valley", g => valley(g, w, h));
    const r = Math.min(w * (compact() ? .0017 : .000754), h * .00144);
    const since = step.leak < 0 ? -1 : film.time - step.leak;
    const u = x(1) * w, v = x(0) * w;
    const cy = y() * h;
    const middle = (u + v) * .5;
    if (since >= 0) {
      const k = smooth(since / .92);
      const arch = -Math.min(126 * r, (u - v) * .33);
      const curve = new Path2D();
      curve.moveTo(u, cy);
      curve.quadraticCurveTo(middle, cy + arch, v, cy);
      c.save();
      c.globalAlpha *= smooth(since * 4);
      c.setLineDash([(u - v) * 1.12 * k, w * 2]);
      c.strokeStyle = "#ffb87b";
      c.lineWidth = 2.8 * r;
      c.stroke(curve);
      c.restore();
      if (!isCalm && k < 1) {
        const X = mix(u, v, k), Y = cy + 2 * k * (1 - k) * arch;
        glow(c, X, Y, r * 33, "#ff9957bb");
        spark(c, X, Y, r * 17, "#fffae9");
      }
    }
    const n = compact() ? 2 : 4;
    for (let i = 0; i < n; i++) {
      const opacity = smooth((.54 - hands[i].out) / .53);
      if (opacity <= 0) continue;
      c.save();
      c.globalAlpha *= opacity;
      c.translate(x(i) * w, cy);
      c.scale(r, r);
      const k = i < 2 ? smooth((since - (i ? 0 : .92)) / .66) : 0;
      lock(c, k, t + i);
      c.restore();
    }
  });
  void shot.fade(1);
  return {
    leaked() { step.leak = film.time; },
    async leave() {
      await shot.fade(0, .8);
      shot.remove();
    },
  };
}
