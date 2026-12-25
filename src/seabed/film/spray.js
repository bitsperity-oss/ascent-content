// Bubbles, sand that is stirred up, spray and rain. And the ship.
import * as THREE from "three";
import { between, blend, join, limb, place, reseed, skin } from "./nets.js";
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

/** A schooner, seen from the lagoon. */
export function createShip() {
  const hull = skin((x, y, z) => {
    const u = z / 9;
    const wide = 2.1 * (1 - Math.max(0, u) ** 2.4) * (1 - 0.35 * Math.max(0, -u) ** 3);
    const top = 2.1 + 0.9 * u * u + 0.3 * Math.max(0, u);
    const k = Math.min(1, Math.max(0, (y + 1.6) / 3.4));
    const d = Math.max(Math.abs(x) - wide * k ** 0.45, y - top, -1.6 - y, Math.abs(z + 0.02) - 9 + Math.max(0, 1.4 - y) * 0.4);
    return Math.max(d, -Math.max(Math.abs(x) - wide * k ** 0.45 + 0.16, top - 0.65 - y, Math.abs(z) - 8.5)) * 0.8;
  }, [-2.5, -1.8, -9.4], [2.5, 3.8, 9.4], isSmall ? 0.26 : 0.19);
  const parts = [{ geometry: hull, color: [0, 0, 0] }];
  for (const [z, h] of [[2.8, 13], [-3.2, 12]]) parts.push({ geometry: new THREE.CylinderGeometry(0.09, 0.17, h, 9), matrix: place(0, 1 + h / 2, z), color: [1, 0, 0] });
  parts.push({ geometry: skin((x, y, z) => limb(x, y, z, 0, 2.7, 8.4, 0, 3.9, 12.6, 0.13, 0.06), [-0.3, 2.3, 8], [0.3, 4.2, 12.9], 0.1), color: [1, 0, 0] });
  const sail = (points, belly) => {
    const n = 10;
    const [p, f] = [[], []];
    const [a, b, c, d] = points.map((v) => new THREE.Vector3(...v));
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) {
      const [s, t] = [i / n, j / n];
      const v = a.clone().lerp(b, s).lerp(d.clone().lerp(c, s), t);
      p.push(v.x + belly * Math.sin(Math.PI * s) * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.1)), v.y, v.z);
      if (i < n && j < n) { const k = i * (n + 1) + j; f.push(k, k + 1, k + n + 2, k, k + n + 2, k + n + 1); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(p), 3));
    g.setIndex(f);
    g.computeVertexNormals();
    parts.push({ geometry: g, color: [2, 0, 0] });
  };
  sail([[0, 3.6, 2.6], [0, 11.8, 2.6], [0, 13.2, -0.8], [0, 3.8, -2.6]], 1.0);
  sail([[0, 3.6, -3.4], [0, 10.8, -3.4], [0, 12.2, -7.2], [0, 3.9, -9.4]], 1.1);
  sail([[0, 13.2, 2.9], [0, 13.1, 3.0], [0, 4.0, 12.2], [0, 3.8, 4.2]], 0.9);
  const mesh = new THREE.Mesh(join(parts), matter({
    side: THREE.DoubleSide,
    fragment: `float g = n2(vec2(loc.z * .06, loc.y * .9)); float plank = smoothstep(.0, .08, abs(fract(loc.y * 3.2) - .5));
if (tone.r < .5) { c = mix(vec3(.05, .055, .06), vec3(.10, .09, .08), g) * (.6 + .4 * plank); c = mix(c, vec3(.82, .76, .62), step(1.45, loc.y - .1 * loc.z * loc.z / 81. * 9.) * step(loc.y - .1 * loc.z * loc.z / 81. * 9., 1.72)); shine = .3; }
else if (tone.r < 1.5) c = vec3(.45, .30, .17) * (.8 + .3 * g);
else { c = vec3(.86, .80, .68) * (.88 + .16 * n2(loc.zy * .16)); c *= 1. - .16 * smoothstep(.04, .0, abs(fract(loc.z * .8) - .5)); soft = .7; }`,
  }));
  mesh.visible = false;
  scene.add(mesh);
  void blend;
  return mesh;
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
