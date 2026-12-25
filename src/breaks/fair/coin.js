// Rome's silver coin, one large one in the air and many small ones. Its picture is drawn here and pressed into the metal; how much of it is copper is one number.
import * as THREE from "three";
import { dice, V } from "./clay.js";
import { own, world } from "./land.js";

const { PI, sin, cos, max } = Math;

/** A head with a wreath, in profile, and letters round it. Nobody in particular. */
function relief() {
  const n = 384;
  const canvas = Object.assign(document.createElement("canvas"), { width: n, height: n });
  const pen = canvas.getContext("2d", { willReadFrequently: true });
  const grey = (v) => `rgb(${v},${v},${v})`;
  pen.scale(n / 512, n / 512);
  pen.fillStyle = grey(70);
  pen.fillRect(0, 0, 512, 512);
  pen.lineWidth = 10;
  pen.strokeStyle = grey(150);
  pen.beginPath();
  pen.arc(256, 256, 236, 0, PI * 2);
  pen.stroke();
  // Pearls along the edge
  pen.fillStyle = grey(165);
  for (let i = 0; i < 60; i++) { const a = (i / 60) * PI * 2; pen.beginPath(); pen.arc(256 + cos(a) * 219, 256 + sin(a) * 219, 6, 0, 7); pen.fill(); }
  const text = "· IMP · CAESAR · AVG ·";
  pen.font = "600 38px Georgia, serif";
  pen.textAlign = "center";
  pen.textBaseline = "middle";
  pen.fillStyle = grey(175);
  [...text].forEach((letter, i) => { pen.save(); pen.translate(256, 256); pen.rotate(((i + 0.5) / text.length - 0.5) * PI * 1.36); pen.fillText(letter, 0, -186); pen.restore(); });
  const soft = document.createElement("canvas");
  soft.width = soft.height = n;
  const brush = soft.getContext("2d");
  brush.scale(n / 512, n / 512);
  const head = (size, tone) => {
    brush.save();
    brush.translate(258, 282);
    brush.scale(size, size);
    brush.fillStyle = grey(tone);
    brush.beginPath();
    // Neck, chin, lips, nose, brow, the crown of the head, the nape
    brush.moveTo(-58, 150);
    brush.bezierCurveTo(-46, 112, -58, 84, -66, 52);
    brush.bezierCurveTo(-98, 20, -102, -44, -72, -82);
    brush.bezierCurveTo(-36, -124, 34, -124, 58, -84);
    brush.bezierCurveTo(68, -66, 66, -52, 68, -38);
    brush.lineTo(92, 4);
    brush.bezierCurveTo(92, 14, 80, 14, 72, 16);
    brush.lineTo(77, 29);
    brush.lineTo(69, 37);
    brush.lineTo(75, 47);
    brush.bezierCurveTo(70, 56, 76, 66, 68, 76);
    brush.bezierCurveTo(54, 88, 34, 82, 20, 80);
    brush.bezierCurveTo(18, 108, 34, 130, 62, 150);
    brush.closePath();
    brush.fill();
    brush.restore();
  };
  for (let i = 0; i < 6; i++) { brush.filter = `blur(${8 - i * 1.2}px)`; head(1 - i * 0.03, 122 + i * 17); }
  brush.filter = "blur(1.5px)";
  // Ear, eye, cheek
  brush.strokeStyle = grey(150);
  brush.lineWidth = 5;
  brush.beginPath(); brush.ellipse(238, 290, 9, 15, 0.2, 0, 7); brush.stroke();
  brush.strokeStyle = grey(135);
  brush.beginPath(); brush.moveTo(296, 262); brush.quadraticCurveTo(306, 254, 316, 264); brush.stroke();
  // Leaves of the wreath and curls
  for (let i = 0; i < 11; i++) {
    const a = -2.75 + i * 0.235;
    const [x, y] = [252 + cos(a) * 82, 268 + sin(a) * 78];
    for (const s of [-1, 1]) { brush.save(); brush.translate(x, y); brush.rotate(a + PI / 2 + s * 0.55); brush.fillStyle = grey(236); brush.beginPath(); brush.ellipse(12, 0, 19, 6.5, 0, 0, 7); brush.fill(); brush.restore(); }
  }
  for (let i = 0; i < 26; i++) { const a = -3.3 + (i % 13) * 0.17; const r = 58 - Math.floor(i / 13) * 24; brush.beginPath(); brush.strokeStyle = grey(188); brush.lineWidth = 5; brush.arc(238 + cos(a) * r, 262 + sin(a) * r, 8, a, a + 4); brush.stroke(); }
  pen.drawImage(soft, 0, 0, 512, 512);
  const data = pen.getImageData(0, 0, n, n).data;
  const out = new Uint8Array(n * n * 4);
  const h = (x, y) => data[(((y + n) % n) * n + ((x + n) % n)) * 4];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const o = ((n - 1 - y) * n + x) * 4;
    out[o] = 128 + max(-127, Math.min(127, (h(x + 1, y) - h(x - 1, y)) * 1.7));
    out[o + 1] = 128 + max(-127, Math.min(127, (h(x, y - 1) - h(x, y + 1)) * 1.7));
    out[o + 2] = h(x, y);
    out[o + 3] = 255;
  }
  const map = new THREE.DataTexture(out, n, n);
  Object.assign(map, { minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, anisotropy: 4, needsUpdate: true });
  return map;
}
const METAL = `vec3 metal(float silver, float worn){ vec3 s = vec3(.83, .85, .86), c = vec3(.80, .29, .13); return mix(c, s, clamp(silver + (worn - .5) * .5 * silver * (1. - silver) * 4., 0., 1.)); }`;
const SHINE = `vec3 shineOf(vec3 n, vec3 p, vec3 base){ vec3 eye = normalize(cameraPosition - p); vec3 r = reflect(-eye, n); vec3 l = sky * (1.1 + .7 * n.y) * 1.4 + moonIs * (max(dot(n, moonTo), 0.) * .8);
  vec3 seen = heaven(normalize(vec3(r.x, abs(r.y) * .8 + .05, r.z))) * 2.4 + moonIs * pow(max(dot(r, moonTo), 0.), 18.) * 7. + WARM * smoothstep(.2, 1., dot(r, normalize(vec3(-.75, .15, .65)))) * .7 + vec3(.55, .62, .66) * smoothstep(.55, 1., dot(r, normalize(vec3(.35, .75, .55)))) * .9;
  vec3 all_ = l + seen; return base * mix(vec3(dot(all_, vec3(.3, .5, .2))), all_, .25) * 1.15; }`;

export function createCoin() {
  const map = { value: relief() };
  const silver = { value: 0.97 };
  const body = new THREE.CylinderGeometry(1, 1, 0.13, 96, 1).rotateX(PI / 2);
  const mesh = new THREE.Mesh(body, own({
    uniforms: { map, silver, on: { value: 1 } }, transparent: true,
    vertexShader: "varying vec3 rest, at_, up_, side_, high_; void main(){ rest = position; up_ = mat3(modelMatrix) * normal; side_ = mat3(modelMatrix) * vec3(1., 0., 0.); high_ = mat3(modelMatrix) * vec3(0., 1., 0.); at_ = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",
    fragmentShader: `uniform sampler2D map; uniform float silver, on; varying vec3 rest, at_, up_, side_, high_; ${METAL} ${SHINE}
    void main(){ vec3 n = normalize(up_); vec3 a = normalize(side_), b = normalize(high_); vec2 uv = rest.xy * .5 + .5; vec4 t = texture2D(map, uv); float face = step(.5, abs(normalize(cross(dFdx(rest), dFdy(rest))).z));
      vec2 s = (t.xy - .5) * 2. * face; n = normalize(n - (a * s.x + b * s.y) * 1.5); float worn = soft(rest.xy * 6.); n = normalize(n + (vec3(n2(rest.xy * 70.), n2(rest.yx * 70. + 9.), .5) - .5) * .12);
      float low_ = smoothstep(.45, .2, t.z) * face; vec3 base = metal(silver, worn) * mix(1., .55, low_ * .8) * (.8 + .4 * worn);
      gl_FragColor = vec4(shineOf(n, at_, base), on); }`,
  }));
  return { mesh, silver, on: mesh.material.uniforms.on };
}

/** Small coins that fly, fall and lie. */
export function createCoins(many) {
  const silver = new Float32Array(many).fill(1);
  const shape = new THREE.CylinderGeometry(0.095, 0.095, 0.022, 16, 1);
  shape.setAttribute("silver", new THREE.InstancedBufferAttribute(silver, 1).setUsage(THREE.DynamicDrawUsage));
  const mesh = new THREE.InstancedMesh(shape, own({
    vertexShader: "attribute float silver; varying float s_; varying vec3 at_, up_; void main(){ s_ = silver; mat4 m = modelMatrix * instanceMatrix; up_ = mat3(m) * normal; at_ = (m * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(at_, 1.); }",
    fragmentShader: `varying float s_; varying vec3 at_, up_; ${METAL} ${SHINE} void main(){ vec3 c = metal(s_, .5); if (s_ > 1.5) c = vec3(1., .72, .28); vec3 l = vec3(0.); for (int i = 0; i < 6; i++) { vec3 to = lamps[i].xyz - at_; l += WARM * lamps[i].w * .5 / (1.2 + dot(to, to) * .55); } gl_FragColor = vec4(shineOf(normalize(up_), at_, c) + c * l, 1.); }`,
  }), many);
  mesh.frustumCulled = false;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const luck = dice(3);
  const all = Array.from({ length: many }, () => ({ at: V(0, -99, 0), v: V(), turn: new THREE.Quaternion(), spin: V(luck() - 0.5, luck() - 0.5, luck() - 0.5).normalize(), speed: 0, floor: 0, is: "gone" }));
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const one1 = V(1, 1, 1);
  const flat = new THREE.Quaternion();
  return {
    mesh, all, silver, landed: 0,
    /** Throws coin i from a place with a speed; it lands on `floor`. */
    throw(i, at, v, floor, share) { Object.assign(all[i], { floor, is: "flies", speed: 6 + luck() * 8 }).at.copy(at); all[i].v.copy(v); silver[i] = share; shape.attributes.silver.needsUpdate = true; },
    lay(i, at, share, is = "held") { all[i].at.copy(at); all[i].is = is; all[i].turn.setFromAxisAngle(V(1, 0, 0), is === "held" ? 1.2 : 0.1); silver[i] = share; shape.attributes.silver.needsUpdate = true; },
    clear() { for (const one of all) one.is = "gone"; },
    step(dt) {
      this.landed = 0;
      all.forEach((one, i) => {
        if (one.is === "gone") return void mesh.setMatrixAt(i, m.makeScale(0, 0, 0));
        if (one.is === "flies") {
          one.v.y -= 9.81 * dt;
          one.at.addScaledVector(one.v, dt);
          one.turn.premultiply(q.setFromAxisAngle(one.spin, one.speed * dt));
          if (one.at.y < one.floor) { one.at.y = one.floor; this.landed++; one.is = "lies"; flat.setFromAxisAngle(V(one.spin.x, 0, one.spin.z).normalize(), 0.12 + luck() * 0.35); one.turn.copy(flat); }
        }
        mesh.setMatrixAt(i, m.compose(one.at, one.turn, one1));
      });
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
}
export { world };
