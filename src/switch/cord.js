// The pull cord: a rope that really hangs, a turned wooden bead, and a click when it is pulled far enough. It lives in the space of the camera.
import { follow, isCalm } from "../../shared/together/film.js";
import { paint, THREE } from "../../shared/together/valley.js";

const MANY = 26;
const SIDES = 10;
const DEEP = 2.2;
/** How far the rope gives before it clicks, and how far it goes at all. */
const CLICK = 0.17;
const MOST = 0.3;

export function createCord({ onClick, onCreak = () => {} }) {
  const group = new THREE.Group();
  group.matrixAutoUpdate = false;
  const light = { value: new THREE.Vector3() };
  const skin = {
    uniforms: { key: light },
    head: "attribute vec2 way; uniform vec3 key; varying vec3 up; varying vec2 on;",
  };
  const SHINE = `vec3 shine(vec3 k, vec3 n, float gloss){
      vec3 to = normalize(cameraPosition - at); vec3 side = normalize(cross(vec3(0., 1., 0.), to)); if (dot(n, to) < 0.) n = reflect(n, to);
      vec3 c = k * (lit(at, n, 1.) * 1.1 + key * (.12 + max(dot(n, normalize(to * .55 - side * .75 + vec3(0., .5, 0.))), 0.)));
      vec3 v = normalize(lampAt - at); float edge = pow(1. - max(dot(n, to), 0.), 2.5);
      c += k * (LAMP * lamp * 1.5 + glow * .35 + key * .5) * edge; vec3 r = reflect(-to, n);
      c += gloss * (LAMP * lamp * (pow(max(dot(r, v), 0.), 40.) * 2.2) + key * pow(max(dot(r, normalize(to * .4 - side * .75 + vec3(0., .6, 0.))), 0.), 60.) * 1.3 + air(r) * .10 * (.2 + edge));
      return c; }`;

  const rope = new THREE.BufferGeometry();
  const position = new THREE.BufferAttribute(new Float32Array(MANY * SIDES * 3), 3);
  const normal = new THREE.BufferAttribute(new Float32Array(MANY * SIDES * 3), 3);
  const way = new THREE.BufferAttribute(new Float32Array(MANY * SIDES * 2), 2);
  rope.setAttribute("position", position);
  rope.setAttribute("normal", normal);
  rope.setAttribute("way", way);
  {
    const index = [];
    for (let i = 1; i < MANY; i++) for (let k = 0; k < SIDES; k++) {
      const [a, b] = [(i - 1) * SIDES + k, (i - 1) * SIDES + ((k + 1) % SIDES)];
      index.push(a, a + SIDES, b, b, a + SIDES, b + SIDES);
    }
    rope.setIndex(index);
  }
  const strand = new THREE.Mesh(rope, paint({
    ...skin,
    vertex: "void main(){ at = (modelMatrix * vec4(position, 1.)).xyz; up = mat3(modelMatrix) * normal; on = way; gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }",
    fragment: `${SHINE}
    void main(){ vec3 n = normalize(up); vec3 to = normalize(cameraPosition - at); vec3 along = normalize(cross(cross(vec3(0., 1., 0.), to), to));
      // Three threads that wind around each other. The angle comes from the picture, so there is no seam.
      vec3 side = normalize(cross(vec3(0., 1., 0.), to)); float x = clamp(dot(n, side), -1., 1.); float a = asin(x) / 3.14159;
      float t = fract(on.x * 21. + a * 1.5); float bulge = sin(t * 3.14159); vec3 m = normalize(n + (vec3(0., 1., 0.) - side * .6) * (t - .5) * 1.5);
      float hair = texture2D(noise, vec2(on.x * 9. + a * 1.6, (t + a) * 1.7)).r; float fine = texture2D(noise, vec2(on.x * 31. + a * 3., t * 3.)).g;
      vec3 k = mix(vec3(.30, .19, .10), vec3(.70, .54, .34), hair * .7 + fine * .3) * (.20 + .80 * pow(bulge, .55));
      gl_FragColor = vec4(shine(k, m, .02), 1.); }`,
  }));

  // The bead, turned from olive wood, with a ring burnt into it
  const outline = [[0.02, 0.118], [0.03, 0.128], [0.043, 0.128], [0.052, 0.12]];
  for (let i = 1; i < 30; i++) {
    const a = 0.34 + (i / 30) * (Math.PI - 0.68);
    const groove = 0.0045 * (Math.exp(-(((i - 11) / 0.7) ** 2)) + Math.exp(-(((i - 13) / 0.7) ** 2)));
    outline.push([Math.sin(a) * 0.118 - groove, Math.cos(a) * 0.126]);
  }
  outline.push([0.044, -0.12], [0.034, -0.126], [0.014, -0.122]);
  const turned = new THREE.LatheGeometry(outline.map(([r, y]) => new THREE.Vector2(r, y)), 56);
  turned.setAttribute("way", new THREE.BufferAttribute(new Float32Array(turned.attributes.position.count * 2), 2));
  turned.attributes.position.array.forEach((_, i, all) => {
    if (i % 3 === 0) turned.attributes.way.setXY(i / 3, all[i], all[i + 1]);
  });
  turned.setAttribute("raw", turned.attributes.position);
  const bead = new THREE.Mesh(turned, paint({
    ...skin,
    head: `${skin.head} attribute vec3 raw; varying vec3 own;`,
    vertex: "void main(){ at = (modelMatrix * vec4(position, 1.)).xyz; up = mat3(modelMatrix) * normal; own = raw; on = way; gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }",
    fragment: `${SHINE}
    void main(){ vec3 n = normalize(up); if (dot(n, cameraPosition - at) < 0.) n = -n; vec3 q = own * 8.;
      // Year rings of a branch, cut across
      float bend = texture2D(noise, q.xy * .10 + .2).r * .8 + texture2D(noise, q.zy * .16).g * .5; float r = length(vec2(q.x * .55 + .5, q.z + .25) + bend * .55) * 5.2 + q.y * .5;
      float ring_ = pow(.5 + .5 * sin(r * 2.7), 2.2); float pore = texture2D(noise, vec2(atan(q.x, q.z) * 1.1, q.y * .35)).b; float fibre = texture2D(noise, vec2(q.x * 1.9 + q.z * 1.2, q.y * .12)).a;
      vec3 k = mix(vec3(.62, .34, .135), vec3(.25, .105, .036), ring_ * .75 + fibre * .25) * (.78 + .4 * pore);
      k = mix(k, vec3(.045, .022, .012), smoothstep(.0035, .0010, abs(own.y - .0135)) + smoothstep(.0035, .0010, abs(own.y - .0415)));
      k = mix(k, vec3(.02, .012, .008), smoothstep(.040, .024, length(own.xz)));
      gl_FragColor = vec4(shine(k, normalize(n + (fibre - .5) * .08), .55), 1.); }`,
  }));

  // What sticks out below the knot
  const tassel = new THREE.BufferGeometry();
  {
    const [p, n, w] = [[], [], []];
    for (let i = 0; i < 90; i++) {
      const a = i * 2.4;
      const r = 0.004 + 0.012 * Math.sqrt((i % 30) / 30);
      const out = 1 + ((i * 37) % 10) / 9;
      const long = 0.055 + ((i * 53) % 17) / 340;
      const [x, z] = [Math.cos(a) * r, Math.sin(a) * r];
      for (const [px, py, pz] of [[x - 0.0016, 0, z], [x + 0.0016, 0, z], [x * out * 1.7, -long, z * out * 1.7]]) {
        p.push(px, py, pz);
        n.push(Math.cos(a), 0.1, Math.sin(a));
        w.push(i * 0.13 - py * 3, 0);
      }
    }
    tassel.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    tassel.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3));
    tassel.setAttribute("way", new THREE.Float32BufferAttribute(w, 2));
  }
  const fringe = new THREE.Mesh(tassel, strand.material);
  const knotShape = new THREE.TorusKnotGeometry(0.013, 0.0105, 60, 8, 2, 3);
  knotShape.setAttribute("way", new THREE.BufferAttribute(knotShape.attributes.uv.array.map((v) => v * 0.5), 2));
  const knot = new THREE.Mesh(knotShape, strand.material);
  for (const part of [strand, bead, fringe, knot]) {
    part.frustumCulled = false;
    part.layers.set(1);
    group.add(part);
  }

  const points = Array.from({ length: MANY }, () => ({ x: 0, y: 0, z: 0, ox: 0, oy: 0, oz: 0 }));
  let anchor = { x: 0.4, y: 1.1 };
  let long = 1.2;
  let raised = 1;
  let wanted = 1;
  let held;
  let isArmed = true;
  let isCut = false;
  let size = 1;
  let time = 0;
  let creaked = 0;
  let stretch = 0;
  let turn = 0;
  const place = () => ({ x: anchor.x, y: anchor.y + raised * 1.6 });
  function lay() {
    const top = place();
    points.forEach((p, i) => {
      p.x = p.ox = top.x;
      p.y = p.oy = top.y - (long * i) / (MANY - 1);
      p.z = p.oz = 0;
    });
  }

  const cord = {
    group,
    light: light.value,
    get isUp() {
      return raised > 0.6;
    },
    get isHeld() {
      return Boolean(held);
    },
    /** W and H of the window: where it hangs. */
    fit(W, H) {
      const half = Math.tan((19 * Math.PI) / 180) * DEEP;
      const isTall = W < H * 0.95;
      size = isTall ? 0.78 : 1;
      anchor = { x: (W / H) * half * (isTall ? 0.42 : 0.36), y: half * 1.3 };
      const was = long;
      long = anchor.y + half * (isTall ? 0.0 : 0.1);
      if (was !== long) lay();
    },
    /** Lets it hang into the picture, or draws it up and out. */
    show(isShown) {
      wanted = isShown ? 0 : 1;
      if (isShown && isCut) {
        isCut = false;
        raised = 1;
        lay();
      }
    },
    now(isShown) {
      cord.show(isShown);
      raised = wanted;
      lay();
    },
    /** Where the bead is, in pixels. */
    where(camera, W, H) {
      const p = points.at(-1);
      const half = Math.tan((19 * Math.PI) / 180) * DEEP;
      const all = H / 2 / half;
      return { x: W / 2 + p.x * all, y: H / 2 - p.y * all, size: 0.125 * size * all };
    },
    /** The hand is at this place in pixels, or it lets go. */
    grab(at, W, H) {
      if (!at) {
        held = undefined;
        isArmed = true;
        return;
      }
      const half = Math.tan((19 * Math.PI) / 180) * DEEP;
      held = { x: ((at.x - W / 2) / (H / 2)) * half, y: (-(at.y - H / 2) / (H / 2)) * half };
    },
    /** Pulls by itself. The promise is kept at the click. */
    async pull(film) {
      const p = points.at(-1);
      const [x, y] = [p.x, place().y - long];
      await film.during(0.62, (k) => (held = { x: x + 0.012 * k, y: y - 0.02 - 0.34 * k * k }));
      await film.wait(0.08);
      held = undefined;
      isArmed = true;
    },
    /** The rope comes off its hook. */
    cut() {
      isCut = true;
      held = undefined;
      points.forEach((q, i) => (q.ox = q.x + 0.0016 * Math.sin(i * 0.7)));
    },
    nudge(x) {
      points.forEach((q, i) => (q.ox = q.x - (x * i) / MANY));
    },
    step(dt, camera) {
      time += dt;
      raised = follow(raised, wanted, dt, wanted ? 1.4 : 2.1);
      const top = place();
      const part = long / (MANY - 1);
      const many = Math.max(1, Math.round(dt / 0.008));
      const h = dt / many;
      let pulled = 0;
      for (let n = 0; n < many && dt > 0; n++) {
        const wind = isCalm ? 0 : Math.sin(time * 0.9) * 0.11 + Math.sin(time * 2.3 + 1) * 0.05;
        points.forEach((p, i) => {
          const k = i / (MANY - 1);
          const heavy = i === MANY - 1 ? 1 : 0.35;
          const slow = Math.exp(-h * (i === MANY - 1 ? 0.55 : 1.6));
          // A tired spring draws it up again: it does not shoot out of the picture.
          const [vx, vy, vz] = [(p.x - p.ox) * slow, Math.min((p.y - p.oy) * slow, 1.1 * h), (p.z - p.oz) * slow];
          [p.ox, p.oy, p.oz] = [p.x, p.y, p.z];
          p.x += vx + wind * k * heavy * h * h * 1.2;
          p.y += vy - 6.4 * h * h;
          p.z += vz + Math.sin(time * 0.7 + 2) * 0.05 * k * h * h - p.z * h * h * 3;
        });
        const last = points.at(-1);
        let give = 0;
        if (held && !isCut) {
          let [dx, dy] = [held.x - top.x, held.y - top.y];
          const far = Math.hypot(dx, dy) || 1;
          // The further one pulls the harder it gets.
          give = far > long ? MOST * (1 - Math.exp(-(far - long) / MOST)) : 0;
          const reach = Math.min(far, long + give);
          [dx, dy] = [(dx / far) * reach, (dy / far) * reach];
          last.x = follow(last.x, top.x + dx, h, 34);
          last.y = follow(last.y, top.y + dy, h, 34);
          pulled = Math.max(0, Math.hypot(last.x - top.x, last.y - top.y) - long);
        }
        stretch = Math.max(pulled, stretch * Math.exp(-h * 6));
        const now = part + stretch / (MANY - 1);
        for (let r = 0; r < 14; r++) {
          if (!isCut) [points[0].x, points[0].y, points[0].z] = [top.x, top.y, 0];
          for (let i = 1; i < MANY; i++) {
            const [a, b] = [points[i - 1], points[i]];
            const [dx, dy, dz] = [b.x - a.x, b.y - a.y, b.z - a.z];
            const d = Math.hypot(dx, dy, dz) || 1e-6;
            const off = (d - now) / d;
            const wa = i === 1 && !isCut ? 0 : i === MANY - 1 ? 0.94 : 0.5;
            const wb = i === MANY - 1 ? (held ? 0 : 0.06) : 1 - wa;
            a.x += dx * off * wa;
            a.y += dy * off * wa;
            a.z += dz * off * wa;
            b.x -= dx * off * wb;
            b.y -= dy * off * wb;
            b.z -= dz * off * wb;
          }
        }
      }
      if (pulled > creaked + 0.035) onCreak(pulled / CLICK);
      creaked = Math.max(pulled, creaked - dt * 0.3);
      if (pulled > CLICK && isArmed && !isCut) {
        isArmed = false;
        onClick();
      }

      const [t, u, w, q] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
      let s = 0;
      const thick = 0.0125 * size;
      points.forEach((p, i) => {
        const [a, b] = [points[Math.max(0, i - 1)], points[Math.min(MANY - 1, i + 1)]];
        t.set(b.x - a.x, b.y - a.y, b.z - a.z).normalize();
        u.set(0, 0, 1).cross(t).normalize();
        w.crossVectors(t, u);
        if (i) s += Math.hypot(p.x - points[i - 1].x, p.y - points[i - 1].y);
        for (let k = 0; k < SIDES; k++) {
          const angle = (k / SIDES) * Math.PI * 2;
          q.copy(u).multiplyScalar(Math.cos(angle)).addScaledVector(w, Math.sin(angle));
          normal.setXYZ(i * SIDES + k, q.x, q.y, q.z);
          position.setXYZ(i * SIDES + k, p.x + q.x * thick, p.y + q.y * thick, p.z + q.z * thick);
          way.setXY(i * SIDES + k, s / size, angle);
        }
      });
      position.needsUpdate = normal.needsUpdate = way.needsUpdate = true;
      const [p, before] = [points.at(-1), points.at(-4)];
      const lean = Math.atan2(p.x - before.x, before.y - p.y);
      turn += (p.x - p.ox) * 2.5 + Math.sin(time * 0.31) * dt * 0.1;
      bead.position.set(p.x, p.y, p.z);
      bead.rotation.set(0, 0, lean);
      bead.rotateY(turn);
      bead.scale.setScalar(size);
      const under = 0.135 * size;
      knot.position.set(p.x + Math.sin(lean) * under, p.y - Math.cos(lean) * under, p.z);
      fringe.position.set(p.x + Math.sin(lean) * (under + 0.01), p.y - Math.cos(lean) * (under + 0.01), p.z);
      knot.rotation.set(0, turn, lean);
      fringe.rotation.set(0, turn, lean * 0.6);
      knot.scale.setScalar(size);
      fringe.scale.setScalar(size);
      // The same size in the picture, however wide the camera looks
      const wide = Math.tan((camera.fov * Math.PI) / 360) / Math.tan((19 * Math.PI) / 180);
      group.visible = raised < 0.97 || !isCut;
      group.matrix.copy(camera.matrixWorld).multiply(new THREE.Matrix4().makeTranslation(0, 0, -DEEP)).multiply(new THREE.Matrix4().makeScale(wide, wide, 1));
      group.matrixWorldNeedsUpdate = true;
    },
  };
  lay();
  return cord;
}
