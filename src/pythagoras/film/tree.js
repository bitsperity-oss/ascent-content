// 4: A tree that says the same sentence eight thousand times.
import * as THREE from "three";
import { become, dust, far } from "./cloud.js";
import { cs } from "./cut.js";
import { hit, hush, inn, lin, out, say, shot, sleep, to } from "./direct.js";
import { clamp } from "./geo.js";
import { ptr, pull } from "./hands.js";
import { snd } from "./sound.js";
import { G, H, phone, PI, set, show, V3, W } from "./stage.js";
import { num } from "./words.js";


export const tree = set(drawTree),
  DEP = phone ? 10 : 12,
  TN = 2 ** (DEP + 1) - 1,
  ts = { g: 0, al: 0.72, tw: 0, o: 1 },
  box = new THREE.BoxGeometry(1, 1, 1);
box.translate(0.5, 0.5, 0);
const lvl = new THREE.InstancedBufferAttribute(new Float32Array(TN), 1);
box.setAttribute("lv", lvl);
const wood = new THREE.InstancedMesh(
  box,
  new THREE.ShaderMaterial({
    uniforms: { ...G, o: { value: 1 } },
    vertexShader:
      "attribute float lv;varying vec2 u;varying vec3 c;varying float d;void main(){u=uv;vec3 a=vec3(1.,.5,.08),b=vec3(1.,.1,.12),e=vec3(.12,.4,1.);c=(lv<.5?mix(a,b,lv*2.):mix(b,e,lv*2.-1.))*(1.-.66*lv);vec4 v=modelViewMatrix*instanceMatrix*vec4(position,1.);d=-v.z;gl_Position=projectionMatrix*v;}",
    fragmentShader:
      "varying vec2 u;varying vec3 c;varying float d;uniform float o,t;void main(){vec2 q=abs(u-.5)*2.;float m=max(q.x,q.y),w=max(.06,fwidth(m)*1.6),e=smoothstep(1.-w*2.,1.-w*.4,m);gl_FragColor=vec4((c*(.07+.16*u.y)+c*e*2.1)*o*smoothstep(26.,5.,d),1.);}",
  }),
  TN,
);
wood.frustumCulled = false;
tree.add(wood);
const Ms = Array.from({ length: TN }, () => new THREE.Matrix4()),
  mt = new THREE.Matrix4(),
  mr = new THREE.Matrix4(),
  I = new THREE.Matrix4();
const LV = Uint8Array.from({ length: TN }, (_, i) => Math.floor(Math.log2(i + 1))),
  kid = Array.from({ length: (DEP + 1) * 14 }, () => new THREE.Matrix4()),
  v1 = new V3(1, 1, 1);
LV.forEach((l, i) => (lvl.array[i] = l / DEP));
function drawTree() {
  const t = G.t.value;
  // Seven strengths of wind per level, so each cube costs a single multiplication.
  for (let l = 0; l < DEP; l++)
    for (let w = 0; w < 7; w++)
      for (const s of [0, 1]) {
        const a = ts.al + Math.sin(t * 0.9 + l * 0.7 + w * 0.4) * 0.006 * l,
          c = Math.cos(a),
          q = Math.sin(a),
          k = s ? q : c,
          M = kid[(l * 7 + w) * 2 + s];
        M.makeTranslation(s ? c * c : 0, 1 + (s ? c * q : 0), 0)
          .multiply(mr.makeRotationZ(s ? a - PI / 2 : a))
          .multiply(mt.makeScale(k, k, k));
        if (ts.tw)
          M.multiply(mt.makeTranslation(0.5, 0, 0))
            .multiply(mr.makeRotationY(ts.tw * (s ? 1 : -1)))
            .multiply(mt.makeTranslation(-0.5, 0, 0));
      }
  Ms[0].makeTranslation(-0.5, -1.9, 0);
  for (let i = 0; i < TN; i++) {
    const l = LV[i],
      g = ts.g - l;
    if (i) {
      const p = (i - 1) >> 1;
      Ms[i].multiplyMatrices(Ms[p], kid[(LV[p] * 7 + (p % 7)) * 2 + ((i - 1) % 2)]);
    }
    if (g >= 1) wood.setMatrixAt(i, Ms[i]);
    else {
      v1.set(1, g > 0 ? out(g) : 0, 1);
      wood.setMatrixAt(i, g > 0 ? I.copy(Ms[i]).scale(v1) : I.makeScale(0, 0, 0));
    }
  }
  wood.instanceMatrix.needsUpdate = true;
  wood.material.uniforms.o.value = ts.o;
}

const SCALE = [0, 4, 7, 9, 12, 16, 19, 21, 24, 28, 31, 33, 36];

export async function theTree() {
  Object.assign(ts, { g: 0, al: 0.72, tw: 0, o: 1 });
  snd.chord([55, 110, 138.6, 164.8, 277]);
  to(cs, { o: 0, ghost: 0 }, 0.6);
  become(() => far(1.4), 0.8, { size: 0.05 });
  to(dust.o, { value: 0.7 }, 1);
  await sleep(0.4);
  show(tree);
  shot({ x: 0, y: -1.2, z: 5, lx: 0, ly: -1, fov: 48, fit: 1, roll: 0 }, 1);
  say("dontStop", 0);
  snd.rise(6, 0.35);
  shot({ x: 1.5, y: 1, z: 10.6, ly: 0.25, roll: -0.03 }, 6);
  for (let i = 1; i <= DEP + 1; i++) {
    snd.ping(196 * 2 ** (SCALE[i - 1] / 12), 0.13);
    await to(ts, { g: i }, i < 4 ? 0.55 : 0.38, lin);
  }
  hit(1.3);
  to(ts, { tw: 0.5 }, 5);
  await say("cubes", undefined, num(TN));
  await say("levels");
  say("bend", 0);
  await pull(
    "pull",
    () => [W / 2, H * 0.5],
    (e, dx, dy) => {
      if (e) {
        ts.al += (0.3 + (ptr.x / W) * 0.98 - ts.al) * 0.25;
        ts.tw += ((ptr.y / H - 0.5) * 2.6 - ts.tw) * 0.25;
      } else {
        ts.al = clamp(ts.al + dx * 0.05, 0.3, 1.27);
        ts.tw += dy * 0.1;
      }
    },
    () => true,
    async () => {
      await to(ts, { al: 1.05, tw: 1 }, 2);
      await to(ts, { al: 0.7, tw: -0.4 }, 2);
    },
  );
  hush();
  snd.rise(1.6, 0.5);
  to(ts, { tw: ts.tw + 1.2 }, 2.4);
  await shot({ x: 0.4, y: 2.4, z: 1.2, lx: 0, ly: 3, roll: 0.5, fov: 80 }, 1.7, inn);
}
