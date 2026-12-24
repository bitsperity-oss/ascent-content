// 3: One cut is the whole proof.
import * as THREE from "three";
import { become, dust, far } from "./cloud.js";
import { big, hit, hush, inn, lin, now, out, say, shot, sleep, to } from "./direct.js";
import { clamp, foot, lerp } from "./geo.js";
import { ptr, ring, where } from "./hands.js";
import { wire } from "./lines.js";
import { snd } from "./sound.js";
import { add, BLUE, G, GOLD, H, PI, RED, set, show, tint, V3 } from "./stage.js";
import { A, B, tank, tk } from "./sand.js";


export const cut = set(drawCut),
  cs = { gap: 0, fa: 0, fb: 0, o: 0, ghost: 0, lz: 0, gold: 1 },
  CT = [Math.cos(1.95), Math.sin(1.95)],
  FT = foot(A, B, CT);
function glass(P, c, sm) {
  const s = new THREE.Shape(P.map((p) => new THREE.Vector2(...p))),
    g = new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelSize: 0.018, bevelThickness: 0.02, bevelSegments: 3 });
  g.translate(0, 0, -0.08);
  const u = { c: { value: c.clone() }, o: { value: 1 }, ...G },
    m = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({
        ...add,
        side: THREE.DoubleSide,
        uniforms: u,
        vertexShader:
          "varying vec3 n,v,q;void main(){q=position;vec4 w=modelViewMatrix*vec4(position,1.);v=-w.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*w;}",
        fragmentShader:
          "varying vec3 n,v,q;uniform vec3 c;uniform float o,t;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));float s=exp(-pow(fract(q.x*.35+q.y*.5-t*.16)*3.-1.,2.)*9.);gl_FragColor=vec4(c*(.09+f*f*.8)+s*.1*c,o);}",
      }),
    );
  const w = wire(tint(c, 2.6), 3.5),
    o = [];
  for (let i = 0; i < 3; i++)
    if (i !== sm)
      for (const z of [-0.1, 0.1]) {
        const a = P[i],
          b = P[(i + 1) % 3];
        o.push(...a, z, ...b, z);
      }
  w.set(o);
  const ws = wire(tint(c, 2.6), 3.5),
    e = P[sm],
    h = P[(sm + 1) % 3];
  ws.set([-0.1, 0.1].flatMap((z) => [...e, z, ...h, z]));
  const G2 = new THREE.Group();
  G2.add(m, w, ws);
  G2.fade = (k, q) => {
    u.o.value = k;
    w.material.opacity = k;
    ws.material.opacity = k * q;
  };
  G2.col = (c) => {
    u.c.value.copy(c);
    w.material.color.copy(tint(c, 2.6));
    ws.material.color.copy(tint(c, 2.6));
  };
  return G2;
}
const gB = glass([A, FT, CT], BLUE, 1),
  gR = glass([FT, B, CT], RED, 2),
  ghost = wire(tint(GOLD, 1.8), 3).loop([A, B, CT]),
  laser = wire(new THREE.Color(6, 5, 4), 5);
cut.add(gB, gR, ghost, laser);
// Turned over around half the angle and enlarged, each piece fits exactly on the whole.
const flip = (g, P, ang, s, t, dx) => {
  const ax = new V3(Math.cos(ang), Math.sin(ang), 0),
    o = new V3(P[0], P[1], 0),
    k = lerp(1, s, t);
  g.matrixAutoUpdate = false;
  g.matrix
    .makeTranslation(o.x + dx * (1 - t), o.y, 0)
    .multiply(new THREE.Matrix4().makeRotationAxis(ax, PI * t))
    .multiply(new THREE.Matrix4().makeScale(k, k, k))
    .multiply(new THREE.Matrix4().makeTranslation(-o.x, -o.y, 0));
};
export function drawCut() {
  const al = Math.atan2(CT[1], CT[0] + 1),
    be = Math.atan2(CT[1], 1 - CT[0]);
  flip(gB, A, al / 2, 1 / Math.cos(al), cs.fb, -cs.gap);
  flip(gR, B, PI - be / 2, 1 / Math.cos(be), cs.fa, cs.gap);
  const sq = clamp(cs.gap * 9 + cs.fa + cs.fb);
  gB.fade(cs.o * (1 - 0.85 * cs.fa), sq);
  gR.fade(cs.o * (1 - 0.85 * cs.fb), sq);
  gB.col(BLUE.clone().lerp(GOLD, cs.gold));
  gR.col(RED.clone().lerp(GOLD, cs.gold));
  ghost.material.opacity = cs.ghost;
  laser.visible = cs.lz > 0 && cs.lz < 1;
  laser.set([CT[0], CT[1] + 0.5, 0.1, CT[0], lerp(CT[1] + 0.5, -0.4, cs.lz), 0.1]);
}

export async function theCut() {
  Object.assign(cs, { gap: 0, fa: 0, fb: 0, o: 0, ghost: 0, lz: 0, gold: 1 });
  drawCut();
  snd.chord([41.2, 82.4, 123.5, 196]);
  if (tank.visible) to(tk, { burst: 2.4, line: 0, th: 1.95 }, 0.9, inn);
  to(dust.o, { value: 0.9 }, 1);
  become(() => far(1.4), 1.6, { swirl: 1, size: 0.05 });
  await sleep(0.8);
  show(cut);
  shot({ x: 0.9, y: 0.7, z: 4.7, lx: 0, ly: 0.2, lz: 0, fov: 38, fit: 1, roll: 0 }, 2);
  to(cs, { o: 1 }, 1.2);
  await say("why");
  say("cutIt", 0);
  await swipe();
  hush();
  snd.rise(0.35, 0.5);
  await to(cs, { lz: 1 }, 0.32, lin);
  hit(1);
  to(cs, { gap: 0.22, gold: 0 }, 0.9, out);
  await say("twoPieces");

  say("nowBlue", 0);
  to(cs, { ghost: 1 }, 0.5);
  snd.rise(1.6, 0.25);
  await to(cs, { fb: 1 }, 1.7);
  hit(0.7);
  snd.ping(587);
  await say("fits");
  to(cs, { fb: 0 }, 0.9);
  say("nowRed", 0);
  snd.rise(1.4, 0.25);
  await to(cs, { fa: 1 }, 1.5);
  hit(0.7);
  snd.ping(740);
  await sleep(0.9);
  await to(cs, { fa: 0 }, 0.9);

  snd.rise(0.7, 0.3);
  await to(cs, { gap: 0, ghost: 0 }, 0.6, inn);
  hit(1.2);
  shot({ x: 0, y: 0.3, z: 5.4, ly: 0.55 }, 1.2, out);
  await say("twoCopies");
  big("a² + b² = c²", "formula");
  await say("sum");
  await say("allShapes");
  big(null);
  await say("proof");
}

const swipe = () =>
  new Promise((done) => {
    let idle = 0;
    let from;
    const end = () => {
      now.gate = null;
      done();
    };
    now.gate = {
      label: "swipe",
      at: () => where([CT[0], CT[1] + 0.1, 0]),
      frame(dt) {
        idle += dt;
        ring.style.setProperty("--p", 0);
        ring.classList.toggle("held", ptr.d);
        if (idle > 11) end();
      },
      down: () => (from = ptr.y),
      move: () => ptr.d && ptr.y - from > H * 0.13 && end(),
      key: (_x, y) => y < 0 && end(),
    };
  });
