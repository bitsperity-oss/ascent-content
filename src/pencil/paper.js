// The paper: cream, with fibres, and with what is drawn on it. When it curls up, the coasts of the world are drawn on it in graphite.
import * as THREE from "three";
import land from "./land.js";
import { COVE, GLOBE, GLSL, isSmall, material, put, scene, world } from "./stage.js";

/** The top of the globe, where the pencil lies. */
export const TOP = { lon: 11, lat: 47 };
const rad = Math.PI / 180;
/** From a place on Earth to the flat sheet: as far away as it is, in its true direction. */
export function toSheet(lon, lat) {
  const [a, b, c] = [(lon - TOP.lon) * rad, lat * rad, TOP.lat * rad];
  const cos = Math.sin(c) * Math.sin(b) + Math.cos(c) * Math.cos(b) * Math.cos(a);
  const angle = Math.acos(Math.min(1, Math.max(-1, cos)));
  const east = Math.cos(b) * Math.sin(a);
  const north = Math.cos(c) * Math.sin(b) - Math.sin(c) * Math.cos(b) * Math.cos(a);
  const long = Math.hypot(east, north) || 1;
  return [(east / long) * angle * GLOBE, (-north / long) * angle * GLOBE];
}

const SIZE = 2048;
const HALF = GLOBE * Math.PI;
/** 1 on land, 0 at sea, and in the second channel how near the coast is. */
const map = (() => {
  const canvas = Object.assign(document.createElement("canvas"), { width: SIZE, height: SIZE });
  const c = canvas.getContext("2d", { willReadFrequently: true });
  c.fillStyle = "#000";
  c.fillRect(0, 0, SIZE, SIZE);
  c.fillStyle = "#fff";
  for (const ring of land) {
    c.beginPath();
    for (let i = 0; i < ring.length; i += 2) {
      const [x, z] = toSheet(ring[i], ring[i + 1]);
      c.lineTo((x / HALF + 1) * SIZE * 0.5, (z / HALF + 1) * SIZE * 0.5);
    }
    c.fill();
  }
  const from = c.getImageData(0, 0, SIZE, SIZE).data;
  let soft = new Float32Array(SIZE * SIZE);
  for (let i = 0; i < soft.length; i++) soft[i] = from[i * 4];
  for (let round = 0; round < 2; round++) {
    for (const [step, line] of [[1, SIZE], [SIZE, 1]]) {
      const next = new Float32Array(soft.length);
      const reach = 7;
      for (let j = 0; j < SIZE; j++) {
        let sum = 0;
        for (let i = 0; i < SIZE; i++) {
          sum += soft[j * line + i * step];
          if (i >= reach * 2 + 1) sum -= soft[j * line + (i - reach * 2 - 1) * step];
          if (i >= reach) next[j * line + (i - reach) * step] = sum / (reach * 2 + 1);
        }
      }
      soft = next;
    }
  }
  const data = new Uint8Array(SIZE * SIZE * 2);
  for (let i = 0; i < soft.length; i++) {
    data[i * 2] = from[i * 4];
    data[i * 2 + 1] = soft[i];
  }
  const texture = new THREE.DataTexture(data, SIZE, SIZE, THREE.RGFormat);
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return { texture, data };
})();
/** Where there is land, as one number for each spot of the sheet. */
export const landOf = () => ({ land: Uint8Array.from({ length: SIZE * SIZE }, (_, i) => map.data[i * 2]), size: SIZE, half: HALF });

/** What the hand draws, as graphite on paper: the page is this many units wide and high. */
export const page = { half: 17, map: { value: null }, shown: { value: 0 }, at: { value: new THREE.Vector2() } };

/** What a grain of paper takes of the graphite: `amount` is how much was rubbed on. The hills of the paper take it first. */
export const GRAPHITE = `
float tooth(vec2 p){ return vary(p * 21.) * .42 + vary(p * 43. + 3.) * .34 + vary(p * 9. + 9.) * .24; }
float taken(float amount, vec2 p){ float t = tooth(p); return smoothstep(t - .16, t + .20, amount * 1.18) * mix(.52, 1., amount); }`;

const rings = isSmall ? 90 : 150;
const sheet = new THREE.RingGeometry(0, 1, isSmall ? 120 : 200, rings);
{
  const at = sheet.attributes.position;
  for (let i = 0; i < at.count; i++) {
    const [x, y] = [at.getX(i), at.getY(i)];
    at.setXYZ(i, x * HALF * 0.998, 0, -y * HALF * 0.998);
    sheet.attributes.normal.setXYZ(i, 0, 1, 0);
  }
}
put(sheet, material({
  uniforms: { land: { value: map.texture }, drawn: page.map, isDrawn: page.shown, pageAt: page.at },
  head: `uniform sampler2D land, drawn; uniform float isDrawn; uniform vec2 pageAt; ${GRAPHITE}
  // The light a rod on the paper takes away from it, and the colour it gives.
  vec2 rod(vec3 p, vec3 a, vec3 b, float r){ vec3 ab = b - a; float h = clamp(dot(p - a, ab) / dot(ab, ab), 0., 1.); vec3 d = a + ab * h - p; float l = length(d); return vec2(r * r / (l * l + r * r * .15) * max(d.y / l, .12), exp(-l * 1.1)); }`,
  place: "at.y = 0.; n = vec3(0., 1., 0.);",
  skin: `
  vec2 q = at_.xz; float close = 1. - smoothstep(30., 110., far), mid = 1. - smoothstep(120., 420., far);
  float fibre = vary(q * vec2(9., 2.3) + vary(q * 1.7) * 3.) * .5 + vary(q * vec2(2.9, 11.) + 5.) * .5;
  float grain = tooth(q);
  s.color = PAPER * 1.11 * (1. + (fibre - .5) * .035 * close + (fbm(q * .09) - .5) * .06 * mid + (grain - .5) * .05 * close);
  // A few darker threads in the paper, as in good handmade stock.
  vec2 cell = floor(q * .8); float pick = hash2(cell);
  if (pick > .80 && close > 0.) { vec2 f = fract(q * .8) - .5; f = turn(pick * 90.) * f; f.y += sin(f.x * 5. + pick * 40.) * .07; s.color *= 1. - .16 * close * smoothstep(.022, .0, abs(f.y)) * smoothstep(.30, .22, abs(f.x)); }
  if (close > 0.) { float e = .02; s.n = normalize(s.n + close * vec3(tooth(q + vec2(e, 0.)) - grain, 0., tooth(q + vec2(0., e)) - grain) * .75); }
  s.rough = .93;
  if (rodB.w > 0.) { vec2 k = rod(vec3(q.x, 0., q.y), rodA.xyz, rodB.xyz, rodB.w); s.ao *= 1. - min(k.x * .82, .85); s.color *= mix(vec3(1.), vec3(1.16, .93, .52), min(k.y * .85 * rodA.w, .6)); }
  if (isDrawn > 0.) {
    vec2 u = (q - pageAt) / ${(page.half * 2).toFixed(1)} + .5;
    if (all(greaterThan(u, vec2(0.))) && all(lessThan(u, vec2(1.)))) { float a = texture2D(drawn, vec2(u.x, 1. - u.y)).r; if (a > .003) { float t = taken(a, q) * isDrawn; s.color = mix(s.color, vec3(.060,.060,.064), t * .93); s.rough = mix(s.rough, .42, t); s.metal = .35 * t; } }
  }
  // The world, drawn with the same pencil: a line along the coasts, and short strokes at sea that grow thin farther out.
  float globe = smoothstep(.12, .75, curl) * (1. - smoothstep(.0, .4, gather));
  if (globe > 0.) {
    vec2 u = q / ${(HALF * 2).toFixed(2)} + .5; vec2 m = texture2D(land, u).rg; float e = 1.2 / ${(HALF * 2).toFixed(2)};
    float dry = smoothstep(.35, .65, m.r);
    float slope = length(vec2(texture2D(land, u + vec2(e, 0.)).r - texture2D(land, u - vec2(e, 0.)).r, texture2D(land, u + vec2(0., e)).r - texture2D(land, u - vec2(0., e)).r));
    float sea = 1. - dry, rough_ = .55 + .45 * vary(q * .35);
    float strokes = smoothstep(.55, .95, abs(sin(p_.y * 1.25 + vary(q * .05) * 2.2))) * smoothstep(.02, .42, m.g) * sea;
    s.color = mix(s.color, s.color * vec3(.80,.775,.73), sea * globe * .85);
    s.color = mix(s.color, vec3(.12,.112,.105), globe * clamp(slope * .85 * rough_ + strokes * .55 * rough_, 0., .9));
    s.color *= 1. + (fbm(q * .05) - .5) * .22 * globe * dry; s.glow += .16 * globe;
  }`,
  light: `c = lit(p_, s);
  float rim = curl * pow(1. - max(dot(s.n, normalize(eye - p_)), 0.), 3.5); c += vec3(1.,.86,.62) * rim * .22 * bright;
  float lost = smoothstep(far * 1.6, far * 4.2, length(p_ - eye)) * (1. - smoothstep(0., .22, curl)); lost = max(lost, smoothstep(.42, .80, length(at_.xz) / ${HALF.toFixed(1)}) * (1. - smoothstep(0., .5, curl))); c = mix(c, cove(gl_FragCoord.xy / frame), lost);`,
}), { hasShadow: false });

// The room behind it all.
{
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: world,
    depthWrite: false,
    depthTest: false,
    vertexShader: "void main(){ gl_Position = vec4(position.xy, 1., 1.); }",
    fragmentShader: `${GLSL}${COVE} void main(){ gl_FragColor = vec4(cove(gl_FragCoord.xy / frame), 1.); }`,
  }));
  wall.frustumCulled = false;
  wall.renderOrder = -10;
  wall.userData = { material: wall.material };
  scene.add(wall);
}
