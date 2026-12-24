// The light: one single cloud of dust that becomes every place of the film.
import * as THREE from "three";
import { lin, to } from "./direct.js";
import { add, G, GOLD, phone, PI, rnd, scene, WHITE } from "./stage.js";

const N = phone ? 52000 : 130000,
  geo = new THREE.BufferGeometry(),
  at = (n, k) => {
    const b = new THREE.BufferAttribute(new Float32Array(N * k), k);
    geo.setAttribute(n, b);
    return b;
  },
  pA = at("a", 3),
  pB = at("position", 3),
  cA = at("ca", 3),
  cB = at("cb", 3),
  sd = at("s", 4);
for (let i = 0; i < N * 4; i++) sd.array[i] = rnd();
export const dust = {
  ...G,
  p: { value: 1 },
  swirl: { value: 1 },
  size: { value: 0.02 },
  o: { value: 1 },
  amp: { value: 0 },
  squeeze: { value: 0 },
  spin: { value: 0 },
  wind: { value: 0 },
};
export const cloud = new THREE.Points(
  geo,
  new THREE.ShaderMaterial({
    ...add,
    uniforms: dust,
    vertexShader: `attribute vec3 a,ca,cb;attribute vec4 s;uniform float t,px,p,swirl,size,amp,squeeze,spin,wind;varying vec4 c;
vec3 curl(vec3 q){return vec3(sin(q.y*1.7+t*.7)+cos(q.z*2.3),sin(q.z*1.9-t*.6)+cos(q.x*2.1),sin(q.x*1.6+t*.5)+cos(q.y*2.4));}
void main(){float k=clamp(p*1.7-s.x*.7,0.,1.);k=k*k*(3.-2.*k);vec3 w=mix(a,position,k);float f=k*(1.-k)*4.;w+=curl(w*.55+s.xyz*1.3)*f*swirl;w+=(s.yzw-.5)*f*swirl*1.2;w+=curl(w*3.+s.yzw*6.)*amp;w*=1.-squeeze*(.75+.2*s.y);float g=spin*(1.+.4*s.z);w.xz=mat2(cos(g),-sin(g),sin(g),cos(g))*w.xz;w.y-=wind*s.x*s.x*3.;
vec4 v=modelViewMatrix*vec4(w,1.);gl_Position=projectionMatrix*v;float z=size*(.35+1.5*s.y*s.y*s.y)*px/max(.05,-v.z);gl_PointSize=clamp(z,1.,26.);c=vec4(mix(ca,cb,k)*(1.+f*1.1),min(1.,z)*(.45+.55*sin(t*(1.+3.*s.w)+s.z*40.)*.5+.2)*smoothstep(.05,.5,-v.z));}`,
    fragmentShader:
      "varying vec4 c;uniform float o;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c.rgb,c.a*o*smoothstep(.5,.0,d));}",
  }),
);
cloud.frustumCulled = false;
scene.add(cloud);
/** Turns the cloud into something else. f(i) gives a grain as [x, y, z, colour, brightness]. */
export function become(f, d = 2.2, o = {}) {
  pA.array.set(pB.array);
  cA.array.set(cB.array);
  for (let i = 0; i < N; i++) {
    const q = f(i),
      c = q[3],
      b = q[4] ?? 1;
    pB.setXYZ(i, q[0], q[1], q[2]);
    cB.setXYZ(i, c.r * b, c.g * b, c.b * b);
  }
  [pA, pB, cA, cB].forEach((b) => (b.needsUpdate = true));
  dust.p.value = 0;
  dust.swirl.value = o.swirl ?? 1;
  if (o.size) to(dust.size, { value: o.size }, d);
  return d ? to(dust.p, { value: 1 }, d, o.e || lin) : (dust.p.value = 1);
}
export const ball = (r) => {
    const z = rnd() * 2 - 1,
      a = rnd() * 2 * PI,
      m = Math.sqrt(1 - z * z),
      q = r * Math.cbrt(rnd());
    return [m * Math.cos(a) * q, z * q, m * Math.sin(a) * q];
  },
  far = (b) => {
    const z = rnd() * 2 - 1,
      a = rnd() * 2 * PI,
      m = Math.sqrt(1 - z * z),
      r = 30 + rnd() * 60;
    return [m * Math.cos(a) * r, z * r, m * Math.sin(a) * r, rnd() < 0.3 ? GOLD : WHITE, b * (0.3 + rnd())];
  };
export const star = (i) => (i % 5 === 0 ? far(1.3) : [...ball(0.42 * Math.pow(rnd(), 1.6)), GOLD, 0.16]);
