// The ones who are seen from close by: five on the hill, a few more behind them, one in a boat.
import { createCrowd, createPerson } from "../../shared/together/people.js";
import { clamp, follow } from "../../shared/together/film.js";
import { join, meadowAt, paint, people, seatAt, THREE, tube, WALL } from "../../shared/together/valley.js";

const v = new THREE.Vector3();
export function makeCast(valley, isTall) {
  const layer = (object) => object.traverse((one) => one.layers.set(1));
  const add = (options, x, z, turn, y = meadowAt(x, z)) => {
    const one = createPerson({ detail: 1.3, ...options });
    one.group.position.set(x, y, z);
    one.group.rotation.y = turn;
    valley.scene.add(one.group);
    one.lantern.visible = false;
    one.lantern.light = 0;
    one.lit = 0;
    one.wanted = 0;
    return one;
  };
  const seat = seatAt(isTall ? 0.985 : 0.87);
  const cast = {
    nora: add({ who: "nora" }, seat.x, seat.z, Math.PI, meadowAt(seat.x, seat.z)),
    amara: add({ who: "amara" }, isTall ? 21.0 : 13.6, isTall ? 663.4 : 664.6, Math.PI * (isTall ? 0.96 : 0.86)),
    jonas: add({ who: "jonas" }, 25.6, 661.6, Math.PI * 1.1),
    ida: add({ who: "ida" }, 27.6, 662.4, Math.PI * 1.05),
    child: add({ seed: 12, child: true }, 17.6, 661.2, Math.PI * 0.9),
  };
  cast.nora.pose("sit", 1, { seat: WALL.high, seconds: 0.01 });
  cast.amara.pose("sing", 1, { seconds: 0.01 });
  const all = Object.values(cast);
  for (const one of all) layer(one.group);

  // Four more who come along the wall when it is dark, one of them small and sitting on it. They hand the light on towards the path.
  const row = [
    add({ who: "elif" }, 16.7, 665.3, -0.9),
    add({ seed: 31 }, 14.5, 665.7, 1.2),
    add({ seed: 47, child: true }, 12.5, 664.7, 0.4),
    add({ seed: 58 }, 10.3, 665.9, 1.0),
  ];
  for (const one of row) {
    layer(one.group);
    one.group.visible = false;
  }

  // The next ones along the path, with real bodies too
  const near = people.map((one, i) => ({ ...one, i, d: Math.hypot(one.x - 20, one.z - 662) })).filter((one) => one.d < 120).sort((a, b) => a.d - b.d).slice(0, 46);
  const crowd = createCrowd({ count: near.length, seed: 5, light: 0 });
  near.forEach((one, i) => crowd.set(i, { x: one.x, y: one.z > 640 && Math.abs(one.x - 20) < 34 ? meadowAt(one.x, one.z) : one.y, z: one.z, turn: Math.PI + Math.sin(one.i * 7) * 1.2, walk: 0, light: 0 }));
  // They look at the one who will get it from them.
  near.forEach((one, i) => {
    const next = near[Math.min(near.length - 1, i + 1)];
    if (i < near.length - 1) crowd.set(i, { turn: Math.atan2(next.x - one.x, next.z - one.z) + (i % 2 ? 0.5 : 0.1) });
  });
  layer(crowd.group);
  valley.scene.add(crowd.group);
  const far = valley.parts.crowd.geometry.attributes.spot;
  for (const { i } of near) far.setY(i, -999);
  far.needsUpdate = true;

  // A rowing boat with a lantern on its bow
  const boat = new THREE.Group();
  {
    const [LONG, rows] = [2.7, []];
    for (let i = 0; i <= 20; i++) {
      const t = (i / 20) * 2 - 1;
      const wide = 0.72 * (1 - Math.abs(t) ** 2.6) ** 0.7 + 0.02;
      const rise = 0.46 + 0.34 * t * t * (t < 0 ? 1.4 : 1);
      rows.push(Array.from({ length: 9 }, (_, k) => {
        const a = (k / 8) * 2 - 1;
        return [Math.sign(a) * wide * Math.abs(a) ** 0.6, -0.18 + 0.24 * t * t + (rise + 0.18 - 0.24 * t * t) * Math.abs(a) ** 2, t * LONG];
      }));
    }
    const [position, index] = [rows.flat(2), []];
    for (let i = 0; i < 20; i++) for (let k = 0; k < 8; k++) index.push(i * 9 + k, i * 9 + k + 9, i * 9 + k + 1, i * 9 + k + 1, i * 9 + k + 9, i * 9 + k + 10);
    const hull = new THREE.BufferGeometry();
    hull.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
    hull.setIndex(index);
    hull.computeVertexNormals();
    const bench = new THREE.BoxGeometry(1.2, 0.05, 0.28).translate(0, 0.2, 0.3);
    const rail = [0, 8].map((k) => tube(rows.map((row) => row[k]), 0.035, 0.035, 5));
    const post = tube([[0, 0.5, -2.35], [0, 1.35, -2.5]], 0.03, 0.025, 5);
    const wood = paint({
      head: "varying vec3 up;",
      vertex: "void main(){ at = (modelMatrix * vec4(position, 1.)).xyz; up = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }",
      fragment: "void main(){ if (mirrored > .5 && at.y < 0.) discard; vec3 n = normalize(up); if (dot(n, cameraPosition - at) < 0.) n = -n; vec3 k = mix(vec3(.10, .055, .03), vec3(.26, .15, .08), texture2D(noise, at.xy * .8).r); gl_FragColor = vec4(k * lit(at, n, 1.), 1.); }",
    });
    // Planks that lie over each other, the uppermost painted
    hull.setAttribute("strake", new THREE.Float32BufferAttribute(rows.flatMap((row) => row.map((_, k) => Math.abs((k / 8) * 2 - 1))), 1));
    const planks = paint({
      head: "attribute float strake; varying vec3 up; varying vec2 on;",
      vertex: "void main(){ at = (modelMatrix * vec4(position, 1.)).xyz; up = mat3(modelMatrix) * normal; on = vec2(strake, position.z); gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }",
      fragment: `void main(){ if (mirrored > .5 && at.y < 0.) discard; vec3 n = normalize(up); if (dot(n, cameraPosition - at) < 0.) n = -n;
        float s = on.x * on.x * 6.; float f = fract(s); n = normalize(n - vec3(0., (f - .5) * .55, 0.)); float grain = texture2D(noise, vec2(on.y * .10, s * .37)).r * .6 + texture2D(noise, vec2(on.y * .5, s * 1.9)).g * .4;
        vec3 k = mix(vec3(.095, .050, .026), vec3(.27, .155, .080), grain); if (s > 5.) k = mix(vec3(.045, .15, .17), vec3(.08, .22, .24), grain); if (abs(s - 5.) < .10) k = vec3(.55, .47, .33);
        k *= mix(.30, 1., smoothstep(.0, .14, f)) * smoothstep(-.35, .12, at.y + .15); gl_FragColor = vec4(k * lit(at, n, 1.), 1.); }`,
    });
    boat.add(new THREE.Mesh(hull, planks), new THREE.Mesh(join(bench, ...rail, post), wood));
    const oars = [-1, 1].map((s) => {
      const oar = new THREE.Mesh(join(tube([[-s * 0.42, 0.05, 0], [s * 2.1, -0.55, 0]], 0.028, 0.024, 5), new THREE.BoxGeometry(0.62, 0.02, 0.17).translate(s * 2.3, -0.6, 0)), wood);
      oar.position.set(s * 0.7, 0.54, 0.72);
      boat.add(oar);
      return oar;
    });
    boat.userData.oars = oars;
    const rower = createPerson({ who: "tomas", detail: 1, props: false });
    rower.group.position.set(0, -0.12, 0.34);
    rower.pose("sit", 1, { seat: 0.34, seconds: 0.01 });
    rower.hold(new THREE.Group(), "both");
    boat.add(rower.group);
    boat.userData.rower = rower;
  }
  boat.visible = false;
  valley.scene.add(boat);

  // Flames: the lantern glass is bright, and around it lies a glow. Also the one under the hand and the one on the boat.
  const each = [...all, ...row];
  const MANY = each.length + 2;
  const spots = new THREE.BufferAttribute(new Float32Array(MANY * 3), 3);
  const power = new THREE.BufferAttribute(new Float32Array(MANY * 2), 2);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", spots);
  g.setAttribute("power", power);
  const flames = new THREE.Points(g, paint({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { size: valley.points.size },
    head: "attribute vec2 power; uniform float size; varying float hot;",
    vertex: `void main(){ at = position; vec4 q = viewMatrix * vec4(at, 1.); hot = power.x * (1. + .10 * sin(time * 9. + position.x * 7.) + .07 * sin(time * 17.3 + position.z * 5.)); gl_Position = projectionMatrix * q; gl_Position.z -= .02 * gl_Position.w / max(-q.z, 1.);
      gl_PointSize = clamp(size * projectionMatrix[1][1] * power.y / -q.z, 5. * size / 800., 460.); if (hot < .003) gl_Position = vec4(9., 9., 9., 1.); }`,
    fragment: `void main(){ vec2 p = gl_PointCoord * 2. - 1.; float r = dot(p, p); if (r > 1.) discard; float core = exp(-r * 160.), halo = pow(1. - sqrt(r), 3.);
      gl_FragColor = vec4((vec3(1., .74, .38) * core * 1.5 + FLAME * halo * .15) * hot, 1.); }`,
  }));
  flames.frustumCulled = false;
  flames.renderOrder = 6;
  valley.scene.add(flames);

  return {
    ...cast,
    all,
    row,
    each,
    near,
    crowd,
    boat,
    /** The flame that hangs on the hand. */
    spark: { at: new THREE.Vector3(), light: 0, wanted: 0 },
    /** Gives light to one of them. */
    light(one) {
      one.wanted = 1;
      one.lantern.visible = true;
    },
    take() {
      for (const one of row) one.group.visible = true;
      for (const one of each) one.lantern.visible = true;
    },
    step(dt, breath) {
      const shine = [];
      each.forEach((one, i) => {
        if (!one.group.visible) return power.setXY(i, 0, 1);
        one.lit = follow(one.lit, one.wanted, dt, one.wanted ? 5 : 20);
        one.lantern.light = one.lit;
        one.update(dt);
        one.lantern.position(v);
        spots.setXYZ(i, v.x, v.y, v.z);
        power.setXY(i, one.lit * (1 + breath * 0.8), 1.15);
        shine.push([v.x, v.y, v.z, one.lit * 0.9 * (1 + 0.05 * Math.sin(valley.world.time.value * 9 + i * 3))]);
      });
      const { spark } = this;
      spark.light = follow(spark.light, spark.wanted, dt, 9);
      const [a, b] = [each.length, each.length + 1];
      spots.setXYZ(a, spark.at.x, spark.at.y, spark.at.z);
      power.setXY(a, spark.light, 0.8);
      shine.push([spark.at.x, spark.at.y, spark.at.z, spark.light * 0.6]);
      if (boat.visible) {
        boat.userData.rower.update(dt);
        boat.updateMatrixWorld();
        v.set(0, 1.3, -2.5).applyMatrix4(boat.matrixWorld);
        spots.setXYZ(b, v.x, v.y, v.z);
        // The lantern on the bow shines on the one who rows
        const { lampLight, lampAt } = boat.userData.rower.material.userData.dress;
        lampLight.value = (boat.userData.light ?? 0) * 1.7;
        lampAt.value.set(1.1, 1.35, 1.3).applyMatrix4(boat.matrixWorld);
        shine.push([v.x, v.y, v.z, (boat.userData.light ?? 0) * 3]);
      }
      power.setXY(b, boat.visible ? (boat.userData.light ?? 0) * 1.3 : 0, 1.9);
      // The ground knows eight lights: those that burn closest to the eye.
      const eye = valley.camera.position;
      const far = ([x, y, z, w]) => (w > 0.001 ? (x - eye.x) ** 2 + (y - eye.y) ** 2 + (z - eye.z) ** 2 : 1e12);
      shine.sort((p, q) => far(p) - far(q));
      for (let i = 0; i < 8; i++) valley.near(i, ...(shine[i] ?? [0, 0, 0, 0]));
      spots.needsUpdate = power.needsUpdate = true;
      const { now, spread } = valley;
      near.forEach(({ i }, k) => crowd.set(k, { light: clamp((now - spread.at[i]) * 2), lift: Math.max(clamp(breath), 0.75 * clamp((now - spread.at[i] - 0.2) * 2) * clamp((spread.at[i] + 2.2 - now) * 0.9)) }));
      crowd.update(dt);
    },
  };
}
