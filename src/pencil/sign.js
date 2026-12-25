// The price: a card on a stick in the heap of graphite, as on every market. What stands on it is written anew whenever the price changes.
import * as THREE from "three";
import { clamp, isCalm } from "../../shared/together/film.js";
import { M, build } from "./kit.js";
import { material, put } from "./stage.js";

const [WIDE, HIGH, LOW] = [6.6, 4.3, 1.5];
const sheet = Object.assign(document.createElement("canvas"), { width: 1056, height: 688 });
const texture = new THREE.CanvasTexture(sheet);
texture.anisotropy = 8;
const where = { value: new THREE.Vector4(0, 0, 0, 0) };
const lean = { value: new THREE.Vector2(-0.34, 0) };
const glow = { value: 0 };
const geometry = build((k) => {
  k.box("#b98a50", M.wood, 0.3, LOW + HIGH * 0.8, 0.16, 0, 0, -0.2);
  k.box("#f4e6c8", M.plain, WIDE, HIGH, 0.14, 0, LOW, 0, { round: 0.06 });
  k.ball("#8a8078", M.iron, 0.11, 0, LOW + HIGH - 0.32, 0.08, { fine: 12, s: [1, 1, 0.5] });
});
geometry.instanceCount = 1;
const mesh = put(geometry, material({
  uniforms: { sheet: { value: texture }, where, lean, glow },
  head: "varying vec3 tone_; varying vec4 surf_; uniform sampler2D sheet; uniform vec4 where; uniform vec2 lean; uniform float glow;",
  bone: "attribute vec3 tone; attribute vec4 surf;",
  place: `vec3 p = position * where.w; mat2 A = turn(lean.x), B = turn(lean.y);
  p.zy = A * p.zy; n.zy = A * n.zy; p.xy = B * p.xy; n.xy = B * n.xy; at = where.xyz + p; tone_ = tone; surf_ = surf;`,
  skin: `s.color = tone_; s.rough = surf_.x; s.metal = surf_.y;
  if (surf_.z > .5 && surf_.z < 1.5) s.color *= .8 + .3 * vary(vec2(o_.x * 30., o_.y * 2.));
  vec2 u = vec2(o_.x / ${WIDE.toFixed(2)} + .5, (o_.y - ${LOW.toFixed(2)}) / ${HIGH.toFixed(2)});
  if (on_.z > .8 && surf_.y < .5 && o_.z > .05 && u.y > 0.) { vec3 t = texture2D(sheet, u).rgb; s.color = t * t * (.96 + .08 * vary(o_.xy * 14.)); s.rough = .8; s.glow = .42 + glow * .5; }`,
}));
mesh.visible = false;

export const sign = { x: 0, z: 0, p: 0, v: 0, goal: 0, swing: 0, speed: 0, glow, full: 1 };
let written = "";
/** Letters as they are cut for small print, only large: the thin strokes of large print would vanish from far away. Gives back how wide it became. */
function print(c, text, x, y, size, weight, most) {
  const SMALL = 12;
  c.save();
  c.translate(x, y);
  c.scale(size / SMALL, size / SMALL);
  c.font = `${weight} ${SMALL}px Fraunces, Georgia, serif`;
  c.fillText(text, 0, 0, (most * SMALL) / size);
  const wide = Math.min(most, (c.measureText(text).width * size) / SMALL);
  c.restore();
  return wide;
}
/** What stands on it. way: 1 up, -1 down, 0 still. */
export function write({ thing, much, price, way }) {
  const now = [thing, much, price, way].join("|");
  if (now === written) return;
  written = now;
  const c = sheet.getContext("2d");
  c.fillStyle = "#fbf3df";
  c.fillRect(0, 0, 1056, 688);
  c.strokeStyle = "#3a3128";
  c.lineWidth = 7;
  c.strokeRect(34, 34, 988, 620);
  c.textAlign = "center";
  c.textBaseline = "alphabetic";
  c.fillStyle = "#2a231c";
  print(c, `${thing}, ${much}`, 528, 198, 118, 620, 920);
  c.fillStyle = way > 0 ? "#b3301a" : way < 0 ? "#1f6b46" : "#2a231c";
  const shift = way ? -62 : 0;
  const wide = print(c, price, 528 + shift, 530, 300, 720, 760);
  if (way) {
    const [x, y, d] = [528 + shift + wide / 2 + 92, 430, way * 62];
    c.beginPath();
    c.moveTo(x, y - d * 1.15);
    c.lineTo(x + 58, y + d * 0.75);
    c.lineTo(x - 58, y + d * 0.75);
    c.fill();
  }
  texture.needsUpdate = true;
}
export function stepSign(dt) {
  sign.v += ((sign.goal - sign.p) * 90 - sign.v * 11) * dt;
  sign.p += sign.v * dt;
  sign.speed += (-sign.swing * 60 - sign.speed * 4) * dt;
  sign.swing += sign.speed * dt;
  const p = clamp(sign.p, 0, 1.2);
  mesh.visible = p > 0.01;
  where.value.set(sign.x, 0.02, sign.z, p * sign.full);
  lean.value.y = isCalm ? 0 : sign.swing * 0.1;
}
