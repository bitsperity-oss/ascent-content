// The attic at night. What never moves is painted once, as one picture for every size of the window.
const random = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

function sheet(w, h, dpr, paint) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const c = canvas.getContext("2d");
  c.scale(dpr, dpr);
  paint(c);
  return canvas;
}

function glow(c, x, y, r, colour, strength) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${colour},${strength})`);
  g.addColorStop(0.35, `rgba(${colour},${strength * 0.34})`);
  g.addColorStop(1, `rgba(${colour},0)`);
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
}

/** Where everything is, for a window of this size. */
export function layout(w, h) {
  const isTall = h > w * 1.2;
  const beam = Math.max(h * 0.13, 92);
  const shelf = h * (isTall ? 0.5 : 0.53);
  const floor = h * (isTall ? 0.76 : 0.8);
  const radius = Math.min(w * 0.3, (shelf - beam) * 0.4);
  const half = Math.min(w / 2, h * 0.92);
  return {
    w, h, beam, shelf, floor,
    window: { x: w / 2, y: beam + (shelf - beam) * 0.47, r: radius },
    lantern: { x: w / 2 + half * (isTall ? 0.72 : 0.8), y: beam + (shelf - beam) * (isTall ? 0.3 : 0.34) },
    left: w / 2 - half * 0.9,
    span: half * 1.8,
    /** The width of the bucket. */
    size: Math.min((half * 1.8) / 6.6, h * 0.17),
  };
}

export function paintRoom(place, dpr) {
  const { w, h, beam, shelf, floor, window: hole, lantern } = place;
  const back = sheet(w, h, dpr, (c) => {
    const r = random(7);
    const wall = c.createLinearGradient(0, 0, 0, floor);
    wall.addColorStop(0, "#0b0d16");
    wall.addColorStop(1, "#1a1a24");
    c.fillStyle = wall;
    c.fillRect(0, 0, w, h);
    // Boards of the wall, each with its own grain.
    const wide = Math.max(46, w / 17);
    for (let x = -r() * wide; x < w; x += wide) {
      const tone = r();
      c.fillStyle = `rgba(${46 + tone * 30},${34 + tone * 20},${32 + tone * 13},${0.2 + r() * 0.16})`;
      c.fillRect(x, 0, wide - 2, floor);
      c.fillStyle = "rgba(0,0,0,.55)";
      c.fillRect(x + wide - 2, 0, 2, floor);
      for (let i = 0; i < 9; i++) {
        c.strokeStyle = `rgba(0,0,0,${0.06 + r() * 0.13})`;
        c.lineWidth = 0.6 + r();
        const gx = x + r() * wide;
        const bend = (r() - 0.5) * 9;
        c.beginPath();
        c.moveTo(gx, 0);
        c.bezierCurveTo(gx + bend, floor * 0.3, gx - bend, floor * 0.7, gx + bend * 0.4, floor);
        c.stroke();
      }
    }
    // The lantern warms one side, the window cools the other.
    c.globalCompositeOperation = "lighter";
    glow(c, lantern.x, lantern.y, Math.max(w, h) * 0.62, "255,140,55", 0.3);
    glow(c, hole.x, hole.y, hole.r * 3, "70,110,190", 0.3);
    c.globalCompositeOperation = "source-over";
    // The floor
    const ground = c.createLinearGradient(0, floor - h * 0.05, 0, h);
    ground.addColorStop(0, "#0d0d13");
    ground.addColorStop(1, "#08090e");
    const edge = floor - h * 0.05;
    c.fillStyle = ground;
    c.fillRect(0, edge, w, h);
    for (let i = -16; i <= 16; i++) {
      c.strokeStyle = "rgba(0,0,0,.7)";
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(w / 2 + i * wide * 0.8, edge);
      c.lineTo(w / 2 + i * wide * 2.3, h);
      c.stroke();
    }
    c.fillStyle = "rgba(0,0,0,.6)";
    c.fillRect(0, edge - 3, w, 5);
    c.globalCompositeOperation = "lighter";
    c.save();
    c.translate(lantern.x, floor + h * 0.05);
    c.scale(1, 0.2);
    glow(c, 0, 0, w * 0.55, "255,140,60", 0.34);
    c.restore();
    c.save();
    c.translate(hole.x, floor + h * 0.07);
    c.scale(1, 0.26);
    glow(c, 0, 0, hole.r * 2.4, "80,120,200", 0.3);
    c.restore();
    c.globalCompositeOperation = "source-over";
    // The shelf and its shadow
    const low = c.createLinearGradient(0, shelf, 0, shelf + h * 0.07);
    low.addColorStop(0, "rgba(0,0,0,.6)");
    low.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = low;
    c.fillRect(0, shelf, w, h * 0.07);
    const board = c.createLinearGradient(0, 0, w, 0);
    board.addColorStop(0, "#2c1f1a");
    board.addColorStop(lantern.x / w, "#8d5a30");
    board.addColorStop(1, "#5c3a22");
    c.fillStyle = board;
    c.fillRect(0, shelf, w, 9);
    c.fillStyle = "rgba(255,210,150,.28)";
    c.fillRect(0, shelf, w, 1.2);
    c.fillStyle = "rgba(0,0,0,.5)";
    c.fillRect(0, shelf + 7, w, 3);
  });

  const front = sheet(w, h, dpr, (c) => {
    // The frame of the window
    const wood = c.createLinearGradient(hole.x - hole.r, 0, hole.x + hole.r, 0);
    wood.addColorStop(0, "#241a18");
    wood.addColorStop(1, "#7a4c2a");
    c.strokeStyle = wood;
    c.lineWidth = hole.r * 0.1;
    c.beginPath();
    c.arc(hole.x, hole.y, hole.r, 0, Math.PI * 2);
    c.stroke();
    c.lineWidth = hole.r * 0.045;
    c.beginPath();
    c.moveTo(hole.x, hole.y - hole.r);
    c.lineTo(hole.x, hole.y + hole.r);
    c.moveTo(hole.x - hole.r, hole.y);
    c.lineTo(hole.x + hole.r, hole.y);
    c.stroke();
    c.strokeStyle = "rgba(255,205,145,.3)";
    c.lineWidth = 1.2;
    c.beginPath();
    c.arc(hole.x, hole.y, hole.r * 1.05, -1.2, 0.9);
    c.stroke();
    // The roof: rafters in the dark, and the beam the water comes through.
    c.fillStyle = "#06070c";
    for (const side of [-1, 1]) {
      c.beginPath();
      c.moveTo(w / 2, -h * 0.12);
      c.lineTo(w / 2 + side * w * 0.8, beam * 2.6);
      c.lineTo(w / 2 + side * w * 0.8, -10);
      c.closePath();
      c.fill();
    }
    const timber = c.createLinearGradient(0, beam - 26, 0, beam);
    timber.addColorStop(0, "#120e10");
    timber.addColorStop(0.75, "#2b1e19");
    timber.addColorStop(1, "#140e0d");
    c.fillStyle = timber;
    c.fillRect(0, beam - 26, w, 26);
    const warm = c.createLinearGradient(0, 0, w, 0);
    warm.addColorStop(0, "rgba(255,170,90,0)");
    warm.addColorStop(Math.min(0.98, lantern.x / w), "rgba(255,170,90,.6)");
    warm.addColorStop(1, "rgba(255,170,90,.2)");
    c.fillStyle = warm;
    c.fillRect(0, beam - 1.6, w, 1.6);
  });

  const { x, y, r: radius } = hole;
  /** What lies behind the glass, with the moon and the stars or without. */
  const sky = (isClear) =>
    sheet(radius * 2, radius * 2, dpr, (c) => {
      const r = random(23);
      const g = c.createLinearGradient(0, 0, 0, radius * 2);
      for (const [at, colour] of isClear ? [[0, "#0a1536"], [0.7, "#35508c"], [1, "#6f7fae"]] : [[0, "#0d1322"], [0.7, "#27324a"], [1, "#4b4a55"]]) g.addColorStop(at, colour);
      c.fillStyle = g;
      c.fillRect(0, 0, radius * 2, radius * 2);
      if (isClear) {
        for (let i = 0; i < 70; i++) {
          c.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.7})`;
          c.fillRect(r() * radius * 2, r() * radius * 1.4, 1.2, 1.2);
        }
        glow(c, radius * 1.42, radius * 0.6, radius * 0.95, "200,220,255", 0.75);
        c.fillStyle = "#f4f6ff";
        c.beginPath();
        c.arc(radius * 1.42, radius * 0.6, radius * 0.17, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = "rgba(150,170,215,.35)";
        for (const [dx, dy, size] of [[-0.05, -0.03, 0.045], [0.05, 0.05, 0.035], [0.03, -0.07, 0.02]]) {
          c.beginPath();
          c.arc(radius * (1.42 + dx), radius * (0.6 + dy), radius * size, 0, Math.PI * 2);
          c.fill();
        }
      } else {
        for (let i = 0; i < 16; i++) glow(c, r() * radius * 2, r() * radius * 1.2, radius * (0.3 + r() * 0.4), "95,105,130", 0.14);
      }
      // The town: roofs, and windows where somebody is still awake.
      for (let at = -4; at < radius * 2; ) {
        const wide = radius * (0.12 + r() * 0.16);
        const high = radius * (0.3 + r() * 0.36);
        const top = radius * 2 - high;
        c.fillStyle = isClear ? "#0c1226" : "#0a0c14";
        c.beginPath();
        c.moveTo(at, radius * 2);
        c.lineTo(at, top);
        c.lineTo(at + wide / 2, top - wide * 0.4 * r());
        c.lineTo(at + wide, top);
        c.lineTo(at + wide, radius * 2);
        c.fill();
        for (let i = 0; i < 3; i++) {
          if (r() < 0.45) continue;
          const [lx, ly] = [at + wide * (0.25 + r() * 0.5), top + high * (0.1 + r() * 0.5)];
          glow(c, lx, ly, radius * 0.09, "255,185,95", 0.75);
          c.fillStyle = "#ffd28a";
          c.fillRect(lx - 1.3, ly - 1.8, 2.6, 3.6);
        }
        at += wide;
      }
    });
  // Moonlight, row by row, so that its edges are soft in every browser.
  const light = sheet(w, h, 1, (c) => {
    const end = floor + h * 0.12;
    const from = y - radius * 0.2;
    for (let at = from; at < end; at += 2) {
      const down = (at - from) / (end - from);
      const middle = x - down * radius * 0.9;
      const wide = radius * (0.85 + down * 0.75);
      const strength = Math.min(1, down * 3.5) * (1 - down) ** 1.1 * 0.42;
      const g = c.createLinearGradient(middle - wide, 0, middle + wide, 0);
      for (const [stop, k] of [[0, 0], [0.22, 0.45], [0.46, 1], [0.5, 0.45], [0.54, 1], [0.78, 0.45], [1, 0]]) g.addColorStop(stop, `rgba(155,190,255,${strength * k})`);
      c.fillStyle = g;
      c.fillRect(middle - wide, at, wide * 2, 2);
    }
    c.translate(x - radius * 0.85, floor + h * 0.06);
    c.scale(1, 0.24);
    glow(c, 0, 0, radius * 2.2, "165,195,255", 0.5);
  });
  return { back, front, light, cloudy: sky(false), clear: sky(true), x: x - radius, y: y - radius };
}

/** The lantern, hanging from the beam. */
export function drawLantern(c, { lantern, beam, size }, angle, flame) {
  const s = Math.min(size, 90);
  c.save();
  c.translate(lantern.x, beam - 4);
  c.rotate(angle);
  c.translate(0, lantern.y - beam);
  c.globalCompositeOperation = "lighter";
  glow(c, 0, 0, s * 2.6, "255,150,60", 0.5 * flame);
  c.globalCompositeOperation = "source-over";
  c.strokeStyle = "#1c1512";
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(0, beam - lantern.y);
  c.lineTo(0, -s * 0.36);
  c.stroke();
  const g = c.createRadialGradient(0, s * 0.06, 0, 0, 0, s * 0.34);
  g.addColorStop(0, "rgba(255,245,210,.95)");
  g.addColorStop(0.3, "rgba(255,190,95,.75)");
  g.addColorStop(1, "rgba(190,85,25,.3)");
  c.fillStyle = g;
  c.beginPath();
  c.roundRect(-s * 0.17, -s * 0.22, s * 0.34, s * 0.46, s * 0.06);
  c.fill();
  c.strokeStyle = "#1a1310";
  c.lineWidth = s * 0.025;
  c.stroke();
  c.beginPath();
  c.moveTo(-s * 0.06, -s * 0.22);
  c.lineTo(-s * 0.06, s * 0.24);
  c.moveTo(s * 0.06, -s * 0.22);
  c.lineTo(s * 0.06, s * 0.24);
  c.stroke();
  c.fillStyle = "#1a1310";
  c.beginPath();
  c.moveTo(-s * 0.21, -s * 0.2);
  c.lineTo(-s * 0.08, -s * 0.36);
  c.lineTo(s * 0.08, -s * 0.36);
  c.lineTo(s * 0.21, -s * 0.2);
  c.fill();
  c.fillRect(-s * 0.21, s * 0.23, s * 0.42, s * 0.06);
  c.restore();
}

export { glow };
