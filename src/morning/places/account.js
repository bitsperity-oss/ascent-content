// An account at somebody's company, on a card. It is locked, it crumbles, and the heap of sand that is left has one grain that belongs to nobody but you.
import { paint, THREE } from "../../../shared/together/valley.js";
import { ball, piece, thing } from "../kit.js";
import { sheet } from "./common.js";

const [WIDE, HIGH] = [0.3, 0.33];
const [COLS, ROWS] = [76, 84];
const SAME = `float late(vec2 cell){ return cell.y / ${ROWS}. * .85 + hash(cell + 3.) * .3; }`;

export function makeAccount(words, x) {
  const group = new THREE.Group();
  group.position.set(x, 0.036, 0);
  const face = sheet(600, 660, (pen, w, h) => {
    const { bar, name, trade, lines } = words.of("account");
    pen.fillStyle = "#f7f3ea";
    pen.fillRect(0, 0, w, h);
    pen.fillStyle = "#b3301f";
    pen.fillRect(0, 0, w, 84);
    pen.fillStyle = "#fbf4e6";
    pen.font = "600 38px Fraunces, Georgia, serif";
    pen.fillText(bar, 34, 55);
    // The bridge at night, as on the card in the second film
    const sky = pen.createLinearGradient(0, 84, 0, 270);
    sky.addColorStop(0, "#1b2340");
    sky.addColorStop(1, "#4b5676");
    pen.fillStyle = sky;
    pen.fillRect(0, 84, w, 190);
    pen.fillStyle = "#9aa6c4";
    pen.beginPath();
    pen.moveTo(0, 230);
    for (const [px, py] of [[90, 140], [170, 215], [270, 120], [380, 220], [470, 150], [600, 235], [600, 274], [0, 274]]) pen.lineTo(px, py);
    pen.fill();
    pen.strokeStyle = "#f2e6cd";
    pen.lineWidth = 6;
    pen.beginPath();
    pen.arc(320, 480, 260, Math.PI * 1.27, Math.PI * 1.73);
    pen.stroke();
    // Her picture: the knot of hair, the coat
    pen.fillStyle = "#f7f3ea";
    pen.beginPath();
    pen.arc(110, 290, 84, 0, 7);
    pen.fill();
    pen.save();
    pen.beginPath();
    pen.arc(110, 290, 74, 0, 7);
    pen.clip();
    pen.fillStyle = "#c7d3dd";
    pen.fillRect(30, 210, 170, 170);
    pen.fillStyle = "#e09a2c";
    pen.beginPath();
    pen.ellipse(110, 382, 62, 50, 0, 0, 7);
    pen.fill();
    pen.fillStyle = "#c98d3a";
    pen.beginPath();
    pen.arc(110, 240, 17, 0, 7);
    pen.arc(110, 281, 36, 0, 7);
    pen.fill();
    pen.fillStyle = "#e5a987";
    pen.beginPath();
    pen.ellipse(110, 296, 27, 32, 0, 0, 7);
    pen.fill();
    pen.restore();
    pen.fillStyle = "#1b2233";
    pen.font = "600 50px Fraunces, Georgia, serif";
    pen.fillText(name, 212, 334);
    pen.fillStyle = "#5b6478";
    pen.font = "400 29px Fraunces, Georgia, serif";
    pen.fillText(trade, 212, 374);
    for (let i = 0; i < 3; i++) {
      pen.fillStyle = ["#54709a", "#b5763d", "#5f7f58"][i];
      pen.fillRect(34 + i * 181, 412, 170, 112);
      pen.fillStyle = ["#e8d9b0", "#f3dfb6", "#d8e2c0"][i];
      pen.beginPath();
      pen.arc(90 + i * 181 + i * 14, 456, 21, 0, 7);
      pen.fill();
    }
    pen.fillStyle = "#1b2233";
    pen.font = "400 31px Fraunces, Georgia, serif";
    lines.forEach((line, i) => pen.fillText(line, 34, 578 + i * 42));
  });
  const uniforms = { face: { value: face.texture }, gone: { value: 0 } };
  const card = new THREE.Mesh(new THREE.PlaneGeometry(WIDE, HIGH), paint({
    uniforms,
    head: "varying vec2 uv_; varying vec3 up; uniform sampler2D face; uniform float gone;",
    vertex: "void main(){ uv_ = uv; vec4 w = modelMatrix * vec4(position, 1.); at = w.xyz; up = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",
    fragment: `${SAME}
    void main(){ if (gone > 0. && late(floor(uv_ * vec2(${COLS}., ${ROWS}.))) < gone) discard; vec3 k = texture2D(face, uv_).rgb; gl_FragColor = vec4(k * k * (lit(at, normalize(up), 1.) * .55 + .55), 1.); }`,
  }));
  card.position.y = HIGH / 2 + 0.004;
  card.rotation.x = -0.06;
  card.layers.set(1);

  const many = COLS * ROWS;
  const cell = new Float32Array(many * 2);
  for (let i = 0; i < many; i++) cell.set([i % COLS, Math.floor(i / COLS)], i * 2);
  const g = new THREE.InstancedBufferGeometry();
  const grain = new THREE.OctahedronGeometry(1, 0);
  g.setAttribute("position", grain.attributes.position);
  g.setAttribute("cell", new THREE.InstancedBufferAttribute(cell, 2));
  g.instanceCount = many;
  const grains = new THREE.Mesh(g, paint({
    uniforms,
    head: "attribute vec2 cell; uniform sampler2D face; uniform float gone; varying vec3 hue;",
    vertex: `${SAME}
    void main(){ float a = hash(cell + 11.) * 6.283, b = hash(cell + 23.), c = hash(cell + 37.); float t = clamp((gone - late(cell)) / .5, 0., 1.); vec2 uv_ = (cell + .5) / vec2(${COLS}., ${ROWS}.);
      vec3 from = vec3((uv_.x - .5) * ${WIDE}, uv_.y * ${HIGH} + .004, 0.); float r = .165 * pow(b, .6); vec3 to = vec3(cos(a) * r, .085 * (1. - pow(r / .165, 1.1)) * (.55 + .45 * c), sin(a) * r * .8 + .01);
      vec3 p = vec3(mix(from.x, to.x, smoothstep(0., 1., t)), mix(from.y, to.y, t * t), mix(from.z, to.z, smoothstep(0., .9, t)));
      vec3 k = texture2D(face, uv_).rgb; k *= k; float h = hash(cell + 51.); vec3 sand = h < .6 ? mix(vec3(.60, .46, .27), vec3(.80, .70, .52), h * 1.6) : h < .85 ? vec3(.58, .55, .50) : h < .94 ? vec3(.50, .28, .12) : vec3(.92, .88, .82); hue = mix(k, sand, smoothstep(.2, 1., t));
      float s = t > 0. ? .0024 + .0022 * c : 0.; float w_ = b * 9. + t * 6.; vec3 q = position; q.xy = mat2(cos(w_), sin(w_), -sin(w_), cos(w_)) * q.xy; vec4 w = modelMatrix * vec4(p + q * s, 1.); at = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragment: `void main(){ vec3 n = normalize(cross(dFdx(at), dFdy(at))); vec3 to = normalize(cameraPosition - at); if (dot(n, to) < 0.) n = -n; vec3 c = hue * (lit(at, n, 1.) + .10); vec3 r = reflect(-to, n); c += (sunIs * pow(max(dot(r, sunTo), 0.), 20.) * .6 + air(r) * .08); gl_FragColor = vec4(c, 1.); }`,
  }));
  grains.frustumCulled = false;
  grains.layers.set(1);
  const key = thing([piece(ball(0.0072, 1), "#ffe2a0", { glow: 8 })]);
  group.add(card, grains, key);
  const [deep, high, home] = [new THREE.Vector3(0.02, 0.06, 0.05), new THREE.Vector3(0.03, 0.225, 0.04), new THREE.Vector3()];
  let up = 0;
  return {
    group, key,
    top: (to) => group.localToWorld(to.set(0, HIGH + 0.02, 0)),
    /** How far it has crumbled: 0 whole, from 1.65 on a heap. */
    fall(k) {
      uniforms.gone.value = k;
      card.visible = k < 1.2;
    },
    /** 0 the grain lies in the heap, 0.5 it hangs over it, 1 it is in the stone. */
    rise(k, stone) {
      up = k;
      home.copy(stone).sub(group.position).setY(stone.y - group.position.y + 0.035);
      if (k <= 0.5) key.position.lerpVectors(deep, high, k * 2);
      else {
        const t = k * 2 - 1;
        key.position.lerpVectors(high, home, t * t * (3 - 2 * t));
        key.position.y += Math.sin(t * Math.PI) * 0.05;
      }
      key.visible = k < 0.985;
    },
    get up() {
      return up;
    },
    again: face.again,
  };
}
