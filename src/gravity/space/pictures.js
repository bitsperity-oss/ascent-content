// Moments out of Horizon that fly in the ring. There the bent light pulls them out of shape. Who catches one gets it straight and large.
import * as THREE from "three";
import { renderer } from "../print.js";
import { cards } from "./stage.js";
import { LENS, space } from "./optics.js";

/** Image, radius and phase in the ring. The picture keeps its shape, whatever that is. */
export function createPicture({ image, ring, phase, high = 0.55, size = 1 }) {
  const uniforms = { ...space, picture: { value: null }, shape: { value: 1.6 }, ring: { value: new THREE.Vector3(9, 0, 0) }, near: { value: 0 }, box: { value: new THREE.Vector4(0, 0, 1, 1) }, shown: { value: 0 }, lit: { value: 0 }, wide: { value: size }, crop: { value: 1 } };
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2, 36, 26),
    new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      side: THREE.DoubleSide,
      vertexShader: `uniform vec3 ring; uniform vec4 box; uniform float shape, near, wide; varying vec2 at; varying float front;
${LENS}
void main(){
  at = position.xy * 1.14; vec2 p = at;
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  // In the ring it stands upright on its way and looks half at us, half ahead.
  vec3 along = normalize(vec3(-ring.z, 0., ring.x)); if (dot(along, right) < 0.) along = -along;
  vec3 r = normalize(mix(right, along, .45)); vec3 u = normalize(mix(up, vec3(0., 1., 0.), .6));
  float s = .62 * wide; vec3 w = ring + r * p.x * s * sqrt(shape) + u * p.y * s / sqrt(shape);
  float angle, phi; vec3 axis; vec3 d = see(w, 0., angle, axis, phi); float away = max(length(w - eye), .5);
  vec4 bent = viewMatrix * vec4(eye + d * away, 1.); front = angle;
  // Before our eyes: box is the middle and half the size, in halves of the screen.
  float e = near; vec4 straight = vec4((box.xy + p * box.zw) / vec2(projectionMatrix[0][0], projectionMatrix[1][1]) * 3., -3., 1.);
  float curl = sin(e * 3.14159); straight.z -= curl * p.x * p.x * .5; bent.xyz = mix(bent.xyz, straight.xyz, e); bent.y += curl * .22 * (1. + p.x * .5);
  gl_Position = projectionMatrix * vec4(bent.xyz, 1.);
}`,
      fragmentShader: `uniform sampler2D picture; uniform float shape, near, shown, lit, crop; varying vec2 at; varying float front;
void main(){
  vec2 h = vec2(shape, 1.); float round_ = .055; vec2 q = abs(at) * h - h + round_; float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - round_;
  float px = fwidth(d) + .002; float inside = 1. - smoothstep(-px, px, d);
  vec3 c = textureLod(picture, vec2(at.x * .5 + .5, 1. - (.5 - at.y * .5) * crop), 0.).rgb; if (fwidth(at.x) > .004) c = texture2D(picture, vec2(at.x * .5 + .5, 1. - (.5 - at.y * .5) * crop)).rgb;
  c = mix(c * vec3(1.06, .92, .74) * (.80 + lit * .35), c, near);
  float rim = smoothstep(.022 + px, .0, abs(d + .004)); c += vec3(1., .66, .30) * rim * mix(.75, .28, near);
  float glow = exp(-max(d, 0.) * mix(14., 9., near)) * (1. - inside) * smoothstep(1.14, 1.03, max(abs(at.x), abs(at.y))) * (.16 + lit * .22);
  float a = max(inside, glow); vec3 sum = mix(vec3(1., .58, .22), c, inside);
  gl_FragColor = vec4(sum, a * shown);
}`,
    }),
  );
  mesh.frustumCulled = false;
  cards.add(mesh);
  const picture = { mesh, uniforms, ring, phase, high, near: 0, isSeen: false, image, at: new THREE.Vector3() };
  picture.load = (canvas) => {
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.NoColorSpace;
    t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.anisotropy = 8;
    uniforms.picture.value?.dispose();
    uniforms.picture.value = t;
    renderer.initTexture(t);
    picture.image = canvas;
    picture.shape = canvas.width / canvas.height;
  };
  picture.load(image);
  picture.move = (spun) => {
    const angle = picture.phase + spun / ring ** 1.5;
    picture.at.set(Math.cos(angle) * ring, picture.high, Math.sin(angle) * ring);
    uniforms.ring.value.copy(picture.at);
  };
  /** Its place before the eyes: as large as it fits. A picture that is too tall shows its upper part. */
  picture.fit = (W, H, isTall) => {
    const [most, tall] = isTall ? [W * 0.90, H * 0.53] : [W * 0.62, H * (H < 520 ? 0.53 : 0.62)];
    const shape = Math.max(picture.shape ?? 1.6, isTall ? 0.72 : 0.62);
    const wide = Math.min(most, tall * shape);
    uniforms.shape.value = shape;
    uniforms.crop.value = Math.min(1, (picture.shape ?? 1.6) / shape);
    uniforms.box.value.set(0, isTall ? 0.14 : H < 520 ? 0.24 : 0.12, wide / W, wide / shape / H);
  };
  return picture;
}
