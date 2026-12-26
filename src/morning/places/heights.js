// The heights, twice. Below: huts in the snow, a payment that jumps from hut to hut (The Flash Runs Back) and an envelope that tells nobody anything
// (Which One Was Hers?). A few steps on: a page of a schoolbook that tears open, and behind it stands a mountain (Reach In).
import { pause } from "../slowly.js";
import { heightAt, paint, randomOf, THREE } from "../../../shared/together/valley.js";
import { ball, box, lump, piece, plot, SHINY, stick, thing, WOOD } from "../kit.js";
import { makeBolt } from "./bolt.js";
import { folk } from "./common.js";
import { makePage } from "./page.js";

const EYE = [563, 0, -1274];
const SNOW = "#ccd4e4";

function cabin() {
  const all = [];
  const [W, D, H] = [6.4, 5, 2.75];
  for (let i = 0; i < 9; i++) {
    const y = 0.17 + i * 0.32;
    const tint = ["#5a3a26", "#6a452c", "#4f3322"][i % 3];
    for (const s of [-1, 1]) all.push(stick([-W / 2 - 0.35, y, (s * D) / 2], [W / 2 + 0.35, y, (s * D) / 2], 0.175, tint, { sides: 9 }), stick([(s * W) / 2, y + 0.16, -D / 2 - 0.35], [(s * W) / 2, y + 0.16, D / 2 + 0.35], 0.175, tint, { sides: 9 }));
  }
  const gable = new THREE.CylinderGeometry(1, 1, W, 3, 1).rotateZ(Math.PI / 2).rotateX(Math.PI / 6);
  all.push(piece(gable, "#4b3020", { at: [0, H + 0.72, 0], size: [0.99, 1.45, 2.85], kind: WOOD }));
  for (const s of [-1, 1]) {
    all.push(piece(box(W + 1.3, 0.13, 3.6), "#3d281b", { at: [0, H + 1.27, s * 1.5], turn: [s * 0.72, 0, 0], kind: WOOD }));
    // The snow on it, thick and round at the edge
    const g = new THREE.BoxGeometry(W + 1.4, 0.46, 3.65, 24, 4, 14);
    const at = g.attributes.position;
    for (let i = 0; i < at.count; i++) {
      const [x, y, z] = [at.getX(i), at.getY(i), at.getZ(i)];
      const edge = Math.max(Math.abs(x) / ((W + 1.4) / 2), Math.abs(z) / 1.83);
      const soft = edge > 0.86 ? (edge - 0.86) / 0.14 : 0;
      at.setXYZ(i, x * (1 - 0.012 * soft * (y > 0 ? 2 : 1)), y > 0 ? y * (1 - soft * 0.55) + Math.sin(x * 1.7) * 0.035 + Math.sin(z * 2.1 + x) * 0.03 : y - (z * s > 1.5 ? 0.05 + 0.06 * Math.sin(x * 2.3) : 0), z);
    }
    g.computeVertexNormals();
    all.push(piece(g, SNOW, { at: [0, H + 1.5, s * 1.56], turn: [s * 0.72, 0, 0] }));
  }
  all.push(piece(box(0.8, 1.8, 0.8), "#6e6762", { at: [1.7, H + 2.5, -0.6] }), piece(lump(0.52, 0.12, 4, 2, 0.4), SNOW, { at: [1.7, H + 3.45, -0.6] }));
  // Window, door, a bench with wood
  const front = D / 2 + 0.2;
  all.push(piece(box(1.35, 1.05, 0.08), "#ffb457", { at: [-1.35, 1.65, front], glow: 1.9 }), ...[-0.7, 0, 0.7].map((x) => piece(box(0.09, 1.2, 0.14), "#e8dcc6", { at: [-1.35 + x, 1.65, front + 0.03] })), ...[-0.56, 0, 0.56].map((y) => piece(box(1.5, 0.09, 0.14), "#e8dcc6", { at: [-1.35, 1.65 + y, front + 0.03] })));
  all.push(...[-1, 1].map((s) => piece(box(0.5, 1.2, 0.06), "#a5342b", { at: [-1.35 + s * 1.02, 1.65, front + 0.05] })), piece(box(1.6, 0.14, 0.24), SNOW, { at: [-1.35, 1.05, front + 0.12] }));
  all.push(piece(box(1.05, 2.05, 0.1), "#7a2f28", { at: [1.35, 1.05, front], kind: WOOD }), piece(ball(0.05, 1), "#e6b14c", { at: [1.7, 1.05, front + 0.08], kind: SHINY }));
  const random = randomOf(4);
  for (let i = 0; i < 26; i++) all.push(stick([-W / 2 - 0.62, 0.15 + Math.floor(i / 7) * 0.22, -1.6 + (i % 7) * 0.24], [-W / 2 - 1.25, 0.15 + Math.floor(i / 7) * 0.22, -1.6 + (i % 7) * 0.24], 0.1 + random() * 0.015, ["#b78a58", "#a37548", "#8a6038"][i % 3]));
  return all;
}

/** The letter: cream paper with a red seal. */
const letter = () => {
  const flap = new THREE.BufferGeometry();
  flap.setAttribute("position", new THREE.Float32BufferAttribute([-0.21, 0.145, 0.013, 0, -0.03, 0.017, 0.21, 0.145, 0.013], 3));
  return [
    piece(box(0.42, 0.29, 0.02), "#f3e6c9"),
    piece(flap, "#e6d3ac"),
    stick([-0.21, 0.145, 0.014], [0, -0.03, 0.019], 0.0035, "#bda67c"), stick([0.21, 0.145, 0.014], [0, -0.03, 0.019], 0.0035, "#bda67c"),
    piece(lump(0.052, 0.12, 6, 2, 1), "#b3211f", { at: [0, -0.02, 0.016], size: [1, 1, 0.42], kind: SHINY }),
    piece(new THREE.TorusGeometry(0.027, 0.005, 5, 18), "#7e1212", { at: [0, -0.02, 0.037], kind: SHINY }),
  ];
};

export async function makeHeights(valley, words) {
  const group = new THREE.Group();
  const ground = plot({ x: 552, z: -1288, wide: 52, deep: 46, cell: 0.55, kind: "snow", up: 0.55 });
  await pause(4);
  group.add(ground.group);
  const eyeY = ground.at(EYE[0], EYE[2]) + 1.75;
  const all = [];
  const put = (list, x, z, turn, up = 0) => {
    const y = ground.at(x, z) + up;
    for (const one of list) one.rotateY(turn).translate(x, y, z);
    all.push(...list);
    return y;
  };
  put(cabin(), 557.4, -1290.5, -0.02, -0.55);
  // More huts up the slope, each with somebody at home. A payment goes from one to the next.
  const roofs = [new THREE.Vector3(559.1, ground.at(557.4, -1290.5) + 6.1, -1291.1)];
  for (const [x, z, size, turn] of [[543.6, -1301, 0.8, 0.5], [529.4, -1297.5, 0.75, 0.9], [519, -1312, 0.9, 0.6]]) {
    const y = heightAt(x, z);
    const list = cabin();
    for (const one of list) one.scale(size, size, size).rotateY(turn).translate(x, y - 0.3, z);
    all.push(...list);
    roofs.push(new THREE.Vector3(x + 1.7 * size * Math.cos(turn), y + 6.2 * size, z - 1.7 * size * Math.sin(turn)));
  }
  const bolt = makeBolt(roofs);
  group.add(bolt.mesh);
  for (const [x, z, r] of [[554.2, -1287.8, 1.3], [560.7, -1288, 1.5], [561, -1292.6, 1.6], [557.6, -1287.6, 1.0], [554, -1291.4, 1.4]]) all.push(piece(lump(r, 0.12, x, 3, 0.42), SNOW, { at: [x, ground.at(x, z) - 0.12, z], size: [1.6, 1, 1.1] }));
  // The post box: a post, a small roof with snow, and the letter sticks out of it
  const [mx, mz] = [560.3, -1277.0];
  const my = put([stick([0, -0.4, 0], [0, 1.18, 0], 0.055, "#5c3d28"), piece(box(0.5, 0.3, 0.34), "#24506b", { at: [0, 1.3, 0], kind: WOOD }), piece(box(0.6, 0.05, 0.46), "#1c3d52", { at: [0, 1.48, 0], kind: WOOD }), piece(lump(0.33, 0.1, 9, 3, 0.36), SNOW, { at: [0, 1.52, 0], size: [1, 1, 0.8] })], mx, mz, 0.5);
  const mail = thing(letter());
  mail.position.set(mx - 0.1, my + 1.78, mz + 0.2);
  mail.rotation.set(-0.14, 0.72, 0.16);
  mail.scale.setScalar(1.35);
  group.add(mail);
  // A fence that goes down into the snow, small firs with snow on them
  for (let i = 0; i < 9; i++) {
    const [x, z] = [541 + i * 1.75, -1281.4 - i * 0.62];
    all.push(stick([x, ground.at(x, z) - 0.3, z], [x + 0.05, ground.at(x, z) + 0.85, z], 0.06, "#5d4230"), piece(lump(0.1, 0.1, i, 1, 0.7), SNOW, { at: [x + 0.05, ground.at(x, z) + 0.88, z] }));
    if (i) for (const h of [0.35, 0.66]) all.push(stick([x - 1.75, ground.at(x - 1.75, z + 0.62) + h, z + 0.62], [x, ground.at(x, z) + h, z], 0.035, "#6b4c36"));
  }
  const random = randomOf(23);
  for (const [x, z, h] of [[566.6, -1291, 7.5], [569, -1286, 5.2], [572.5, -1295, 9], [534, -1300, 7], [530.5, -1291, 5.5], [541.2, -1305.5, 8]]) {
    const y = ground.at(x, z) - 0.2;
    all.push(stick([x, y, z], [x, y + h * 0.3, z], h * 0.03, "#4a3222"));
    for (let i = 0; i < 7; i++) {
      const t = i / 7;
      const r = h * 0.24 * (1 - t) ** 0.85 + 0.12;
      const cone = (s) => new THREE.ConeGeometry(r * s, h * 0.24, 9, 1);
      const turn = [random() * 0.12 - 0.06, random() * 6, random() * 0.12 - 0.06];
      all.push(piece(cone(1), i % 2 ? "#1f4434" : "#1a3a2f", { at: [x, y + h * (0.2 + t * 0.74), z], turn }), piece(cone(0.9), SNOW, { at: [x, y + h * (0.2 + t * 0.74) + h * 0.026, z], turn }));
    }
  }
  await pause(4);
  group.add(thing(all));

  // The page, and those who stand before it
  const page = await makePage(ground, words);
  group.add(page.group);
  const at = (x, z) => [x, ground.at(x, z) + 0.02, z];
  const yuki = await folk(group, { who: "yuki" }, ...at(page.spot(1.75, 1.5).x, page.spot(1.75, 1.5).z), Math.PI + page.turn - 0.5);
  const small = [await folk(group, { seed: 12, child: true, colors: { coat: "#c8452f" } }, ...at(page.spot(-0.55, 0.62).x, page.spot(-0.55, 0.62).z), Math.PI + page.turn), await folk(group, { seed: 31, child: true, colors: { coat: "#e0a02e" } }, ...at(page.spot(-1.9, 1.5).x, page.spot(-1.9, 1.5).z), Math.PI + page.turn + 0.4)];
  yuki.pose("wave", 0.55, { seconds: 0.01 });
  const peak = new THREE.Vector3(-300, 1133, -2350);
  for (const one of small) one.pose("stand", 1, { seconds: 0.01 });

  // Climbers with lanterns on the mountain: always up, along the ridge
  const climb = [];
  {
    let [x, z] = [-20, -1880];
    for (let i = 0; i < 26; i++) {
      climb.push(new THREE.Vector3(x, heightAt(x, z) + 6, z));
      let best = [-1e9, 0];
      const to = Math.atan2(peak.z - z, peak.x - x);
      for (let a = -0.9; a <= 0.9; a += 0.15) {
        const h = heightAt(x + Math.cos(to + a) * 26, z + Math.sin(to + a) * 26) - Math.abs(a) * 9;
        if (h > best[0]) best = [h, to + a];
      }
      x += Math.cos(best[1]) * 21;
      z += Math.sin(best[1]) * 21;
    }
  }

  // The storm goes away over the ridge, violet, with rain under it. Its flash runs upwards, out of a small house.
  const storm = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), paint({
    transparent: true, depthWrite: false,
    uniforms: { flash: { value: 0 }, bolt: { value: 0 } },
    head: "varying vec2 uv_; uniform float flash, bolt;",
    vertex: "void main(){ uv_ = uv; vec4 w = modelMatrix * vec4(position, 1.); at = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
    fragment: `float way(float y){ return .52 + (texture2D(noise, vec2(y * .75, .13)).r - .5) * .34 + (texture2D(noise, vec2(y * 3.1, .7)).g - .5) * .07; }
    void main(){ vec2 p = uv_; vec2 q = vec2((p.x - .5) * 1.9, p.y); float a = texture2D(noise, q * .55 + vec2(time * .0012, 0.)).r * .6 + texture2D(noise, q * 1.4 + .3).g * .28 + texture2D(noise, q * 4.).b * .12;
      float dome = smoothstep(.0, .55, 1. - length(vec2(q.x * 1.12, (p.y - .60) * 2.0))); float cloud = smoothstep(.36, .62, a * .62 + dome * .75 - .10) * smoothstep(0., .12, dome);
      float rain = (1. - smoothstep(.30, .62, p.y)) * smoothstep(.02, .28, p.y) * (1. - smoothstep(.1, .55, abs(q.x + .06))) * (.55 + .45 * texture2D(noise, vec2(q.x * 7. + p.y * .8, p.y * .25 + time * .05)).g) * .55;
      float up_ = clamp((a - .42) * 3. + (p.y - .5) * 1.3, 0., 1.); vec3 c = mix(vec3(.055, .045, .13), vec3(.24, .20, .36), up_) * (.35 + skyUp.b * 3.) + sunIs * vec3(.30, .20, .24) * up_ * up_ * .35;
      float w = way(p.y), far = abs(p.x - w); float is = step(p.y, bolt) * step(.02, p.y); vec2 glow = vec2((p.x - w) * 3.2, (p.y - .55) * 2.6); float in_ = exp(-dot(glow, glow)); c += vec3(.62, .48, 1.5) * flash * (in_ * 2.6 * a + .12); float line = (exp(-far * 420.) * 9. + exp(-far * 46.) * .9) * is * flash;
      float alpha = max(cloud, rain * (1. - cloud)) * .93; c = c * alpha + vec3(.72, .62, 1.6) * line; gl_FragColor = vec4(c / max(alpha + min(line, 1.), .001), min(1., alpha + min(line, 1.))); }`,
  }));
  storm.renderOrder = 3;
  storm.frustumCulled = false;
  {
    // Seen from the eye it stands left of the mountain.
    const [bearing, far] = [-1.16, 2300];
    storm.position.set(EYE[0] + Math.sin(bearing) * far, 960, EYE[2] - Math.cos(bearing) * far);
    storm.scale.set(1500, 1300, 1);
    storm.lookAt(EYE[0], 960, EYE[2]);
    storm.layers.set(1);
  }
  group.add(storm);
  const flash = { t: 9 };

  const step = (dt, time, isCalm) => {
    flash.t += dt;
    const { t } = flash;
    // The light catches the cloud after the first roof. One rise and
    // one soft fall, so a change of exposure cannot add a second pulse.
    const rise = Math.min(1, t / (isCalm ? 1.1 : 0.55));
    const tail = Math.max(0, t - (isCalm ? 1.1 : 0.55));
    storm.material.uniforms.bolt.value = rise;
    storm.material.uniforms.flash.value = (isCalm ? 0.28 : 0.54) * rise * rise * (3 - 2 * rise) * Math.exp(-3.1 * tail * tail);
    bolt.step(dt, isCalm);
    mail.position.y = my + 1.78 + mail.userData.up * 0.34;
    mail.rotation.z = 0.16 * (1 - mail.userData.up) + Math.sin(time * 1.3) * 0.015;
    mail.scale.setScalar(1.35 + 0.5 * mail.userData.up);
  };
  mail.userData.up = 0;
  const eye = page.spot(0.35, 8.6);
  const far = page.spot(0.1, 10.4);
  const goal = page.spot(0, 0);
  const near = ground.at(eye.x, eye.z);
  return [{
    name: "huts", group, crowd: [],
    shots: [[EYE[0], eyeY, EYE[2], 545.4, eyeY + 1.9, -1297, 50], [562.0, eyeY + 0.2, -1270.6, 553, eyeY + 1.3, -1291, 66], [EYE[0], eyeY, EYE[2], 545.4, eyeY + 0.2, -1297, 50]],
    drift: [-0.4, 0.1, -0.3],
    sun: { az: 0.98, el: 0.075 },
    focus: { x: 545, z: -1290, y: 372, wide: 70, deep: 900 },
    mist: 0.6, tone: 1.72,
    persons: [],
    enter: () => (page.group.visible = false),
    /** Where the payment comes by, and the envelope. */
    hop: (v) => v.copy(roofs[1]).lerp(roofs[2], 0.35),
    letter: (v) => mail.getWorldPosition(v),
    /** The payment jumps from hut to hut. */
    strike() {
      flash.t = 0;
      bolt.go();
    },
    lift: (k) => (mail.userData.up = k),
    step: (dt, time, k, isCalm) => step(dt, time, isCalm),
  }, {
    name: "page", group, crowd: [], climb, page,
    shots: [[eye.x, near + 1.15, eye.z, goal.x, near + 2.75, goal.z, 48], [far.x, near + 1.2, far.z, goal.x, near + 2.5, goal.z, 58], [eye.x, near + 1.15, eye.z, goal.x, near + 2.1, goal.z, 50]],
    drift: [-0.25, 0.05, -0.3],
    sun: { az: 1.15, el: 0.2 },
    focus: { x: goal.x, z: goal.z, y: near + 2, wide: 30, deep: 900 },
    mist: 0.35, tone: 1.8, exposure: 0.9,
    persons: [yuki, ...small],
    enter() {
      page.group.visible = true;
      page.open(0);
      yuki.lookAt(small[0]);
      small[0].pose("stand", 1);
      small[0].lookAt(page.touch);
      small[1].lookAt(page.touch);
    },
    /** A finger on the word. */
    reach() {
      small[0].pose("reach", 1, { seconds: 0.45 });
      small[0].reachFor(page.touch);
    },
    marvel() {
      small[0].reachFor(null);
      small[0].pose("lift", 0.8, { seconds: 0.8 });
      for (const one of [yuki, ...small]) one.lookAt(page.middle);
    },
    step: (dt, time, k, isCalm) => step(dt, time, isCalm),
  }];
}
