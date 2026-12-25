// The threads: strokes of the same pencil, on the same paper. Each runs from one who needs something to the one who has it.
import * as THREE from "three";
import { GRAPHITE } from "./paper.js";
import { isSmall, material, put } from "./stage.js";

/** A strip with so many bends. Long threads want many, the short ones of the crowd a few. */
function strip(steps) {
  const at = [];
  const order = [];
  for (let i = 0; i <= steps; i++) for (const side of [-1, 1]) at.push(i / steps, side, 0);
  for (let i = 0; i < steps; i++) order.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3);
  return { at, order };
}

const stroke = material({
  head: `varying vec2 way_; varying vec3 mark_; varying float hot_; ${GRAPHITE}`,
  // iEnds: from and to on the paper. iLine: how far it bends, how thick, a number of its own, how much of it is drawn (2: as far as the world has come apart).
  bone: `attribute vec4 iEnds, iLine; attribute float iHot;
  vec3 along(float t){ vec2 a = iEnds.xy, b = iEnds.zw, d = b - a; float arc = t * (1. - t) * 4.; vec2 side = vec2(-d.y, d.x);
    vec2 q = mix(a, b, t) + side * (iLine.x * arc + .035 * sin(t * 7.5 + iLine.z * 60.) * arc); vec4 f = falling(vec3(q.x, .02, q.y), iLine.z); vec3 up = vec3(0., 1., 0.); return curled(f.xyz, up); }`,
  place: `seed = iLine.z; float t = position.x; vec3 p0 = along(clamp(t - .02, 0., 1.)), p1 = along(clamp(t + .02, 0., 1.)), p = (p0 + p1) * .5;
  float s = iLine.w > 1.5 ? 1. - smoothstep(front - 3., front, length(mix(iEnds.xy, iEnds.zw, t))) : step(t, iLine.w + .0001);
  if (iLine.w < 1.5 && t > iLine.w) { p0 = along(max(0., iLine.w - .02)); p = along(iLine.w); p1 = p; }`,
  skin: "",
  light: `float amount = mark_.x * (.80 + .20 * vary(vec2(way_.x * 9. + seed_ * 90., seed_ * 7.)));
  float close = 1. - smoothstep(35., 120., far); float edge = 1. - smoothstep(.45, 1., abs(way_.y));
  float t = mix(amount * edge, taken(amount * edge * 1.05, at_.xz), close);
  vec3 graphite = vec3(.085,.082,.08), gold = vec3(.93,.53,.06);
  float golden = step(.45, fract(seed_ * 7.7)) * smoothstep(0., .12, gather);
  c = mix(graphite, gold, max(golden * .9, hot_)) * bright * mix(evening(at_.xz), vec3(1.), min(hot_, 1.)); alpha = clamp(t * mark_.y * mix(1., 1.6, hot_), 0., 1.);`,
  transparent: true,
  depthWrite: false,
  side: THREE.DoubleSide,
});
// The width is given on the screen, so that a thread far away is still a hair and not nothing.
stroke.material.vertexShader = stroke.material.vertexShader.replace(/p_ = curled[\s\S]*$/, `
  vec4 c0 = projectionMatrix * viewMatrix * vec4(p0, 1.), c1 = projectionMatrix * viewMatrix * vec4(p1, 1.), c = projectionMatrix * viewMatrix * vec4(p, 1.);
  vec2 d = (c1.xy / c1.w - c0.xy / c0.w) * frame; d = length(d) > .0001 ? normalize(d) : vec2(1., 0.);
  float slim = gather > 0. ? 1. - .86 * smoothstep(0., .5, falling(vec3(mix(iEnds.xy, iEnds.zw, .5), 0.).xzy, iLine.z).w) : 1.;
  float unit = projectionMatrix[1][1] * frame.y * .5 / c.w, wide = min(iLine.y, mix(9., .5, 1. - slim)) * slim * unit * .87, px = max(wide, .62 + smoothstep(300., 1500., far) * (iLine.y - .08) * 2.6 * dot1);
  px = min(px, 5.5 * dot1); float r_ = length(p.xz), ring = ripple > 0. ? exp(-pow((r_ - ripple) / (6. + ripple * .05), 2.)) : 0.; px += max(iHot, ring * .7) * 1.6;
  p_ = p; at_ = p; c.xy += vec2(-d.y, d.x) * position.y * px / frame * c.w; c.z -= .0006 * c.w * clamp(far / 60., .2, 1.6);
  way_ = position.xy; mark_ = vec3(.86, s * min(1., wide / px + .22) * (1. - smoothstep(.90, 1., gather)), 0.); hot_ = max(iHot, ring * .8); gl_Position = c; }`);

export function threads(count, steps = 14) {
  const { at, order } = strip(steps);
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(at, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(at.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  geometry.setIndex(order);
  const add = (name, wide) => {
    const attribute = new THREE.InstancedBufferAttribute(new Float32Array(count * wide), wide).setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute(name, attribute);
    return attribute;
  };
  const [ends, line, hot] = [add("iEnds", 4), add("iLine", 4), add("iHot", 1)];
  geometry.instanceCount = count;
  const mesh = put(geometry, stroke, { hasShadow: false, order: 5 });
  return { ends, line, hot, mesh, count };
}
export const MANY = isSmall ? 15000 : 46000;
