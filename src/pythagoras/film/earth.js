// 5: The globe, where the sentence breaks.
import * as THREE from "three";
import { become, cloud, dust, far } from "./cloud.js";
import { big, hit, out, say, shot, sleep, to } from "./direct.js";
import { clamp, lerp } from "./geo.js";
import land from "./land.js";
import { wire } from "./lines.js";
import { snd } from "./sound.js";
import { add, BLUE, eye, GOLD, PI, RED, rnd, set, show, tint, V3, WHITE } from "./stage.js";


export const earth = set(drawEarth),
  es = { spin: 0, a: 0, o: 0, L: 1 },
  RE = 1.7,
  on = (la, lo, r = RE) => new V3(Math.cos(la) * Math.sin(lo) * r, Math.sin(la) * r, Math.cos(la) * Math.cos(lo) * r);
let lm;
{
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const x = c.getContext("2d", { willReadFrequently: true });
  x.fillStyle = "#fff";
  x.beginPath();
  for (const r of land) {
    const lo = r.filter((_, i) => !(i % 2));
    if (Math.max(...lo) - Math.min(...lo) > 300 && Math.abs(r[1]) < 40) continue;
    for (let i = 0; i < r.length; i += 2) x[i ? "lineTo" : "moveTo"](((r[i] + 180) / 360) * 1024, ((90 - r[i + 1]) / 180) * 512);
    x.closePath();
  }
  x.fill("evenodd");
  lm = x.getImageData(0, 0, 1024, 512).data;
}
export const L0 = (35 * PI) / 180,
  world = (i) => {
    if (i % 8 === 0) return far(1.2);
    for (let k = 0; ; k++) {
      const z = rnd() * 2 - 1,
        lo = rnd() * 2 * PI - PI,
        la = Math.asin(z),
        l = lm[(Math.min(511, Math.floor((0.5 - la / PI) * 512)) * 1024 + Math.min(1023, Math.floor((lo / (2 * PI) + 0.5) * 1024))) * 4 + 3] > 99;
      if (l || k > 5 || i % 11 === 0) {
        const p = on(la, lo + L0, RE * (l ? 1.003 : 1));
        return [p.x, p.y, p.z, l ? (rnd() < 0.16 ? GOLD : WHITE) : BLUE, l ? 0.34 : 0.3];
      }
    }
  };
earth.add(new THREE.Mesh(new THREE.SphereGeometry(RE * 0.985, 64, 48), new THREE.MeshBasicMaterial({ color: 0x01030a })));
const air = new THREE.Mesh(
  new THREE.SphereGeometry(RE * 1.16, 64, 48),
  new THREE.ShaderMaterial({
    ...add,
    side: THREE.BackSide,
    uniforms: { o: { value: 0 } },
    vertexShader:
      "varying vec3 n,v;void main(){vec4 w=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-w.xyz;gl_Position=projectionMatrix*w;}",
    fragmentShader:
      "varying vec3 n,v;uniform float o;void main(){float f=-dot(normalize(n),normalize(v));gl_FragColor=vec4(.12,.42,1.,o*pow(clamp(f*1.9,0.,1.),3.2)*.42);}",
  }),
);
earth.add(air);
export const arcs = [
    [[90, 0], [0, -45], BLUE],
    [[0, -45], [0, 45], GOLD],
    [[0, 45], [90, 45], RED],
  ].map(([a, b, c]) => {
    const w = wire(tint(c, 1.9), 6);
    w.pts = Array.from({ length: 65 }, (_, i) => {
      const t = i / 64,
        r = PI / 180;
      const p =
        a[0] === 90
          ? on((90 - 90 * t) * r, b[1] * r, RE * 1.012)
          : b[0] === 90
            ? on(90 * t * r, a[1] * r, RE * 1.012)
            : on(0, lerp(a[1], b[1], t) * r, RE * 1.012);
      return [p.x, p.y, p.z];
    });
    earth.add(w);
    return w;
  }),
  corner = [
    [90, 0],
    [0, -45],
    [0, 45],
  ].map(([, lo], i) => {
    const r = PI / 180,
      d = 9,
      q = 1.014,
      w = wire(new THREE.Color(3, 3, 3), 4),
      P =
        i === 0
          ? [on((90 - d) * r, -45 * r), on((90 - d * 1.41) * r, 0), on((90 - d) * r, 45 * r)]
          : [on(d * r, lo * r), on(d * r, (lo + (i === 1 ? d : -d)) * r), on(0, (lo + (i === 1 ? d : -d)) * r)];
    w.loop(
      P.map((p) => p.multiplyScalar(q).toArray()),
      0,
      false,
    );
    w.material.opacity = 0;
    earth.add(w);
    return w;
  });
function drawEarth() {
  earth.rotation.y = es.spin;
  cloud.rotation.y = es.spin;
  arcs.forEach((w, i) => {
    const k = Math.floor(clamp(es.a - i) * 64);
    w.visible = k > 0;
    if (k && w.k !== k) {
      w.k = k;
      w.loop(w.pts.slice(0, k + 1), 0, false);
    }
    w.material.opacity = es.L;
  });
  air.material.uniforms.o.value = es.o;
}

export async function theEarth() {
  show(earth);
  hit(1);
  snd.chord([36.7, 73.4, 110, 174.6]);
  Object.assign(es, { spin: -2.2, a: 0, o: 0, L: 1 });
  for (const { material } of corner) material.opacity = 0;
  dust.amp.value = 0;
  to(dust.o, { value: 1 }, 0.5);
  become(world, 2.2, { swirl: 1.6, size: 0.017, e: out });
  Object.assign(eye, { x: 0, y: 0.5, z: 2.4, lx: 0, ly: 0, lz: 0, fov: 85, roll: 0.4 });
  shot({ x: 0, y: 3.1, z: 6.7, ly: 0.1, fov: 42, roll: 0, fit: 1 }, 3, out);
  to(es, { o: 1 }, 2);
  to(es, { spin: 0 }, 4, out);
  await sleep(1.2);
  await say("everywhere");
  await say("walk", 1.2);
  const mark = (i, count) => {
    to(corner[i].material, { opacity: 1 }, 0.3);
    snd.ping([523, 659, 784][count - 1], 0.3);
    big(Array(count).fill("90°").join(" "), "angles");
  };
  snd.rise(1.5, 0.2);
  await to(es, { a: 1 }, 1.5);
  mark(1, 1);
  await to(es, { a: 2 }, 1.4);
  mark(2, 2);
  await to(es, { a: 3 }, 1.4);
  mark(0, 3);
  hit(1.1);
  await say("threeRight");
  await say("paper");
  big(null);
  await say("offBy");
  await say("round");
  await say("neverLeaving");
}
