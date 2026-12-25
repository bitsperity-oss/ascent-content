// The small world on top of a tower: a car that is sold, the two people, and somebody with a book and a pen. 1 unit = 1 metre.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { createPerson, dress } from "../../../shared/together/people.js";

const skin = (color, roughness = 0.6, metalness = 0) => dress(new THREE.MeshStandardMaterial({ color, roughness, metalness }), { rim: 1.6, carve: 0.1, grain: 0.5 });

/** A small old city car, 3.4 metres long, that looks along +x. */
function buildCar() {
  const group = new THREE.Group();
  const paint = skin("#1f7f7c", 0.34, 0.1);
  const dark = skin("#191c20", 0.5);
  const glass = new THREE.MeshStandardMaterial({ color: "#2b3d47", roughness: 0.12, metalness: 0.4 });
  const chrome = skin("#d8d4cc", 0.3, 0.3);
  const side = (points, deep, bevel, material) => {
    const shape = new THREE.Shape();
    shape.moveTo(...points[0]);
    for (const p of points.slice(1)) p.length === 2 ? shape.lineTo(...p) : shape.bezierCurveTo(...p);
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: deep, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 5, curveSegments: 20 });
    geometry.translate(0, 0, -deep / 2);
    const mesh = new THREE.Mesh(geometry, material);
    group.add(mesh);
    return mesh;
  };
  side([[-1.55, 0.36], [1.52, 0.36], [1.64, 0.4, 1.66, 0.62, 1.6, 0.7], [1.5, 0.84, 1.0, 0.86, 0.78, 0.88], [-1.3, 0.9], [-1.62, 0.9, -1.68, 0.4, -1.55, 0.36]], 1.2, 0.12, paint);
  // The cabin: dark glass, and over it a roof on four posts.
  side([[-1.2, 0.9], [0.86, 0.88], [0.7, 0.98, 0.42, 1.32, 0.3, 1.38], [0.1, 1.46, -0.8, 1.46, -0.95, 1.38], [-1.1, 1.3, -1.2, 1.0, -1.2, 0.9]], 1.08, 0.06, glass);
  side([[0.34, 1.4], [0.1, 1.53, -0.84, 1.53, -1.02, 1.4], [-0.9, 1.44, -0.7, 1.45, -0.36, 1.45], [0.0, 1.45, 0.2, 1.44, 0.34, 1.4]], 1.12, 0.055, paint);
  const post = (x, y, turn, high, wide = 0.09) => [1, -1].forEach((s) => {
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(wide, high, 0.07, 2, 0.03), paint);
    mesh.position.set(x, y, s * 0.585);
    mesh.rotation.z = turn;
    group.add(mesh);
  });
  post(0.6, 1.14, 0.72, 0.66);
  post(-0.32, 1.17, 0, 0.56, 0.1);
  post(-1.12, 1.15, -0.2, 0.56, 0.16);
  for (const [x, s] of [[1, 1], [1, -1], [-1.02, 1], [-1.02, -1]]) {
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.225, 0.095, 14, 32), dark);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.1, 28).rotateX(Math.PI / 2), chrome);
    const arch = new THREE.Mesh(new THREE.CylinderGeometry(0.385, 0.385, 0.06, 32).rotateX(Math.PI / 2), dark);
    arch.position.set(x, 0.38, s * 0.7);
    wheel.position.set(x, 0.32, s * 0.72);
    hub.position.set(x, 0.32, s * 0.73);
    group.add(arch, wheel, hub);
  }
  const lamp = new THREE.MeshStandardMaterial({ color: "#fff3d8", roughness: 0.3, emissive: "#ffd48a", emissiveIntensity: 0 });
  for (const s of [1, -1]) {
    const round = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 14), lamp);
    round.scale.x = 0.55;
    round.position.set(1.66, 0.66, s * 0.47);
    const back = new THREE.Mesh(new RoundedBoxGeometry(0.05, 0.16, 0.1, 2, 0.02), skin("#b3261a", 0.4));
    back.position.set(-1.72, 0.68, s * 0.5);
    const handle = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.035, 0.03, 2, 0.012), chrome);
    handle.position.set(-0.16, 0.8, s * 0.73);
    group.add(round, back, handle);
  }
  for (const x of [1.72, -1.72]) {
    const bumper = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.1, 1.36, 3, 0.045), chrome);
    bumper.position.set(x, 0.42, 0);
    group.add(bumper);
  }
  // The gaps around the door.
  for (const [x, y, wide, high, turn] of [[0.52, 0.68, 0.014, 0.42, -0.1], [-0.34, 0.68, 0.014, 0.42, 0], [0.11, 0.47, 0.84, 0.014, 0]]) {
    const gap = new THREE.Mesh(new THREE.BoxGeometry(wide, high, 0.01), dark);
    gap.position.set(x, y, 0.718);
    gap.rotation.z = turn;
    group.add(gap);
  }
  return { group, lamp };
}

/** The book of the one person: both pages with what was paid, and one line that can be crossed out. */
function buildDesk() {
  const group = new THREE.Group();
  const stone = skin("#2c2a2a", 0.75);
  const foot = new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.98, 0.5, 3, 0.03), stone);
  foot.position.y = 0.49;
  const top = new THREE.Group();
  const board = new THREE.Mesh(new RoundedBoxGeometry(1.34, 0.07, 0.86, 3, 0.02), stone);
  const canvas = Object.assign(document.createElement("canvas"), { width: 1024, height: 640 });
  const pen = canvas.getContext("2d");
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const car = (x, y, s) => {
    pen.save();
    pen.translate(x, y);
    pen.scale(s, s);
    pen.beginPath();
    pen.moveTo(-50, 0);
    pen.lineTo(-48, -20);
    pen.lineTo(-30, -23);
    pen.quadraticCurveTo(-24, -44, -10, -44);
    pen.lineTo(12, -44);
    pen.quadraticCurveTo(22, -40, 30, -23);
    pen.quadraticCurveTo(50, -22, 50, 0);
    pen.fill();
    for (const wheel of [-28, 28]) pen.beginPath(), pen.arc(wheel, 1, 11, 0, 7), pen.fill();
    pen.restore();
  };
  function draw(crossed) {
    pen.fillStyle = "#f3ecdc";
    pen.fillRect(0, 0, 1024, 640);
    const fold = pen.createLinearGradient(420, 0, 604, 0);
    fold.addColorStop(0, "rgb(120 100 70 / 0)");
    fold.addColorStop(0.5, "rgb(90 70 45 / .55)");
    fold.addColorStop(1, "rgb(120 100 70 / 0)");
    pen.fillStyle = fold;
    pen.fillRect(420, 0, 184, 640);
    pen.strokeStyle = "rgb(60 50 40 / .5)";
    pen.lineWidth = 7;
    pen.lineCap = "round";
    for (const x of [70, 580]) for (let i = 0; i < 6; i++) {
      if (x > 500 && (i === 2 || i === 3)) continue;
      pen.beginPath();
      for (let k = 0; k <= 30; k++) pen.lineTo(x + k * 12, 90 + i * 92 + Math.sin(k * 1.9 + i * 2 + x) * 7);
      pen.stroke();
    }
    pen.fillStyle = "#1d1813";
    car(660, 338, 1.35);
    pen.font = "700 66px Martian";
    pen.fillText("10.000".replace(".", draw.mark ?? ","), 745, 338, 230);
    if (crossed > 0) {
      pen.strokeStyle = "#ff5a0a";
      pen.lineWidth = 20;
      pen.beginPath();
      pen.moveTo(570, 330);
      pen.lineTo(570 + 425 * crossed, 330 - 24 * crossed);
      pen.stroke();
    }
    map.needsUpdate = true;
  }
  // Two pages that rise to the fold.
  const sheet = new THREE.PlaneGeometry(1.24, 0.78, 48, 1);
  const place = sheet.attributes.position;
  for (let i = 0; i < place.count; i++) {
    const x = Math.abs(place.getX(i)) / 0.62;
    place.setZ(i, 0.06 + 0.075 * Math.sin(Math.min(1, x * 1.1) * Math.PI) ** 0.8 * (1 - x * 0.35));
  }
  sheet.computeVertexNormals();
  const pages = new THREE.Mesh(sheet.rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map, roughness: 0.9, side: THREE.DoubleSide }));
  const cover = new THREE.Mesh(new RoundedBoxGeometry(1.3, 0.05, 0.82, 2, 0.02), skin("#7c2f14", 0.6));
  cover.position.y = 0.05;
  pages.position.y = 0.01;
  top.add(board, cover, pages);
  top.position.y = 1.03;
  top.rotation.x = 0.5;
  group.add(foot, top);
  return { group, draw };
}

/** A soft dark spot under what stands on the stone. */
function shade(wide, deep) {
  const canvas = Object.assign(document.createElement("canvas"), { width: 128, height: 128 });
  const pen = canvas.getContext("2d");
  const soft = pen.createRadialGradient(64, 64, 8, 64, 64, 64);
  soft.addColorStop(0, "rgb(0 0 0 / .85)");
  soft.addColorStop(1, "rgb(0 0 0 / 0)");
  pen.fillStyle = soft;
  pen.fillRect(0, 0, 128, 128);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(wide, deep).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(canvas), transparent: true, depthWrite: false }));
  mesh.position.y = 0.012;
  return mesh;
}

export function createYard() {
  const group = new THREE.Group();
  const you = createPerson({ seed: 5, look: { garment: "coat", head: "none", hair: "bob", scarf: true, satchel: false, beard: 0 }, colors: { coat: "#e9e2d3", accent: "#1f7f7c", legs: "#2b3040", hair: "#3a2419" } });
  const buyer = createPerson({ seed: 9, look: { garment: "jacket", head: "hat", hair: "short", scarf: false, satchel: false, beard: 0.6, height: 1.8 }, colors: { coat: "#5b4a7d", accent: "#5b4a7d", legs: "#23252e", hair: "#2c1a14", trim: "#2a2230" } });
  const clerk = createPerson({ seed: 14, look: { garment: "coat", head: "none", hair: "short", glasses: true, scarf: false, satchel: false, belt: false }, colors: { coat: "#3d4a63", hair: "#d8d0c4", legs: "#23252e" } });
  const car = buildCar();
  const desk = buildDesk();
  const people = [you, buyer, clerk];
  for (const one of people) {
    one.group.add(shade(1.1, 1.1));
    group.add(one.group);
  }
  car.group.add(shade(4.4, 2.6));
  desk.group.add(shade(1.6, 1.4));
  group.add(car.group, desk.group);
  const glow = new THREE.PointLight("#ff6a1c", 0, 0, 1.6);
  const lights = [new THREE.HemisphereLight("#f2f1ee", "#6b5a4e", 2.1), new THREE.DirectionalLight("#fff1dc", 2.6)];
  lights[1].position.set(-5.5, 6.2, 5.6);
  return {
    group, you, buyer, clerk, car, desk, glow, lights,
    /** Who and what is there. Nobody else is. */
    show(...names) {
      const all = { you: you.group, buyer: buyer.group, clerk: clerk.group, car: car.group, desk: desk.group };
      for (const [name, one] of Object.entries(all)) one.visible = names.includes(name);
      group.visible = names.length > 0;
    },
    update(dt) {
      if (group.visible) for (const one of people) if (one.group.visible) one.update(dt);
    },
  };
}
