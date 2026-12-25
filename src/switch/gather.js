// The end: every light in the valley leaves its lantern and flies into one star. The last who got it goes first, whoever began it goes last.
import { paint, people, THREE } from "../../shared/together/valley.js";

export function makeGather(valley, isCalm) {
  const many = people.length + 10;
  const from = new THREE.BufferAttribute(new Float32Array(many * 3), 3);
  const own = new THREE.BufferAttribute(new Float32Array(many * 3), 3);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", from);
  g.setAttribute("own", own);
  const clock = { value: 0 };
  const strong = { value: 1 };
  const heart = { value: 0 };
  const goal = { value: new THREE.Vector2(0, 0.16) };
  const wide = { value: 1 };
  const mesh = new THREE.Points(g, paint({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
    uniforms: { clock, strong, heart, goal, wide, size: valley.points.size },
    head: "attribute vec3 own; uniform float clock, strong, heart, wide, size; varying float isHeart; uniform vec2 goal; varying float hot;",
    // It rises a little as a spark does, then the star pulls it in, on a bent way.
    vertex: `void main(){ at = position; vec4 q = projectionMatrix * viewMatrix * vec4(at, 1.); float t = (clock - own.x) / own.y; float k = clamp(t, 0., 1.); float e = k * k * (3. - 2. * k); e = mix(k * k, e, .5);
      vec2 a = q.xy / q.w; vec2 d = (goal - a) * vec2(wide, 1.); vec2 side = vec2(-d.y, d.x) / vec2(wide, 1.); vec2 p = mix(a, goal, e) + side * sin(e * 3.14159) * (own.z - .5) * ${isCalm ? "0." : ".7"}; p.y += sin(min(k * 3., 1.) * 1.5708) * .03 * (1. - e);
      hot = t <= 0. || q.w < 0. ? 0. : strong * smoothstep(0., .06, k) * (1. - smoothstep(.93, 1., k));
      gl_Position = hot <= 0. ? vec4(9., 9., 9., 1.) : vec4(p, 0., 1.); gl_PointSize = max(3., size / 800. * mix(9., 5.5, e) * (.7 + .6 * fract(own.z * 7.)));
      // Where they meet something begins to burn.
      isHeart = step(1.5, own.z); if (isHeart > .5) { hot = heart; gl_Position = vec4(goal, 0., 1.); gl_PointSize = size * .30; } }`,
    fragment: `void main(){ vec2 p = gl_PointCoord * 2. - 1.; float r = dot(p, p); if (r > 1.) discard; if (isHeart > .5) { float cross_ = exp(-abs(p.x) * 34.) * exp(-p.y * p.y * 9.) + exp(-abs(p.y) * 34.) * exp(-p.x * p.x * 9.); gl_FragColor = vec4((vec3(1., .72, .36) * (exp(-r * 90.) * 2.4 + cross_ * .5) + vec3(1., .50, .16) * .22 * pow(1. - sqrt(r), 2.5)) * hot, 1.); return; }
      gl_FragColor = vec4(mix(vec3(1., .47, .13), vec3(1., .70, .32), exp(-r * 6.)) * (exp(-r * 9.) * 1.5 + .16 * (1. - r) * (1. - r)) * hot, 1.); }`,
  }));
  mesh.frustumCulled = false;
  mesh.renderOrder = 9;
  mesh.visible = false;
  mesh.layers.set(1);
  valley.scene.add(mesh);
  return {
    mesh,
    strong,
    heart,
    /**
     * at: when each of them got light. near: places of the lanterns close by. All are on their way after `seconds`.
     * Gives a function: what the clock of the lanterns has to show at t, so that each goes out as its light leaves.
     */
    begin(at, near, seconds, long) {
      const order = Array.from(at).map((t, i) => [t, i]).filter(([t]) => t < Infinity).sort((a, b) => b[0] - a[0]);
      const leaves = new Float32Array(people.length).fill(1e6);
      order.forEach(([, i], rank) => (leaves[i] = (rank / order.length) * seconds * 0.92));
      for (let i = 0; i < many; i++) {
        const one = people[i];
        const p = near[i - people.length];
        const isThere = one ? at[i] < Infinity : Boolean(p);
        from.setXYZ(i, one?.x ?? p?.x ?? 0, one ? one.y + 1.25 : p?.y ?? 0, one?.z ?? p?.z ?? 0);
        own.setXYZ(i, !isThere ? 1e6 : one ? leaves[i] : seconds * (0.86 + (i - people.length) * 0.016), long * (0.8 + Math.random() * 0.4), Math.random());
      }
      own.setXYZ(many - 1, 0, 1, 2);
      from.needsUpdate = own.needsUpdate = true;
      mesh.visible = true;
      return (t) => order[Math.min(order.length - 1, Math.floor((t / (seconds * 0.92)) * order.length))]?.[0] - 0.001;
    },
    step(time, W, H, x, y) {
      clock.value = time;
      wide.value = W / H;
      goal.value.set((x / W) * 2 - 1, 1 - (y / H) * 2);
    },
  };
}
