// Two more sheets, small ones: a sign for a shop and a song. An idea can be anything.
import * as THREE from "three";
import { paper, sheet } from "./sheet.js";

const [W, H] = [724, 512];
function draw(what) {
  const canvas = Object.assign(document.createElement("canvas"), { width: W, height: H });
  const pen = canvas.getContext("2d");
  let seed = what.length * 97;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const loose = (n) => (random() - 0.5) * n;
  pen.fillStyle = "#ecdfc3";
  pen.fillRect(0, 0, W, H);
  for (let i = 0; i < 1600; i++) {
    pen.fillStyle = random() < 0.5 ? `rgba(120,92,52,${random() * 0.08})` : `rgba(255,250,235,${random() * 0.14})`;
    pen.fillRect(random() * W, random() * H, 2 + random() * 16, 1 + random() * 2);
  }
  pen.lineCap = pen.lineJoin = "round";
  /** A pencil goes over everything twice. */
  const line = (points, wide = 6) => {
    for (const again of [1, 0.55]) {
      pen.strokeStyle = `rgba(48,44,46,${0.85 * again})`;
      pen.lineWidth = wide * (again === 1 ? 1 : 0.7);
      pen.beginPath();
      const [dx, dy] = [loose(5), loose(5)];
      for (const [x, y] of points) pen.lineTo(x + dx + loose(1.6), y + dy + loose(1.6));
      pen.stroke();
    }
  };
  const arc = (x, y, rx, ry, from = 0, to = 6.4, n = 40) => Array.from({ length: n + 1 }, (_, i) => [x + Math.cos(from + ((to - from) * i) / n) * rx, y + Math.sin(from + ((to - from) * i) / n) * ry]);
  const fill = (points, color) => {
    pen.fillStyle = color;
    pen.beginPath();
    for (const [x, y] of points) pen.lineTo(x, y);
    pen.fill();
  };
  if (what === "sign") {
    // An iron arm on a wall, and a board with a loaf on it
    line([[110, 40], [110, 470]], 9);
    line([[110, 90], [600, 90]], 10);
    line(arc(110, 200, 150, 110, -1.57, 0, 16), 6);
    for (const x of [270, 520]) line([[x, 92], [x, 148]], 5);
    const board = [[205, 150], [585, 150], [605, 280], [585, 420], [205, 420], [185, 280], [205, 150]];
    fill(board, "rgba(150,96,40,.22)");
    line(board, 8);
    const loaf = [...arc(395, 300, 132, 78, 3.14, 6.28, 24), ...arc(395, 300, 132, 40, 0, 3.14, 24)];
    fill(loaf, "rgba(178,104,36,.5)");
    line(loaf, 7);
    for (const x of [325, 390, 455]) line(arc(x, 292, 22, 52, 3.6, 5.2, 10), 6);
  } else {
    // Two rows of five lines, and a tune on them
    for (const top of [96, 300]) for (let i = 0; i < 5; i++) line([[50, top + i * 24], [674, top + i * 24]], 2.4);
    for (const top of [96, 300]) line([[96, top + 122], [84, top + 104], [100, top + 96], [106, top + 118], [96, top - 14], [112, top - 30], [118, top - 4], [82, top + 56], [92, top + 84], [118, top + 76], [110, top + 48], [94, top + 58]], 5);
    const notes = [[0, 62], [1, 69], [2, 71], [3, 66], [4, 67], [5, 69], [6, 64], [7, 62]];
    for (const [i, note] of notes) {
      const [x, y] = [190 + (i % 4) * 128, (i < 4 ? 96 : 300) + 96 - (note - 62) * 8];
      pen.save();
      pen.translate(x, y);
      pen.rotate(-0.35);
      fill(arc(0, 0, 18, 12.5), "rgba(40,36,38,.92)");
      pen.restore();
      line([[x + 16, y - 4], [x + 16, y - 72]], 5);
      if (i % 4 === 1) line([[x + 16, y - 72], [x + 144, y - 84]], 11);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;
  texture.colorSpace = THREE.NoColorSpace;
  return texture;
}
export const extras = ["sign", "song"].map((what) => {
  const uniforms = { ...sheet, drawing: { value: draw(what) }, shown: { value: 0 }, lamp: { value: 1 }, curl: { value: 1.1 } };
  const { vertexShader, fragmentShader } = paper.material;
  const mesh = new THREE.Mesh(paper.geometry, new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, side: THREE.DoubleSide, transparent: true, depthWrite: false, depthTest: false }));
  mesh.frustumCulled = false;
  mesh.visible = false;
  return Object.assign(mesh, { uniforms });
});
