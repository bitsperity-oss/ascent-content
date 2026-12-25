// Bubbles, sand that is stirred up, spray and rain.
import * as THREE from "three";
import { between, reseed } from "./nets.js";
import { isSmall, matter, scene, world } from "./stage.js";

/** Small round things with a life of their own. kind: "bubble" rises, "sand" hangs like a cloud, "drop" falls. */
export function createSpray(kind, count) {
  const g = new THREE.BufferGeometry();
  const at = new THREE.BufferAttribute(new Float32Array(count * 3).fill(-999), 3);
  const is = new THREE.BufferAttribute(new Float32Array(count * 2), 2);
  g.setAttribute("position", at);
  g.setAttribute("is", is);
  const pixel = { value: 800 };
  const look = {
    bubble: "float r = length(p); if (r > 1.) discard; float edge = smoothstep(.45, .98, r) * smoothstep(1., .92, r); float spot = smoothstep(.35, .0, length(p - vec2(-.35, .45))); gl_FragColor = vec4(vec3(.55, .85, .95) * lightAt * (edge * 1.3 + spot * 2.6) * a, 0.);",
    sand: "float r = length(p); if (r > 1.) discard; float w = (1. - r * r); w *= w * a * 1.5 * smoothstep(.30, .72, texture2D(noise, p * .21 + seed).r * .7 + texture2D(noise, p * .6 + seed * 3.).g * .35); gl_FragColor = vec4(vec3(.72, .70, .60) * lightAt * w, w);",
    drop: "float r = length(p); if (r > 1.) discard; float w = (1. - r) * a; gl_FragColor = vec4(vec3(.8, .9, .95) * lightAt * w, w * .6);",
  }[kind];
  const mesh = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms: { ...world, pixel, glow: { value: 1 } },
    transparent: true,
    depthWrite: false,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: "attribute vec2 is; uniform float pixel, isShade, sea, glow; uniform vec3 take; varying float a, seed; varying vec3 lightAt; void main(){ vec4 v = viewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * v; if (isShade > .5 || is.y <= 0.) gl_Position = vec4(2.); a = is.y * smoothstep(.1, .5, -v.z); seed = fract(position.x * 7.1 + is.x * 90.); gl_PointSize = min(pixel * is.x * 2. / max(-v.z, .1), 420.); lightAt = exp(-take * max(sea - position.y, 0.)) * glow; }",
    fragmentShader: `uniform sampler2D noise; varying float a, seed; varying vec3 lightAt; void main(){ vec2 p = (gl_PointCoord - .5) * vec2(2., -2.); ${look} }`,
  }));
  mesh.frustumCulled = false;
  scene.add(mesh);
  const own = Array.from({ length: count }, () => ({ x: 0, y: -999, z: 0, a: 0, b: 0, c: 0, size: 0, grow: 0, life: 0, long: 1, loud: 1 }));
  let next = 0;
  return {
    mesh, pixel,
    glow: mesh.material.uniforms.glow,
    add(x, y, z, a, b, c, size, long, loud = 1, grow = 0) {
      Object.assign(own[next++ % count], { x, y, z, a, b, c, size, grow, life: long, long, loud });
    },
    clear: () => own.forEach((one) => (one.life = 0)),
    update(dt, time) {
      let isAny = false;
      own.forEach((one, i) => {
        if (one.life > 0) {
          isAny = true;
          one.life -= dt;
          one.x += one.a * dt;
          one.y += one.b * dt;
          one.z += one.c * dt;
          one.size += one.grow * dt;
          if (kind === "bubble") {
            one.x += Math.sin(time * 5 + i) * 0.12 * dt;
            one.z += Math.cos(time * 4 + i * 2) * 0.12 * dt;
            one.a *= Math.exp(-dt * 1.5);
            one.c *= Math.exp(-dt * 1.5);
            one.b += (0.9 + one.size * 14 - one.b) * dt * 2;
            if (one.y > world.sea.value) one.life = 0;
          } else if (kind === "sand") {
            const slow = Math.exp(-dt * 1.4);
            one.a *= slow;
            one.b = one.b * slow - dt * 0.012;
            one.c *= slow;
          } else one.b -= dt * 9.8;
        }
        const k = Math.max(0, one.life / one.long);
        at.setXYZ(i, one.x, one.y, one.z);
        is.setXY(i, one.size, one.life > 0 ? one.loud * Math.min(1, k * 2) * Math.min(1, (1 - k) * 12) : 0);
      });
      mesh.visible = isAny;
      at.needsUpdate = is.needsUpdate = true;
    },
  };
}

export function createRain() {
  const count = isSmall ? 500 : 1100;
  reseed(3);
  const p = new Float32Array(count * 6);
  const end = new Float32Array(count * 2);
  for (let i = 0; i < count; i++) {
    const [x, y, z] = [between(0, 1), between(0, 1), between(0, 1)];
    p.set([x, y, z, x, y, z], i * 6);
    end.set([0, 1], i * 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(p, 3));
  g.setAttribute("end", new THREE.BufferAttribute(end, 1));
  const much = { value: 0 };
  const mesh = new THREE.LineSegments(g, new THREE.ShaderMaterial({
    uniforms: { ...world, much },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: "attribute float end; uniform float time, isShade, much; uniform vec3 eye; varying float a; void main(){ vec3 box = vec3(16., 12., 16.); vec3 p = position * box + vec3(7., -19., 4.) * time; p = mod(p - eye, box) - box * .5 + eye; p -= vec3(7., -19., 4.) * end * .022; vec4 v = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v; if (isShade > .5) gl_Position = vec4(2.); a = much * (1. - end * .8) * smoothstep(8., 2., -v.z) * smoothstep(.3, 1.2, -v.z); }",
    fragmentShader: "varying float a; void main(){ gl_FragColor = vec4(vec3(.55, .66, .72) * a * .22, 0.); }",
  }));
  mesh.frustumCulled = false;
  mesh.visible = false;
  scene.add(mesh);
  return { mesh, much };
}

/** Smoke of small fires: [x, y, z, how big]. It rises, leans with the wind and goes. */
export function createSmoke(spots) {
  const each = isSmall ? 22 : 34;
  const p = [];
  const own = [];
  for (const [x, y, z, big] of spots) for (let i = 0; i < each; i++) p.push(x, y, z), own.push((i + 0.7 * Math.sin(i * 9.1)) / each, Math.sin(i * 12.9) * 0.5 + 0.5, big);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(p), 3));
  g.setAttribute("own", new THREE.BufferAttribute(new Float32Array(own), 3));
  const pixel = { value: 800 };
  const mesh = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms: { ...world, pixel },
    transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: `attribute vec3 own; uniform float pixel, time, isShade; varying float a, seed; void main(){
float k = fract(own.x + time * .045), big = own.z; vec3 q = position + big * vec3(-1.7 * k * k + .22 * sin(k * 9. + own.y * 6. + time * .3) * k, 5.2 * k, .5 * k + .2 * cos(k * 7. + own.y * 9.) * k);
vec4 v = viewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * v; if (isShade > .5) gl_Position = vec4(2.);
gl_PointSize = min(pixel * big * (.16 + .95 * k) * 1.5 / max(-v.z, .1), 300.); a = smoothstep(0., .08, k) * pow(1. - k, 1.5) * .42; seed = own.y * 7. + own.x * 3.; }`,
    fragmentShader: "uniform sampler2D noise; varying float a, seed; void main(){ vec2 p = (gl_PointCoord - .5) * 2.; float r = length(p); if (r > 1.) discard; float w = (1. - r * r) * smoothstep(.2, .75, texture2D(noise, p * .16 + seed).r) * a * 1.5; gl_FragColor = vec4(vec3(.80, .83, .86) * w * 1.15, w); }",
  }));
  mesh.frustumCulled = false;
  return { mesh, pixel };
}
