// A humpback that swims past in the blue, slowly, while the stone goes down.
import * as THREE from "three";
import { clamp } from "../../../shared/together/film.js";
import { blend, egg, limb, noise3, skin } from "./nets.js";
import { isSmall, matter, scene } from "./stage.js";

export function createWhale() {
  // 13 metres, the head looks to +z
  const thick = (z) => {
    const k = clamp((z + 6.2) / 12.6);
    return 0.16 + 1.5 * Math.sin(Math.PI * Math.min(1, k ** 0.72)) ** 0.8 * (0.42 + 0.58 * k);
  };
  const far = (x, y, z) => {
    const mx = Math.abs(x);
    const r = thick(z);
    const belly = z > 0.5 ? 0.16 * Math.sin(clamp((z - 0.5) / 5.2) * Math.PI) : 0;
    let d = Math.max((Math.hypot(x / 0.96, (y + belly * 0.6) / (1 + belly * 0.4)) - r) * 0.8, z - 6.35, -6.2 - z);
    d = blend(d, egg(x, y + 0.25, z - 5.6, 0.72, 0.42, 1.15), 0.5);
    d = blend(d, egg(x, y - r * 0.55 - 0.2, z + 2.6, 0.12, 0.5, 0.75), 0.4);
    // The long arms, hanging out and back
    d = blend(d, limb(mx, (y + 0.6) * 2.4, z, 1.0, 0, 2.9, 2.9, -1.4, 1.9, 0.5, 0.42), 0.4);
    d = blend(d, limb(mx, (y + 0.6) * 2.4, z, 2.9, -1.4, 1.9, 4.4, -2.0, 0.4, 0.42, 0.14), 0.3);
    // The fluke
    const sweep = -6.1 - 0.32 * mx ** 1.5;
    const long = Math.max(0.05, 0.72 * (1 - mx / 2.3) ** 0.7 || 0.05);
    d = blend(d, Math.max(Math.hypot((z - sweep) / long, y / 0.13) - 1, 0) * 0.12 + Math.max(mx - 2.25, -0.06), 0.18);
    return d + 0.02 * noise3(x * 1.7, y * 1.7, z * 1.7);
  };
  const geometry = skin(far, [-4.7, -2.4, -8], [4.7, 2.3, 7], isSmall ? 0.2 : 0.15);
  const uniforms = { beat: { value: 0 } };
  const mesh = new THREE.Mesh(geometry, matter({
    uniforms,
    side: THREE.DoubleSide,
    head: "\nuniform float beat;",
    vertex: `float back_ = clamp((3. - p.z) / 9.5, 0., 1.); float wave_ = sin(beat - back_ * 2.1);
p.y += wave_ * back_ * back_ * 1.35 + .1 * sin(beat); n = normalize(n + vec3(0., 0., cos(beat - back_ * 2.1) * back_ * .35));
float arm_ = smoothstep(1.5, 4.4, abs(p.x)) * step(-1., p.z); p.y += arm_ * (.5 + 1.0 * sin(beat * .5 + .6));`,
    fragment: `float q = n3(loc * .16), w = n3(loc * .9);
float under_ = smoothstep(.25, -.75, loc.y + .5 * (q - .5) - .12 * abs(loc.z - 2.));
float grooves = smoothstep(.0, .5, sin(atan(loc.x, -loc.y) * 34.)) * smoothstep(-.5, 1., loc.z) * smoothstep(6.4, 5., loc.z) * under_;
c = mix(vec3(.045, .06, .075) * (.7 + .7 * w), vec3(.72, .74, .72), under_ * .85);
c = mix(c, vec3(.75, .77, .74), smoothstep(1.7, 2.6, abs(loc.x)) * step(-1.5, loc.z) * smoothstep(.40, .55, q + .1));
c *= 1. - .5 * grooves; c = mix(c, vec3(.55, .56, .50), smoothstep(.70, .78, w) * step(3.6, loc.z) * .7); shine = .3;`,
  }));
  mesh.frustumCulled = false;
  mesh.visible = false;
  scene.add(mesh);
  return { mesh, uniforms };
}
