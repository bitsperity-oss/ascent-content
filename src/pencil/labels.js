// The names on the paper, printed in front of each thing like in a good catalogue. All of them lie in one picture.
import * as THREE from "three";
import { material, put } from "./stage.js";

const SIZE = 2048;
const HIGH = 46;
const sheet = Object.assign(document.createElement("canvas"), { width: SIZE, height: SIZE });
const texture = new THREE.CanvasTexture(sheet);
texture.generateMipmaps = true;
texture.minFilter = THREE.LinearMipmapLinearFilter;
texture.anisotropy = 4;

const ink = material({
  uniforms: { sheet: { value: texture }, tall: { value: 15 }, lean: { value: 1 }, lookX: { value: new THREE.Vector2(1, 0) } },
  head: "varying vec3 cut_; uniform sampler2D sheet; uniform float tall, lean; uniform vec2 lookX;",
  bone: "attribute vec4 iSpot, iCell;",
  // Printed flat on the paper, but never smaller than an eye can read.
  place: `vec4 c = projectionMatrix * viewMatrix * vec4(curled(vec3(iSpot.x, 0., iSpot.y), n), 1.); float unit = projectionMatrix[1][1] * innerHigh * .5 / c.w; float high = max(tall / unit * 1.25, .62) * (iSpot.w > 2. ? 1.22 : 1.);
  vec2 down = vec2(-lookX.y, lookX.x) * lean; vec2 q = iSpot.xy + down * (iSpot.z / lean + high * .62) + lookX * position.x * high * iCell.z * ${(SIZE / HIGH).toFixed(3)} + down * position.y * high;
  at = vec3(q.x, .015, q.y); n = vec3(0., 1., 0.); cut_ = vec3(iCell.x + (position.x + .5) * iCell.z, 1. - (iCell.y + (position.y + .5) * ${(HIGH / SIZE).toFixed(6)}), iSpot.w);`,
  skin: "",
  light: "float a = texture2D(sheet, cut_.xy).r; alpha = smoothstep(.06, .6, a) * fract(cut_.z * .5) * 2. * .97; if (alpha < .01) discard; c = cut_.z > 2. ? vec3(.52,.17,.015) : vec3(.085,.062,.045);",
  transparent: true,
  depthWrite: false,
});
const innerHigh = { value: innerHeight };
ink.material.uniforms.innerHigh = innerHigh;
ink.material.vertexShader = ink.material.vertexShader.replace("uniform float dot1,", "uniform float innerHigh; uniform float dot1,");

export function labels(count) {
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
  geometry.setIndex([0, 2, 1, 0, 3, 2]);
  const spot = new THREE.InstancedBufferAttribute(new Float32Array(count * 4), 4).setUsage(THREE.DynamicDrawUsage);
  const cell = new THREE.InstancedBufferAttribute(new Float32Array(count * 4), 4);
  geometry.setAttribute("iSpot", spot);
  geometry.setAttribute("iCell", cell);
  geometry.instanceCount = count;
  ink.material.side = THREE.DoubleSide;
  put(geometry, ink, { hasShadow: false, order: 4 });
  const cells = new Map();
  let [x, y] = [2, 0];
  const c = sheet.getContext("2d");
  /** Writes a word once and says where it lies. */
  const write = (text) => {
    if (cells.has(text)) return cells.get(text);
    c.font = "480 34px Fraunces, Georgia, serif";
    c.textBaseline = "middle";
    c.fillStyle = "#fff";
    const wide = Math.ceil(c.measureText(text).width) + 14;
    if (x + wide > SIZE) [x, y] = [2, y + HIGH];
    c.fillText(text, x + 7, y + HIGH / 2 + 1);
    const at = [x / SIZE, y / SIZE, wide / SIZE, wide / HIGH];
    x += wide + 4;
    cells.set(text, at);
    texture.needsUpdate = true;
    return at;
  };
  return {
    clear() {
      c.fillStyle = "#000";
      c.fillRect(0, 0, SIZE, SIZE);
      cells.clear();
      [x, y] = [2, 0];
    },
    say(i, text) {
      cell.setXYZW(i, ...write(text));
      cell.needsUpdate = true;
    },
    set(i, px, z, gap, shown) {
      spot.setXYZW(i, px, z, gap, shown);
      spot.needsUpdate = true;
    },
    look(round, small, down) {
      ink.material.uniforms.lean.value = 1 / Math.max(0.4, Math.sin(down));
      ink.material.uniforms.lookX.value.set(Math.cos(round), -Math.sin(round));
      innerHigh.value = innerHeight;
      ink.material.uniforms.tall.value = small ? (innerHeight < 500 ? 14 : 17) : 19;
    },
  };
}
