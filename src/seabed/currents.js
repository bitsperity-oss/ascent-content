// From a ring of stone to measured strings of light. A pearl is a
// counting aid, never an individually identifiable coin. The unspent set
// and the full history are deliberately separate, just like the picture.
import { colors, glow, isCalm, line, mix, oval, plane, print, random, smooth, spark, tau, tooth } from "../../shared/together/print.js";
import { letter, sans } from "../../shared/together/typeset.js";

const { sin, cos, min, floor, sqrt } = Math;
const warm = "#ffd182", mint = "#94edd6", salt = "#fff1d2", pink = "#ffad91";
const unit = 100;
const total = 10000;
const shop = 3000;
const change = 6800;
const units = (amount) => amount / unit;
// Clear the line before setting its next caption, even on a narrow phone.
const leave = (t) => 1 - smooth(t / 0.46);
const enter = (t) => leave(1 - t);

/** An example in integer satoshis. The output index is material even if
 * the recipient is the same. No keys, names or account balances on chain. */
export function ledgerExample() {
  const prior = { outpoint: "A:0", sats: total };
  const transaction = {
    input: prior.outpoint,
    outputs: [{ outpoint: "B:0", sats: shop }, { outpoint: "B:1", sats: change }],
  };
  const history = [prior];
  const available = new Map([[prior.outpoint, prior.sats]]);
  const own = new Set([prior.outpoint, "B:1"]);
  const outputSum = transaction.outputs.reduce((sum, output) => sum + output.sats, 0);
  return {
    history, transaction, available,
    get fee() { return prior.sats - outputSum; },
    get balance() {
      let n = 0;
      for (const [outpoint, sats] of available) if (own.has(outpoint)) n += sats;
      return n;
    },
    spend() {
      if (!available.has(transaction.input) || available.get(transaction.input) < outputSum) return false;
      available.delete(transaction.input);
      for (const output of transaction.outputs) {
        available.set(output.outpoint, output.sats);
        history.push(output);
      }
      return true;
    },
  };
}

function sediment(c, w, h) {
  const d = random(63471);
  c.fillStyle = colors(c.createLinearGradient(0, 0, w * 0.19, h), [[0, "#287d7c"], [0.23, "#16545e"], [0.63, "#0b3145"], [1, "#07182f"]]);
  c.fillRect(0, 0, w, h);
  for (let n = 0; n < 82; n++) {
    const x = w * (d() * 1.1 + 0.044);
    const reach = 0.1 + 0.85 * d();
    plane(c, [x, 0, x + d() ** 3 * 152, 0, x - h * reach * 0.35, reach * h], colors(c.createLinearGradient(x, 0, x, reach * h), [[0, "#e5ffe918"], [1, "#a9f3d500"]]));
  }
  glow(c, w * 0.57, 0, w * 0.51, "#e1fed243");
  for (let j = 0; j < 5; j++) {
    const ridge = [0, h];
    for (let x = -26; x < w + 83; x += 15) {
      const y = h * (0.77 + 0.07 * j - 0.17 * Math.abs(2 * x / w - 1) ** 3 + sin(x * 0.005 + 6 * j) * 0.05);
      ridge.push(x, y + sin(x / 39 + 2.5 * j) * 13 + d() * 14);
    }
    plane(c, [...ridge, w, h], ["#123a49", "#0d293e", "#082035", "#071b2f", "#081428"][j]);
  }
  for (const side of [-1, 1]) {
    c.save();
    c.translate(side < 0 ? 0 : w, h);
    c.scale(-side, -1);
    // Fan coral, seven orders of branching, receding into the shallows.
    function coral(x, y, angle, r, depth) {
      const tx = x + sin(angle) * r, ty = y + cos(angle) * r;
      line(c, [x, y, tx, ty], depth < 2 ? "#68c6ae6b" : depth < 4 ? "#337a73b5" : "#1d464c", depth * depth * 0.33 + 0.6);
      if (depth <= 0) return;
      for (const side of [-1, 1]) coral(tx, ty, angle * 0.65 + side * (0.11 + d() * 0.8), r * (0.65 + d() * 0.4), depth - 1);
    }
    for (let j = 1; j <= 3; j++) coral(d() * 136, -40, d() * 0.72 - 0.32, min(h * 0.067, w * 0.12) * (1.45 - j * 0.25), 7);
    c.restore();
  }
  for (let n = 0; n < 2800; n++) {
    const x = w * d(), y = h * d();
    oval(c, x, y, 0.52 + d() ** 4 * 1.5, 0.78, n % 2 ? "#b1ead755" : "#80d9d456", x);
  }
  tooth(c, w, h, 0.073);
}

function ring(c, x, y, radius) {
  const d = random(456);
  c.save();
  c.translate(x, y);
  c.scale(radius / 180, radius / 180);
  const surface = colors(c.createLinearGradient(-150, -126, 125, 141), [[0, "#e3d4a0"], [0.22, "#a89f7d"], [0.84, "#514e46"], [1, "#967657"]]);
  for (const j of [1, 0]) {
    c.beginPath();
    for (const scale of [1, 0.305]) {
      for (let k = 0; k < 136; k++) {
        const a = k * tau / 136;
        const r = scale * (178 + sin(a * 3) * 4 + sin(a * 15) * 1.6 + d() * 4);
        const point = [r * cos(a) + 10 * j, r * sin(a) + 19 * j];
        if (!k) c.moveTo(...point);
        else c.lineTo(...point);
      }
      c.closePath();
    }
    c.fillStyle = j ? "#302e2e" : surface;
    c.fill("evenodd");
  }
  for (let i = 0; i < 6900; i++) {
    const r = 62 + d() ** 0.66 * 115, a = d() * tau;
    oval(c, r * cos(a), r * sin(a), d() * 2.7 + 0.13, d() * 1.62, d() > 0.37 ? "#342d252c" : "#ffeab050", a + Math.PI / 2);
  }
  c.restore();
}

function pearl(c, x, y, r, tint) {
  oval(c, x, y + r * 0.26, r * 1.12, r, "#09253380");
  oval(c, x, y, r, r, tint);
  oval(c, x - r * 0.23, y - r * 0.32, r * 0.44, r * 0.35, "#fffadbce", -0.5);
}

export function currents(film, words) {
  const ledger = ledgerExample();
  const motion = { amount: 0, shop: 0, used: 0, divide: 0, first: 0, second: 0, missing: 0, fee: 0, balance: 0, history: 0 };
  const shot = print(film, "currents", ({ c, w, h, cache, t }) => {
    const de = words.language === "de";
    const text = (deText, enText) => de ? deText : enText;
    const sats = (a) => String(a).replace(/\B(?=(\d{3})+(?!\d))/g, de ? "." : ",") + text(" Sats", " sats");
    const still = isCalm ? 0.8 : t;
    const { amount, shop: selected, used, divide, first, second, missing, fee, balance, history } = motion;
    const side = w > h * 1.1;
    const width = min(w * 0.91, h * 1.65);
    const font = min(width * (side ? 0.04 : 0.066), h * 0.057);
    const center = w * 0.5;
    const horizon = h * 0.446;
    const radius = min(width * 0.337, h * 0.196);
    const lift = smooth(divide * 2.03);
    const spread = smooth(divide);
    const cy = horizon - lift * h * (side ? 0.258 : 0.182);
    const step = min(width * (side ? 0.026 : 0.036), h * 0.037);
    const sign = 1 - lift;
    cache("sea", (g) => sediment(g, w, h));
    for (let j = 0; j < 117; j++) {
      const x = (w * j * 0.5427) % w + sin(0.33 * still + j) * 13;
      const y = h - ((j * 0.618 * h) + still * (4 + j % 3)) % h;
      oval(c, x, y, 0.9 + (j % 4) * 0.5, 1.15, "#ecffbd69", j);
    }
    const plot = (opacity, fn) => {
      if (opacity <= 0.001) return;
      c.save();
      c.globalAlpha *= opacity;
      fn();
      c.restore();
    };
    cache("stone-shadow", (g) => glow(g, center, horizon, radius * 2.04, "#041a29ca"));
    plot(sign * (1 - smooth(amount)), () => {
      cache("stone", (g) => ring(g, center, horizon, radius * 0.865));
      letter(c, text("1 Bitcoin · 100 Millionen Sats", "1 bitcoin · 100 million sats"), center, horizon - radius * 1.42, font * 0.95, salt, width);
      plot(leave(amount), () => letter(c, text("1 Sat", "1 sat"), center, horizon + radius * 1.39, font * 0.84, warm));
      spark(c, center, horizon, radius * (0.12 + 0.011 * cos(still * 2)), salt);
    });
    plot(smooth(amount * 1.4), () => {
      const gone = smooth(used);
      const heading = enter(amount);
      const previous = mix(horizon, cy - font * 0.37, lift);
      if (lift > 0.45) {
        // The record is durable, the right to spend it has gone.
        const title = text("Alter Eintrag", "Earlier entry");
        const y = cy - 1.56 * font;
        plot(smooth((lift - 0.45) / 0.55), () => letter(c, title, center, y, 0.68 * font, history ? salt : "#bbd0c7", width, sans));
      }
      plot(heading * leave(used), () => letter(c, "Ida", center, horizon - radius * 0.5, 0.75 * font, mint, width));
      const large = font * mix(1.13, 0.86, lift);
      plot(heading, () => letter(c, sats(total), center, previous, large, gone > 0.5 ? "#e1d2c2" : salt, radius * 1.87));
      if (gone) {
        const half = min(radius * 0.9, large * 2.6);
        line(c, [center - half, previous, center - half + half * 2 * gone, previous], pink, 2.8);
        plot(gone, () => letter(c, text("ausgegeben", "spent"), center, previous + font * 0.98, font * 0.71, pink, width, sans));
      }
      plot(enter(selected) * leave(used), () => letter(c, text("Laden", "Shop") + "  ·  " + sats(shop), center, horizon + radius * 1.51, font * 0.94, warm, width));
      plot(heading * leave(selected), () => letter(c, text("1 Perle · 100 Sats", "1 pearl · 100 sats"), center, horizon + radius * 1.51, font * 0.72, salt, width, sans));
      const ly = horizon + h * (side ? 0.027 : 0.056);
      const xL = center - width * 0.245, xR = center + width * 0.245;
      const dy = step * 3.26;
      if (spread > 0) {
        for (const [a, x, target, tint, value, label] of [[0, xL, first, warm, shop, text("Laden", "Shop")], [1, xR, second, mint, change, "Ida"]]) {
          const labelY = ly - dy - font * 0.72;
          const base = (a === 0 ? 1 - 0.74 * balance : 1);
          plot(base * spread, () => {
            glow(c, x, ly, step * (4.72 + a * 1.8), a ? "#71f4c136" : "#ffe38538");
            line(c, [center, cy + font * 1.28, center, labelY - 0.67 * font, x, labelY - 0.67 * font], "#d9d5a862", 1.35);
            letter(c, label, x, labelY, 0.76 * font, tint, width * 0.4, sans);
            plot(smooth(target), () => letter(c, sats(value), x, ly + dy + font * 0.79, font * 1.02, tint, width * 0.432));
          });
        }
      }
      for (let i = 0; i < units(total); i++) {
        const fraction = i / units(total);
        const a = -Math.PI * 0.5 + fraction * tau + still * 0.008;
        const b = smooth((divide * 1.53 - fraction * 0.53));
        const firstGroup = i < units(shop);
        const last = i >= units(shop + change);
        const bright = firstGroup && selected > fraction * 3;
        const tint = last && missing ? pink : bright ? warm : mint;
        const index = firstGroup ? i : i - units(shop);
        const angle = index * 2.399963;
        const radial = step * sqrt(index + 0.3) * 0.373;
        const tx = last ? center + (i % 2 ? 0.56 : -0.56) * step : (firstGroup ? xL : xR) + cos(angle) * radial;
        const ty = last ? ly + dy * (side ? 1.89 : 2.45) : ly + sin(angle) * radial;
        const from = radius * mix(0.71, 1.14, smooth(amount * 1.58 - fraction * 0.58));
        const sway = isCalm ? 0 : step * 2.1 * (firstGroup ? -1 : 1) * sin(b * Math.PI);
        const x = mix(center + cos(a) * from, tx, b) + sway;
        const y = mix(horizon + sin(a) * from, ty, b) + (isCalm ? 0 : sin(b * Math.PI) * radius * sin(i * 6.35));
        const reach = mix(radius * 0.03, step * (last ? 0.37 : 0.293), b);
        plot((firstGroup ? 1 - 0.73 * balance : last ? leave(balance) * mix(0.4, 1, missing) : 1), () => {
          pearl(c, x, y, reach, tint);
          if ((last && missing) || i === 9 || i === 46) spark(c, x, y, reach * (1.23 + 0.55 * sin(still * 2 + i)), "#fff4ba");
        });
      }
      const y = min(h * 0.774, ly + dy * (side ? 1.89 : 2.45) + font * 0.92);
      const description = fee > 0.5 ? text("Gebühr", "Fee") : text("Differenz", "Difference");
      plot(smooth(missing) * (leave(fee) + enter(fee)) * leave(balance), () => letter(c, description + "   " + sats(ledger.fee), center, y, font * 0.82, pink, width * 0.83, sans));
      plot(enter(balance), () => letter(c, text("Idas Wallet", "Ida’s wallet") + "   ·   " + sats(ledger.balance), center, y, font, salt, width, sans));
    });
  });
  return { ...shot, motion, ledger };
}
