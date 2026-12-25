// A page out of a schoolbook, as large as a barn door. Somebody touches one word, the paper tears open, and what it says stands behind it.
import { paint, THREE } from "../../../shared/together/valley.js";
import { piece, stick, thing, WOOD } from "../kit.js";
import { sheet } from "./common.js";

const [WIDE, HIGH, LOW] = [5.6, 4.1, 0.55];
const AT = { x: 548.6, z: -1279.4 };
const TURN = 0.68;
/** Where the hole is, and the word one touches, in parts of the page from its lower left corner. */
const HOLE = [0.53, 0.61];
const WORD = [0.4, 0.17];

export async function makePage(ground, words) {
  const group = new THREE.Group();
  const y = ground.at(AT.x, AT.z);
  /** A spot so many metres to the right of the middle and so many in front of it. */
  const spot = (right, front) => ({ x: AT.x + Math.cos(TURN) * right + Math.sin(TURN) * front, z: AT.z - Math.sin(TURN) * right + Math.cos(TURN) * front });
  const text = sheet(1400, 1024, (pen, w, h) => {
    pen.fillStyle = "#f2ecdf";
    pen.fillRect(0, 0, w, h);
    pen.fillStyle = "#3b3834";
    pen.font = "600 62px Fraunces, Georgia, serif";
    const { head, body, word } = words.of("page");
    pen.fillText(head, 90, 118);
    pen.font = "400 37px Fraunces, Georgia, serif";
    let [x, line] = [90, 190];
    const fill = (part) => {
      for (const one of part.split(" ")) {
        const wide = pen.measureText(`${one} `).width;
        if (x + wide > w - 80) [x, line] = [90, line + 51];
        pen.fillText(one, x, line);
        x += wide;
      }
    };
    for (let i = 0; line < 760; i++) fill(body[i % body.length]);
    // The one word that is touched
    pen.font = "italic 600 84px Fraunces, Georgia, serif";
    pen.fillStyle = "#1d5fb0";
    pen.textAlign = "center";
    pen.fillText(word, w * WORD[0], h * (1 - WORD[1]) + 24);
    pen.textAlign = "left";
    pen.font = "400 37px Fraunces, Georgia, serif";
    pen.fillStyle = "#3b3834";
    [x, line] = [90, h - 62];
    fill(body[1].split(" ").slice(0, 11).join(" "));
  });
  const uniforms = { text: { value: text.texture }, open: { value: 0 }, glad: { value: 0 } };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(WIDE, HIGH, 60, 44), paint({
    uniforms,
    head: "varying vec2 uv_; varying vec3 up; varying float bent; uniform sampler2D text; uniform float open, glad;",
    vertex: `float edge(vec2 q){ float a = atan(q.y, q.x); return open * (.265 + .05 * sin(a * 3. + 1.) + .035 * sin(a * 7. + 2.) + .022 * sin(a * 13.)); }
    void main(){ uv_ = uv; vec3 p = position; vec2 q = (uv - vec2(${HOLE[0]}, ${HOLE[1]})) * vec2(${(WIDE / HIGH).toFixed(3)}, 1.); float d = length(q) - edge(q); bent = exp(-max(d, 0.) * 16.) * smoothstep(0., .4, open);
      p.z += bent * .62 + .05 * sin(uv.x * 5. + time * .7) * uv.y + .012 * sin(uv.y * 23. + time * 1.7); vec4 w = modelMatrix * vec4(p, 1.); at = w.xyz; up = mat3(modelMatrix) * normalize(vec3(-q / (length(q) + .001) * bent * -1.1, 1.)); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragment: `float edge(vec2 q){ float a = atan(q.y, q.x); return open * (.265 + .05 * sin(a * 3. + 1.) + .035 * sin(a * 7. + 2.) + .022 * sin(a * 13.)); }
    void main(){ vec2 q = (uv_ - vec2(${HOLE[0]}, ${HOLE[1]})) * vec2(${(WIDE / HIGH).toFixed(3)}, 1.); float rough = (texture2D(noise, uv_ * 1.9).r - .5) * .09 + (texture2D(noise, uv_ * 9.).g - .5) * .03; float d = length(q) - edge(q) + rough * smoothstep(0., .2, open);
      if (open > .001 && d < 0.) discard;
      vec3 n = normalize(up); vec3 to = normalize(cameraPosition - at); if (dot(n, to) < 0.) n = -n; vec3 k = texture2D(text, uv_).rgb; k *= k; float fibre = texture2D(noise, uv_ * vec2(7., 5.)).b;
      // The torn edge is white and thin.
      k = mix(k * (.93 + .1 * fibre), vec3(.98, .96, .92), smoothstep(.045, .012, d) * smoothstep(0., .1, open));
      vec2 w = (uv_ - vec2(${WORD[0]}, ${WORD[1]})) * vec2(${(WIDE / HIGH).toFixed(3)}, 1.); float halo = exp(-dot(w * vec2(1., 2.1), w * vec2(1., 2.1)) * 34.);
      vec3 c = k * (lit(at + n * .06, n, 1.) * .52 + sunIs * sunny(at) * .05); c += vec3(1., .66, .24) * halo * glad * .75; gl_FragColor = vec4(c, 1.); }`,
  }));
  mesh.position.set(AT.x, y + LOW + HIGH / 2, AT.z);
  mesh.rotation.y = TURN;
  mesh.layers.set(1);
  group.add(mesh);
  // Two poles and a bar, as for washing
  const [a, b] = [spot(-WIDE / 2 - 0.15, -0.06), spot(WIDE / 2 + 0.15, -0.06)];
  const top = y + LOW + HIGH + 0.14;
  group.add(thing([...[a, b].map((p) => stick([p.x, y - 0.8, p.z], [p.x, top + 0.25, p.z], 0.085, "#6d4b34")), stick([a.x, top, a.z], [b.x, top, b.z], 0.06, "#6d4b34"), ...Array.from({ length: 9 }, (_, i) => { const p = spot(-WIDE / 2 + 0.15 + (i * (WIDE - 0.3)) / 8, 0); return piece(new THREE.TorusGeometry(0.075, 0.016, 5, 14), "#c9b68c", { at: [p.x, top - 0.02, p.z], turn: [0, TURN + 1.57, 0], kind: WOOD }); })]));
  const on = ([u, v], front = 0) => { const p = spot((u - 0.5) * WIDE, front); return new THREE.Vector3(p.x, y + LOW + v * HIGH, p.z); };
  return {
    group, spot, turn: TURN,
    touch: on(WORD, 0.05),
    middle: on(HOLE),
    top: on([0.5, 1.06]),
    /** 0 a page as every other, 1 torn open. */
    open: (k) => (uniforms.open.value = k),
    glad: (k) => (uniforms.glad.value = k),
    again: text.again,
  };
}
