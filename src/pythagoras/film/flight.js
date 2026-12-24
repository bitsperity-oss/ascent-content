// 6: The flight, where time is a side of the triangle.
import * as THREE from "three";
import { dust } from "./cloud.js";
import { big, hit, hush, inn, out, say, shot, sleep, to } from "./direct.js";
import { corner, es } from "./earth.js";
import { hold } from "./hands.js";
import { wire } from "./lines.js";
import { snd } from "./sound.js";
import { add, BLUE, calm, eye, GOLD, H, L, phone, PI, RED, rnd, set, show, tint, W, WHITE } from "./stage.js";
import { num, t } from "./words.js";


export const warp = set(drawWarp),
  ws = { v: 0, o: 0, tri: 0, phi: 0 },
  WN = phone ? 3500 : 9000,
  wg = new THREE.BufferGeometry();
{
  const p = new Float32Array(WN * 6),
    e = new Float32Array(WN * 4);
  for (let i = 0; i < WN; i++) {
    const a = rnd() * 2 * PI,
      r = 2.4 + Math.pow(rnd(), 0.6) * 26,
      z = rnd() * 120,
      h = rnd();
    for (let k = 0; k < 2; k++) {
      p.set([Math.cos(a) * r, Math.sin(a) * r, z], i * 6 + k * 3);
      e.set([k, h], i * 4 + k * 2);
    }
  }
  wg.setAttribute("position", new THREE.BufferAttribute(p, 3));
  wg.setAttribute("e", new THREE.BufferAttribute(e, 2));
}
const wu = { z: { value: 0 }, len: { value: 0 }, o: { value: 0 }, b: { value: 0 } },
  streak = new THREE.LineSegments(
    wg,
    new THREE.ShaderMaterial({
      ...add,
      uniforms: wu,
      vertexShader:
        "attribute vec2 e;uniform float z,len,b;varying vec4 c;void main(){vec3 p=position;float q=mod(p.z+z,120.);p.z=q-112.-e.x*(.25+len);p.xy*=1.-b*.45*smoothstep(-10.,-100.,p.z);c=vec4(mix(mix(vec3(1.,.75,.45),vec3(.75,.88,1.),e.y),vec3(.35,.6,1.),b*(1.-e.x)),(1.-e.x*.95)*smoothstep(0.,25.,q)*(.35+.65*e.y));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",
      fragmentShader: "varying vec4 c;uniform float o;void main(){gl_FragColor=vec4(c.rgb,c.a*o);}",
    }),
  );
streak.frustumCulled = false;
const t1 = wire(tint(BLUE, 3), 6),
  t2 = wire(tint(RED, 2.4), 6),
  t3 = wire(tint(GOLD, 2.4), 7),
  tq = wire(tint(WHITE, 0.5), 1.5);
warp.add(streak, t1, t2, t3, tq);
function drawWarp(dt) {
  wu.z.value += dt * (4 + ws.v * 190);
  wu.len.value = ws.v * ws.v * 26;
  // Long streaks lie over each other. Dimmed, they stay lines and the numbers stay readable.
  wu.o.value = ws.o * (1 - 0.86 * Math.min(1, ws.v * 1.4) ** 2);
  wu.b.value = ws.v;
  const y = 1 / Math.cosh(ws.phi),
    x = Math.tanh(ws.phi),
    k = 2,
    z = -5,
    a = [-1, -0.75],
    b = [a[0] + x * k, a[1]],
    c = [b[0], a[1] + y * k];
  t1.set([...b, z, ...c, z]);
  t2.set([...a, z, ...b, z]);
  t3.set([...a, z, ...c, z]);
  const q = [];
  for (let i = 0; i < 40; i++)
    for (const j of [i, i + 1]) q.push(a[0] + Math.cos(((j / 40) * PI) / 2) * k, a[1] + Math.sin(((j / 40) * PI) / 2) * k, z);
  tq.set(q);
  [t1, t2, t3, tq].forEach((w) => (w.material.opacity = ws.tri));
}

const YEAR = 31_557_600;
const FLIGHT = 10;

/** Seconds in the largest unit that still says something. */
function span(s) {
  const { s: seconds, min, h, days, years } = t("units");
  if (s < 60) return `${num(s, 1)} ${seconds}`;
  if (s < 3600) return `${num(s / 60)} ${min}`;
  if (s < 86_400) return `${num(s / 3600)} ${h}`;
  return s < YEAR ? `${num(s / 86_400)} ${days}` : `${num(s / YEAR)} ${years}`;
}

/** The speed in percent of light, with as many nines as it has. */
function percent(phi) {
  const rest = 200 / (Math.exp(2 * phi) + 1);
  const nines = Math.max(0, Math.floor(-Math.log10(rest)));
  return nines < 1 ? num(Math.floor(Math.tanh(phi) * 100)) : `${num(99.1, 1).slice(0, 3)}${"9".repeat(Math.min(nines, 16))}`;
}

export async function theFlight() {
  snd.chord([32.7, 65.4, 98, 155.6]);
  Object.assign(ws, { v: 0, o: 0, tri: 0, phi: 0 });
  to(dust.o, { value: 0 }, 1.6);
  to(es, { L: 0, o: 0 }, 1);
  for (const { material } of corner) to(material, { opacity: 0 }, 0.6);
  await shot({ x: 0, y: 0, z: 9, ly: 0, fov: 45 }, 1.6, inn);
  show(warp);
  Object.assign(eye, { x: 0, y: 0, z: 0, lx: 0, ly: 0, lz: -10, fov: 55, roll: 0, drift: 0 });
  to(ws, { o: 1 }, 1.4);
  await say("lastSecret");
  hush();
  to(ws, { tri: 1 }, 0.8);

  let here = 0;
  let home = 0;
  await hold("fly", FLIGHT, () => [W / 2, H * 0.8], (p, isHeld, dt) => {
    ws.phi = p ** 1.5 * 23;
    ws.v = calm ? p * 0.35 : p;
    if (isHeld) {
      here += dt;
      home += Math.cosh(ws.phi) * dt;
    }
    eye.fov = 55 + p * 62;
    eye.roll = p * p * 0.7;
    eye.shake = calm ? 0 : p * 0.02;
    L.zoom.value = calm ? 0 : p * 0.8;
    L.ab.value = calm ? 0 : p * 0.05;
    big(
      `<div class="b"><small>${t("withYou")}</small>${num(here, 1)} s</div><div class="g"><small>${t("onEarth")}</small>${span(home)}</div>
      <div class="speed">${p > 0.02 ? t("light", percent(ws.phi)) : "&nbsp;"}</div>`,
      "two",
    );
  });
  hit(1.6);
  to(L.zoom, { value: 0 }, 0.8, out);
  to(ws, { v: 0, tri: 0 }, 1.2, out);
  shot({ fov: 50, roll: 0 }, 1.4, out);
  await sleep(1.4);
  await say("forYou", undefined, num(here));
  await say("forOthers", undefined, span(home).replaceAll(" ", "_"));
  big(null);
  await say("shortSide");
  await say("longSide");
  await say("noShip");
  eye.drift = 1;
}
