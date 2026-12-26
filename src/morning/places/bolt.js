// A flash that jumps from roof to roof: a jagged ribbon that keeps its width in the picture.
import { paint, randomOf, THREE } from "../../../shared/together/valley.js";

/** stops: where it touches down. */
export function makeBolt(stops) {
  const random = randomOf(41);
  const line = [];
  for (let i = 1; i < stops.length; i++) {
    const [a, b] = [stops[i - 1], stops[i]];
    const high = a.distanceTo(b) * 0.3;
    const many = 13;
    for (let k = i > 1 ? 1 : 0; k <= many; k++) {
      const t = k / many;
      const off = k % many === 0 ? 0 : 1;
      line.push([a.x + (b.x - a.x) * t + (random() - 0.5) * 0.9 * off, a.y + (b.y - a.y) * t + Math.sin(t * Math.PI) * high + (random() - 0.5) * 1.5 * off, a.z + (b.z - a.z) * t + (random() - 0.5) * 0.9 * off]);
    }
  }
  const [position, along, way, index] = [[], [], [], []];
  line.forEach((p, i) => {
    const [a, b] = [line[Math.max(0, i - 1)], line[Math.min(line.length - 1, i + 1)]];
    for (const side of [-1, 1]) {
      position.push(...p);
      along.push(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
      way.push(i / (line.length - 1), side);
    }
    if (i) index.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2, i * 2 - 1, i * 2 + 1);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute("along", new THREE.Float32BufferAttribute(along, 3));
  g.setAttribute("way", new THREE.Float32BufferAttribute(way, 2));
  g.setIndex(index);
  const uniforms = { grown: { value: 0 }, strong: { value: 0 } };
  const mesh = new THREE.Mesh(g, paint({
    uniforms,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
    head: "attribute vec3 along; attribute vec2 way; uniform float grown, strong; varying vec2 on;",
    vertex: `void main(){ at = position; on = way; vec4 a = projectionMatrix * viewMatrix * vec4(at, 1.), b = projectionMatrix * viewMatrix * vec4(at + along, 1.); float wide = projectionMatrix[1][1] / projectionMatrix[0][0];
      vec2 d = normalize((b.xy / b.w - a.xy / a.w) * vec2(wide, 1.) + 1e-6); a.xy += vec2(-d.y / wide, d.x) * way.y * .030 * a.w; gl_Position = a; }`,
    fragment: "void main(){ if (on.x > grown) discard; float r = abs(on.y); float u = (on.x - grown) * 16.; float tip = exp(-u * u); gl_FragColor = vec4((vec3(1.) * exp(-r * r * 130.) * 5. + vec3(.46, .34, 1.2) * exp(-r * 4.6) * 1.1) * strong * (1. + tip * 1.5), 1.); }",
  }));
  mesh.frustumCulled = false;
  mesh.renderOrder = 7;
  mesh.layers.set(1);
  let t = 99;
  return {
    mesh,
    go: () => (t = 0),
    step(dt, isCalm) {
      t += dt;
      // Out and back: there the promise, back the proof. Then it glows out.
      uniforms.grown.value = Math.min(1, t / 0.7) * 1.02;
      const rise = Math.min(1, t / 0.52), tail = Math.max(0, t - 0.7);
      const sustain = 0.36 + 0.56 * Math.exp(-tail * tail * 3);
      uniforms.strong.value = t >= 3.2 ? 0 : isCalm ? 0.62 * Math.sin(t / 3.2 * Math.PI)
        : rise * rise * (3 - 2 * rise) * sustain * Math.min(1, (3.2 - t) * 1.4);
      mesh.visible = uniforms.strong.value > 0.003;
    },
  };
}
