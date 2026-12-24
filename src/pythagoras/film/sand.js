// 2: Three chambers and one heap of sand.
import * as THREE from "three";
import { become, dust, far } from "./cloud.js";
import { big, hit, hush, inn, lin, now, out, say, shot, sleep, to } from "./direct.js";
import { area, clamp, inside, SHAPES, side } from "./geo.js";
import { flat, hold, ptr, pull, ring, where } from "./hands.js";
import { wire } from "./lines.js";
import { snd } from "./sound.js";
import { add, BLUE, calm, eye, G, GOLD, phone, RED, rnd, set, show, tint, V3, WHITE } from "./stage.js";
import { t } from "./words.js";


export const tank = set(drawTank),
  A = [-1, 0],
  B = [1, 0],
  tk = { th: 1.95, p: 0, burst: 0, o: 0, line: 1 },
  Cc = () => [Math.cos(tk.th), Math.sin(tk.th)],
  M6 = (P, Q, flip) => {
    const s = side(P, Q);
    return flip ? [s[0], s[1], -s[2], -s[3], s[4], s[5]] : s;
  },
  D = 0.34;
const mat = (m) => new THREE.Matrix4().set(m[0], m[2], 0, m[4], m[1], m[3], 0, m[5], 0, 0, 1, 0, 0, 0, 0, 1),
  SN = phone ? 42000 : 100000,
  sg = new THREE.BufferGeometry(),
  sb = (n, k) => {
    const b = new THREE.BufferAttribute(new Float32Array(SN * k), k);
    sg.setAttribute(n, b);
    return b;
  },
  s1 = sb("position", 3),
  s2 = sb("q", 3),
  s3 = sb("s", 4),
  su = {
    ...G,
    MA: { value: new THREE.Matrix4() },
    MB: { value: new THREE.Matrix4() },
    MC: { value: new THREE.Matrix4() },
    share: { value: 0.5 },
    p: { value: 0 },
    burst: { value: 0 },
    o: { value: 0 },
    size: { value: 0.013 },
  };
const sand = new THREE.Points(
  sg,
  new THREE.ShaderMaterial({
    ...add,
    uniforms: su,
    vertexShader: `attribute vec3 q;attribute vec4 s;uniform mat4 MA,MB,MC;uniform float t,px,share,p,burst,size;varying vec4 c;
void main(){bool a=s.x<share;vec3 f=((a?MA:MB)*vec4(position,1.)).xyz,e=(MC*vec4(q,1.)).xyz;float k=smoothstep(0.,1.,clamp(p*2.-s.y*.95-s.z*.05,0.,1.)),m=k*(1.-k)*4.;vec3 h=vec3((s.z-.5)*.7,.12,(s.w-.5)*1.4);vec3 w=mix(mix(f,h,k),mix(h,e,k),k);w+=m*.16*vec3(sin(t*2.+s.z*40.+w.y*4.),cos(t*1.7+s.w*40.),sin(t*2.3+s.w*30.+w.x*4.));
w+=normalize(s.yzw-.5+.001)*burst*(1.+2.*s.z);vec4 v=modelViewMatrix*vec4(w,1.);gl_Position=projectionMatrix*v;float z=size*(.6+s.w)*px/-v.z;gl_PointSize=clamp(z,1.,14.);vec3 g=vec3(1.,.5,.07);c=vec4(mix(a?vec3(1.,.1,.05):vec3(.04,.3,1.),g,k*.82)*(1.+m*.9),min(1.,z)*(.3+.22*k)*(1.-min(1.,burst*.8)));}`,
    fragmentShader:
      "varying vec4 c;uniform float o;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c.rgb,c.a*o*smoothstep(.5,.1,d));}",
  }),
);
sand.frustumCulled = false;
const wa = wire(tint(RED, 1.6), 3),
  wb = wire(tint(BLUE, 2.2), 3),
  wc = wire(tint(GOLD, 1.8), 4),
  wt = wire(tint(WHITE, 1.2), 3),
  wd = wire(tint(GOLD, 2.4), 6);
tank.add(sand, wa, wb, wc, wt, wd);
export let shape = SHAPES.square;
/** The shape that stands on all three sides, as points over the line from (0,0) to (1,0). */
export function setShape(P) {
  shape = P;
  let x0 = 9,
    x1 = -9,
    y0 = 9,
    y1 = -9;
  for (const [x, y] of P) {
    x0 = Math.min(x0, x);
    x1 = Math.max(x1, x);
    y0 = Math.min(y0, y);
    y1 = Math.max(y1, y);
  }
  const pts = (o) => {
    const r = [];
    for (let i = 1; r.length < SN && i < SN * 40; i++) {
      const x = x0 + (x1 - x0) * ((o + i * 0.7548776662) % 1),
        y = y0 + (y1 - y0) * ((o * 0.37 + i * 0.569840291) % 1);
      if (inside(P, x, y)) r.push([x, y, (rnd() - 0.5) * D]);
    }
    while (r.length < SN) r.push([0.5, 0.1, 0]);
    return r;
  };
  const f = pts(0.13),
    e = pts(0.61).sort((a, b) => b[1] - a[1]);
  f.sort(() => rnd() - 0.5);
  for (let i = 0; i < SN; i++) {
    s1.setXYZ(i, ...f[i]);
    s2.setXYZ(i, ...e[i]);
    s3.setXYZW(i, rnd(), i / SN, rnd(), rnd());
  }
  [s1, s2, s3].forEach((b) => (b.needsUpdate = true));
  const o = [];
  for (let i = 0; i < P.length; i++) {
    const a = P[i],
      b = P[(i + 1) % P.length];
    for (const z of [-D / 2, D / 2]) o.push(a[0], a[1], z, b[0], b[1], z);
    if (P.length < 30) o.push(a[0], a[1], -D / 2, a[0], a[1], D / 2);
  }
  [wa, wb, wc].forEach((w) => w.set(o));
}
export function drawTank() {
  const C = Cc(),
    a = mat(M6(C, B, 1)),
    b = mat(M6(A, C, 1)),
    c = mat(M6(A, B));
  su.MA.value.copy(a);
  su.MB.value.copy(b);
  su.MC.value.copy(c);
  [
    [wa, a],
    [wb, b],
    [wc, c],
  ].forEach(([w, m]) => {
    w.matrixAutoUpdate = false;
    w.matrix.copy(m);
    w.material.opacity = tk.line;
  });
  const q = (C[0] - 1) ** 2 + C[1] ** 2;
  su.share.value = q / 4;
  su.p.value = tk.p;
  su.burst.value = tk.burst;
  su.o.value = tk.o;
  wt.loop([A, B, C]);
  wt.material.opacity = tk.line;
}
export const inTank = (i) => {
  if (i % 6 === 0) return far(1);
  const a = s3.getX(i % SN) < su.share.value,
    v = new V3().fromBufferAttribute(s1, i % SN).applyMatrix4(a ? su.MA.value : su.MB.value);
  return [v.x, v.y, v.z, a ? RED : BLUE, 0.35];
};
export const pour = async (label, d) => {
    snd.rise(d, 0.16);
    await hold(
      label,
      d,
      () => where([0, 0.15, 0]),
      (p) => {
        tk.p = p;
        eye.shake = calm ? 0 : p * 0.012;
      },
    );
    tk.p = 1;
  },
  swap = async (P) => {
    snd.rise(0.5, 0.2);
    await Promise.all([to(tk, { burst: 1.6, line: 0 }, 0.45, inn)]);
    tk.p = 0;
    setShape(P);
    await to(tk, { burst: 0, line: 1 }, 0.8, out);
  };

/** A shape of your own: one line from left to right. */
export function draw() {
  return new Promise((res) => {
    let S = null,
      idle = 0;
    const demo = [[0, 0], [0, 0.36], [0.04, 0.74], [0.17, 0.56], [0.34, 0.56], [0.47, 0.74], [0.52, 0.4], [0.62, 0.36], [0.78, 0.36], [0.84, 0.6], [0.95, 0.72], [1, 0.64], [0.92, 0.52], [0.94, 0.2], [1, 0]];
    wc.set([0, 0, 0, 1, 0, 0]);
    wc.material.opacity = 1;
    wd.visible = true;
    wd.set([0, 0, 0, 0, 0, 0]);
    tk.line = 1;
    wa.visible = wb.visible = false;
    const end = (s) => {
      now.gate = null;
      wa.visible = wb.visible = true;
      res(s);
    };
    now.gate = {
      label: "drawIt",
      at: () => where([-1, 0, 0]),
      frame(dt) {
        idle += dt;
        ring.classList.toggle("held", ptr.d);
        if (idle > 13 && !S) end(demo);
      },
      down() {
        S = [[0, 0]];
      },
      move() {
        if (!ptr.d || !S) return;
        const p = flat(),
          q = [clamp((p[0] + 1) / 2, -0.1, 1.1), clamp(-p[1] / 2, 0, 0.86)],
          l = S[S.length - 1];
        if (Math.hypot(l[0] - q[0], l[1] - q[1]) > 0.015 && S.length < 150) {
          S.push(q);
          wd.loop(
            S.map((v) => [v[0] * 2 - 1, -v[1] * 2, 0]),
            0,
            false,
          );
          snd.hum(q[0], true);
        }
      },
      up() {
        snd.hum(0, false);
        if (!S) return;
        let s = S.slice(1);
        if (s.length > 3 && s[0][0] > s[s.length - 1][0]) s.reverse();
        s = [[0, 0], ...s, [1, 0]];
        if (area(s) > 0.05) end(s);
        else S = null;
      },
      key() {
        end(demo);
      },
    };
  });
}

/** Opens with a shape and an angle when somebody was led to them, and then leaves out what comes before. */
export async function theSand(given) {
  const start = given ?? { shape: SHAPES.square, th: 1.95 };
  Object.assign(tk, { th: start.th, p: 0, burst: 0, o: 0, line: 0 });
  setShape(start.shape);
  drawTank();
  wd.visible = false;
  snd.chord([49, 98, 146.8, 196]);
  snd.rise(1.6, 0.3);
  dust.amp.value = 0;
  become(inTank, 2.4, { swirl: 1.5, size: 0.014 });
  shot({ x: 1.6, y: 0.8, z: 8.6, lx: 0, ly: -0.3, lz: 0, fov: 40, roll: 0, fit: 1 }, 2.4);
  await sleep(1.3);
  show(tank);
  to(tk, { line: 1 }, 0.8);
  await sleep(1.1);
  to(tk, { o: 1 }, 0.3);
  to(dust.o, { value: 0.14 }, 0.5);
  eye.drift = 5;

  if (given) {
    await sleep(0.6);
    snd.rise(1.6);
    await to(tk, { p: 1 }, 2, lin);
    hit(1);
  } else {
    await say("full");
    say("doesItFit", 0);
    await pour("letGo", 3);
    await exactly(523, 1.1);
    await say("heart", 1.5);
    await swap(SHAPES.heart);
    await pour("hold", 2.1);
    await exactly(659, 1.1);
    await say("yourTurn");
    await to(tk, { burst: 1.8, line: 0 }, 0.4, inn);
    tk.o = 0;
    shot({ x: 0, y: -0.3 }, 0.9);
    eye.drift = 0;
    say("draw", 0);
    const drawn = await draw();
    hush();
    tk.p = 0;
    setShape(drawn);
    wd.visible = false;
    tk.o = 1;
    snd.ping(784);
    eye.drift = 5;
    await to(tk, { burst: 0, line: 1 }, 0.8, out);
    await pour("hold", 2.1);
    await exactly(1047, 1.4);
    onDrawn();
    await say("anyShape");
  }

  say("corner", 0);
  await pull(
    "pull",
    () => where([...Cc(), 0]),
    (e, dx) => {
      const [x, y] = flat();
      tk.th = clamp(e ? Math.atan2(Math.max(0.02, y), x) : tk.th - dx * 0.08, 0.45, 2.7);
    },
    () => true,
    async () => {
      await to(tk, { th: 0.9 }, 1.2);
      await to(tk, { th: 1.95 }, 1.2);
    },
  );
  onDrawn();
  await say("always");
  eye.drift = 1;
}

async function exactly(tone, force) {
  hush();
  hit(force);
  big(t("exactly"));
  snd.ping(tone);
  await sleep(1.4);
  big(null);
}

let onDrawn = () => {};
/** Calls back when the person made a shape or an angle of their own. */
export const listenToShape = (listener) => (onDrawn = () => listener(shape, tk.th));
