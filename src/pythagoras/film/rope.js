// 1: A rope across a football pitch.
import * as THREE from "three";
import { become, dust, far } from "./cloud.js";
import { back, big, hit, hush, inn, lin, out, say, shot, sleep, to } from "./direct.js";
import { clamp } from "./geo.js";
import { flat, pull, where } from "./hands.js";
import { wire } from "./lines.js";
import { snd } from "./sound.js";
import { add, BLUE, eye, GOLD, PI, RED, rnd, set, show, tint, WHITE } from "./stage.js";
import { num } from "./words.js";


export const rope = set(drawRope),
  rs = { h: 0, bus: -90, tri: 0, tip: 0, tipO: 0 },
  rl = wire(tint(BLUE, 3), 7),
  rg = wire(tint(GOLD, 1.6), 2),
  rt = wire(tint(RED, 2), 3),
  man = new THREE.Group(),
  bus = new THREE.Group();
rope.add(rl, rg, rt, man, bus);
{
  const m = new THREE.MeshBasicMaterial({ color: 0x9fb4e8 }),
    b = (r, h, x, y) => {
      const o = new THREE.Mesh(new THREE.CapsuleGeometry(r, h, 6, 14), m);
      o.position.set(x, y, 0);
      man.add(o);
      return o;
    };
  b(0.17, 0.45, 0, 1.12);
  b(0.075, 0.72, -0.1, 0.43).rotation.z = -0.09;
  b(0.075, 0.72, 0.1, 0.43).rotation.z = 0.09;
  b(0.055, 0.5, -0.27, 1.08).rotation.z = -0.22;
  b(0.055, 0.5, 0.27, 1.08).rotation.z = 0.22;
  const k = new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 14), m);
  k.position.y = 1.68;
  man.add(k);
  man.position.set(-2.6, 0, 0);
  const box = (w, h, d, x, y, z, c) => {
      const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: c }));
      o.position.set(x, y, z);
      bus.add(o);
      return o;
    },
    body = new THREE.Color(0.3, 0.018, 0.012),
    win = new THREE.Color(1.5, 0.95, 0.42),
    dk = new THREE.Color(0.01, 0.01, 0.015);
  box(2.5, 4.05, 11, 0, 2.38, 0, body);
  box(2.52, 0.1, 11.02, 0, 2.5, 0, new THREE.Color(1.3, 0.1, 0.05));
  for (const y of [1.65, 3.45]) {
    box(2.15, 0.85, 0.04, 0, y, 5.51, win);
    for (let i = 0; i < 7; i++) for (const s of [-1, 1]) box(0.04, 0.82, 1.15, s * 1.26, y, -4.5 + i * 1.5, win);
  }
  for (const s of [-1, 1]) {
    box(0.42, 0.26, 0.06, s * 0.88, 0.72, 5.52, new THREE.Color(9, 8, 6));
    for (const z of [-3.4, 3.4]) {
      const o = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.3, 24), new THREE.MeshBasicMaterial({ color: dk }));
      o.rotation.z = PI / 2;
      o.position.set(s * 1.13, 0.5, z);
      bus.add(o);
    }
  }
  const beam = new THREE.Mesh(
    new THREE.PlaneGeometry(9, 26),
    new THREE.ShaderMaterial({
      ...add,
      uniforms: {},
      vertexShader: "varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader:
        "varying vec2 u;void main(){float y=u.y,w=.12+.38*(1.-y);float d=abs(u.x-.5)/w;gl_FragColor=vec4(1.,.85,.6,.42*exp(-d*d*3.)*y*y);}",
    }),
  );
  beam.rotation.x = -PI / 2;
  beam.position.set(0, 0.03, 18.4);
  bus.add(beam);
}
export const field = (i) => {
  const r = rnd();
  if (i % 9 === 0) return far(0.8);
  if (r < 0.5) {
    const x = (rnd() * 2 - 1) * 50,
      z = (rnd() * 2 - 1) * 32,
      k = Math.floor(rnd() * 6),
      a = rnd() * 2 * PI,
      j = () => (rnd() - 0.5) * 0.13;
    const q =
      k < 2
        ? [x, k ? 32 : -32]
        : k === 2
          ? [rnd() < 0.5 ? -50 : 50, z]
          : k === 3
            ? [0, z]
            : k === 4
              ? [Math.cos(a) * 9.15, Math.sin(a) * 9.15]
              : [(rnd() < 0.5 ? -1 : 1) * (50 - (rnd() < 0.5 ? 16.5 : rnd() * 16.5)), (rnd() * 2 - 1) * 20];
    return [q[0] + j(), 0, q[1] + j(), WHITE, 0.4];
  }
  if (r < 0.56) {
    const s = rnd() < 0.5 ? -50 : 50,
      k = rnd();
    return k < 0.6 ? [s, rnd() * 2.44, rnd() < 0.5 ? -3.66 : 3.66, WHITE, 0.7] : [s, 2.44, (rnd() * 2 - 1) * 3.66, WHITE, 0.7];
  }
  return [(rnd() * 2 - 1) * 62, -rnd() * 0.05, (rnd() * 2 - 1) * 44, new THREE.Color(0.05, 0.3, 0.22), 0.5];
};
function drawRope() {
  const h = rs.h,
    S = [];
  for (let i = 0; i < 40; i++)
    S.push([-50 + i * 2.5, h * (1 - Math.abs(-50 + i * 2.5) / 50), 0], [-50 + (i + 1) * 2.5, h * (1 - Math.abs(-47.5 + i * 2.5) / 50), 0]);
  rl.set(S.flat());
  rg.set([0, 0, 0, 0, h, 0, 0, 0.02, 0, 50, 0.02, 0, 0, h, 0, 50, 0.02, 0]);
  rg.material.opacity = rs.tri;
  rt.visible = rs.tipO > 0;
  rt.material.opacity = rs.tipO;
  rt.set([-4, rs.tip, 0, 4, rs.tip, 0]);
  bus.position.set(4.6, 0, rs.bus);
  bus.visible = rs.bus > -90;
}
export const heave = (first) =>
  pull(
    "lift",
    () => where([0, rs.h, 0]),
    (e, dx, dy) => {
      rs.h = e ? clamp(flat()[1], 0, 14) : clamp(rs.h + dy * 0.3, 0, 14);
      big(num(rs.h, 1) + "<small>m</small>");
      snd.hum(rs.h / 14, true);
    },
    () => {
      snd.hum(0, false);
      return true;
    },
    () => to(rs, { h: first ? 1.4 : 13 }, 1.4),
  );

/** What the person guessed, the first time and the second. */
export const guesses = {};

export async function theRope() {
  show(rope);
  Object.assign(rs, { h: 0, bus: -90, tri: 0, tipO: 0 });
  snd.chord([43.7, 87.3, 130.8, 174.6]);
  dust.amp.value = 0.004;
  hit(1);
  become(field, 2.6, { swirl: 7, size: 0.055, e: out });
  Object.assign(eye, { x: -56, y: 2.2, z: 7, lx: -30, ly: 1.5, lz: 0, fov: 72, roll: -0.12 });
  await sleep(0.5);
  say("rope");
  shot({ x: -4, y: 1.8, z: 13, lx: 8, ly: 1, roll: 0.06 }, 4.2);
  await sleep(3.4);
  shot({ x: 0, y: 2.6, z: 19, lx: 0, ly: 3.4, roll: 0, fov: 46 }, 2.2);
  await say("oneMore");
  say("howHigh", 0);
  await heave(true);
  guesses.first = rs.h;
  hush();
  big(null);
  await sleep(0.35);

  await letGo(7.09, 5.4, 20, 60);
  big("7<small>m</small>");
  if (guesses.first < 5) say("yourGuess", 0, num(guesses.first, 1));
  else say(guesses.first > 9 ? "tooHigh" : "goodGuess", 0);
  snd.rise(2.4, 0.35);
  to(rs, { bus: 34 }, 3.6, lin);
  await sleep(1.7);
  say("bus", 0);
  await sleep(1.9);
  big(null);
  snd.boom(0.5);
  await say("fromOne");
  to(rs, { tri: 1, tipO: 0 }, 1);
  shot({ x: 26, y: 9, z: 42, lx: 24, ly: 2, fov: 42, fit: 1.35 }, 2.6);
  await say("blame");
  await say("secret");
}

/** The rope draws breath, marks the guess in red and jumps to its true height. */
export async function letGo(height, ly, z, fov) {
  rs.tip = rs.h;
  rs.tipO = 1;
  snd.rise(1.4, 0.5);
  shot({ fov: fov - 20, z: z - 3 }, 1.4, inn);
  await to(rs, { h: Math.max(0, rs.h - 0.8) }, 1.4, inn);
  hit(1.3);
  shot({ fov, z, ly }, 0.7, out);
  await to(rs, { h: height }, 0.55, back);
}
