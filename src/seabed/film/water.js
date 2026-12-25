// The moving surface as one tile of sea, and the light it bends: every corner of a fine net of sun rays is refracted at the
// waves and falls on the sea floor. Where the net is pressed together it is bright. That is what a caustic is.
import * as THREE from "three";

export const TILE = 16;
const COUNT = 34;
const G = 9.81;

const random = (() => {
  let seed = 41;
  return () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
})();
const waves = Array.from({ length: COUNT }, (_, i) => {
  // Long ones first, all with whole numbers of crests per tile, so that the tile has no seam.
  const long = 1.4 + (i / COUNT) ** 1.4 * 25;
  const turn = 0.5 + (random() - 0.5) * 4.4;
  const [m, n] = [Math.round(Math.cos(turn) * long), Math.round(Math.sin(turn) * long)];
  const k = (2 * Math.PI * Math.hypot(m, n || (m ? 0 : 1))) / TILE;
  return { m, n: m || n ? n : 1, speed: Math.sqrt(G * k), high: 0.036 / k ** 1.05, phase: random() * 6.283 };
});

const VERTEX = "varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }";
const tile = (size, options) => new THREE.WebGLRenderTarget(size, size, { type: THREE.HalfFloatType, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, depthBuffer: false, anisotropy: 8, ...options });

export function createWater(renderer, isSmall) {
  const surface = tile(256);
  const light = tile(isSmall ? 512 : 640);
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  quad.frustumCulled = false;
  const eye = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const draw = new THREE.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: { time: { value: 0 }, wave: { value: waves.map(({ m, n, speed, phase }) => new THREE.Vector4(m, n, speed, phase)) }, high: { value: waves.map(({ high }) => high) } },
    vertexShader: VERTEX,
    fragmentShader: `varying vec2 uv_; uniform float time; uniform vec4 wave[${COUNT}]; uniform float high[${COUNT}];
void main(){
  vec3 s = vec3(0.);
  for (int i = 0; i < ${COUNT}; i++) {
    float a = 6.2831853 * dot(wave[i].xy, uv_) - wave[i].z * time + wave[i].w;
    vec2 k = wave[i].xy * ${(6.2831853 / TILE).toFixed(6)};
    s += high[i] * vec3(sin(a), cos(a) * k);
  }
  gl_FragColor = vec4(s, 1.);
}`,
  });

  const cells = isSmall ? 140 : 180;
  const net = new THREE.InstancedBufferGeometry();
  const plane = new THREE.PlaneGeometry(1.4, 1.4, cells, cells);
  net.index = plane.index;
  net.setAttribute("position", plane.getAttribute("position"));
  net.instanceCount = 3;
  // Red bends a little less than blue: that is where the thin rainbows on the sand come from.
  net.setAttribute("bend", new THREE.InstancedBufferAttribute(new Float32Array([1 / 1.318, 1 / 1.333, 1 / 1.35]), 1));
  net.setAttribute("tint", new THREE.InstancedBufferAttribute(new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]), 3));
  const rays = new THREE.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneFactor,
    uniforms: { surface: { value: surface.texture }, sun: { value: new THREE.Vector3(0, 1, 0) }, deep: { value: 2.6 }, chop: { value: 1 } },
    vertexShader: `attribute float bend; attribute vec3 tint; uniform sampler2D surface; uniform vec3 sun; uniform float deep, chop; varying vec2 was; varying vec3 tint_;
void main(){
  vec2 u = position.xy + .5;
  vec2 slope = textureLod(surface, u, 0.).gb * chop;
  vec3 n = normalize(vec3(-slope.x, 1., -slope.y));
  vec3 r = refract(-sun, n, bend), flat_ = refract(-sun, vec3(0., 1., 0.), 1. / 1.333);
  vec2 to = u + (r.xz / -r.y - flat_.xz / -flat_.y) * deep / ${TILE.toFixed(1)};
  was = u; tint_ = tint;
  gl_Position = vec4(to * 2. - 1., 0., 1.);
}`,
    fragmentShader: `varying vec2 was; varying vec3 tint_;
void main(){
  vec2 a = dFdx(was), b = dFdy(was);
  float bright = abs(a.x * b.y - a.y * b.x) * ${(light.width * light.width).toFixed(1)};
  gl_FragColor = vec4(tint_ * min(bright, 6.), 1.);
}`,
  });
  const beams = new THREE.Mesh(net, rays);
  beams.frustumCulled = false;

  const pass = (mesh, target) => {
    renderer.setRenderTarget(target);
    renderer.clear();
    renderer.render(mesh, eye);
  };
  return {
    surface: surface.texture,
    light: light.texture,
    rays: rays.uniforms,
    update(time) {
      draw.uniforms.time.value = time;
      quad.material = draw;
      pass(quad, surface);
      pass(beams, light);
    },
    /** The same small waves for things that float. */
    at(x, z, time) {
      let h = 0;
      for (const { m, n, speed, high, phase } of waves) h += high * Math.sin((6.2831853 * (m * x + n * z)) / TILE - speed * time + phase);
      return h;
    },
  };
}
