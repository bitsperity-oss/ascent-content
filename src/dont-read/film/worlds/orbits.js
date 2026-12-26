// An optically thin band of ice and a pair of marked particles. The
// letters and both particles use the same circular-orbit law. Our units
// are the book's em and a film second. This is not a scale model of Saturn.
import { THREE, noise } from "../stage.js";

const speed = 13.5;
export const angularSpeed = r => speed / r ** 1.5;
const inner = 1.74, outer = 2.69;
const start = 3.41;

export function orbits(middle, size, side, ahead) {
  const age = { value: 0 };
  const phases = { value: new THREE.Vector2(start, start) };
  const material = new THREE.ShaderMaterial({
    uniforms: { middle, size, age, phases, side: { value: side }, ahead: { value: ahead }, dust: { value: noise } },
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false,
    vertexShader: `uniform vec3 middle, side, ahead;
      uniform float size;
      varying vec2 mark;
      varying vec3 place;
      void main() {
        mark = position.xy;
        place = side * mark.x + ahead * mark.y;
        gl_Position = projectionMatrix * viewMatrix * vec4(middle + size * place, 1.);
      }`,
    fragmentShader: `uniform sampler2D dust;
      uniform vec2 phases;
      uniform float age;
      varying vec2 mark;
      varying vec3 place;

      // A sliver of light behind each point makes the direction readable.
      vec4 tracer(float r, float theta, float lane, float phase, vec3 tint) {
        float a = phase - theta;
        float back = atan(sin(a), cos(a));
        float radial = abs(lane - r);
        float stroke = exp(-radial * 37.) * smoothstep(-.018, .03, back) * exp(-max(0., back) * 2.8);
        float d = length(vec2(radial, lane * back));
        float stone = 1. - smoothstep(.032, .086, d);
        float halo = exp(-9.8 * d);
        float outline = 1. - smoothstep(.084, .126, d);
        vec3 col = tint * (stroke * 2.7 + halo * 1.2) + vec3(1.7) * stone;
        return vec4(col, min(1., outline + .84 * halo + stroke));
      }

      void main() {
        float r = length(mark);
        float theta = atan(mark.y, mark.x);
        float growth = smoothstep(1.24, 2.95, age);
        float nearBand = smoothstep(1.41, 1.56, r) * (1. - smoothstep(2.22, 2.30, r));
        float farBand = smoothstep(2.42, 2.51, r) * (1. - smoothstep(2.91, 3.02, r));
        vec3 ice = texture2D(dust, vec2(.93 * r, .23)).rgb;
        float cut = smoothstep(.001, .012, abs(r - 2.76)) * smoothstep(.003, .021, abs(r - 1.92));
        float density = (nearBand + farBand) * (.17 + ice.r * .46 + .12 * ice.g + .05 * sin(212. * r)) * cut;
        vec3 stone = mix(vec3(.69,.46,.23), vec3(.32,.44,.55), farBand);
        float shade = dot(place, normalize(vec3(-.42,.62,.66)));
        float shadow = shade < 0. ? 1. - smoothstep(.91, 1.13, sqrt(max(0., r * r - shade * shade))) : 0.;
        stone *= (.65 + ice.b * .78) * (1. - shadow * .78);
        vec4 a = tracer(r, theta, ${inner}, phases.x, vec3(1., .42, .07));
        vec4 b = tracer(r, theta, ${outer}, phases.y, vec3(.12, .81, 1.));
        vec4 ink = (a + b) * smoothstep(2.72, 3.22, age) * (1. - smoothstep(9., 10., age));
        vec3 color = mix(stone, ink.rgb, min(1., ink.a * 2.));
        gl_FragColor = vec4(color, growth * max(density, ink.a));
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.RingGeometry(1.35, 3.12, 208), material);
  mesh.frustumCulled = false;
  mesh.visible = false;
  mesh.renderOrder = 9;
  return {
    mesh,
    move(t) {
      age.value = t;
      mesh.visible = t > 1.24;
      if (!mesh.visible) return;
      const at = r => start + (t - 4.45) * angularSpeed(size.value * r);
      phases.value.set(at(inner), at(outer));
    },
  };
}
