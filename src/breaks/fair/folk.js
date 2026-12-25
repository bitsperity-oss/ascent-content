// The people. Twelve who ride, stand in line and climb the hill, the baker, and others who stand further away and are pressed into one body.
import * as THREE from "three";
import { createPerson } from "../../../shared/together/people.js";
import { dice, paint, V } from "./clay.js";
import { heightAt } from "./land.js";

const PLAIN = { stick: false };
/** The twelve of the seats. The named ones sit where the camera comes close. */
const TWELVE = [{ who: "nora" }, { seed: 43, child: true }, { who: "elif" }, { seed: 61 }, { who: "amara" }, { seed: 18 }, { who: "jonas" }, { seed: 47, child: true }, { who: "ida" }, { seed: 25 }, { who: "yuki" }, { seed: 72 }];
export function createFolk(scene) {
  const all = TWELVE.map((one) => {
    const person = createPerson({ detail: 0.6, props: false, look: PLAIN, ...one });
    person.small = person.height / 1.68;
    scene.add(person.group);
    return person;
  });
  const baker = createPerson({ who: "tomas", detail: 0.6 });
  scene.add(baker.group);
  const byName = Object.fromEntries([...all, baker].filter(({ who }) => who).map((one) => [one.who, one]));
  return { all, baker, ...byName, children: all.filter((_, i) => TWELVE[i].child) };
}
export function put(person, x, z, turn, pose = "stand") {
  person.group.position.set(x, heightAt(x, z), z);
  person.group.rotation.set(0, turn, 0);
  person.pose(pose);
  return person;
}

/** Figures that hold one pose. `places`: [x, z, turn, size] for each. */
export function createStatues(places, pose, { seed = 200, kinds = 6, detail = 0.32, lanterns = false } = {}) {
  const r = dice(seed);
  const lamps = [];
  const models = Array.from({ length: kinds }, (_, i) => {
    const person = createPerson({ seed: seed + i * 13, detail, child: i === kinds - 1, props: false, look: PLAIN });
    if (lanterns) person.lantern.visible = true;
    person.pose(pose, 1, { seconds: 0.01 });
    for (let k = 0; k < 24; k++) person.update(0.1);
    person.group.updateMatrixWorld(true);
    const { mesh } = person;
    const from = mesh.geometry;
    const count = from.attributes.position.count;
    const body = new THREE.BufferGeometry();
    const points = new Float32Array(count * 3);
    const p = V();
    for (let k = 0; k < count; k++) { mesh.getVertexPosition(k, p); points.set([p.x, p.y, p.z], k * 3); }
    body.setAttribute("position", new THREE.BufferAttribute(points, 3)).setAttribute("color", from.attributes.color.clone()).setIndex([...from.index.array.slice(0, Math.min(from.index.count, from.drawRange.count))]);
    body.computeVertexNormals();
    const lamp = person.lantern.position(V());
    person.dispose();
    return { body, lamp };
  });
  const group = new THREE.Group();
  const material = paint({ rim: 2.4, carve: 0.35 });
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const mine = models.map(() => []);
  places.forEach((place, i) => mine[i % kinds].push(place));
  const tint = new THREE.Color();
  mine.forEach((list, k) => {
    if (!list.length) return;
    const mesh = new THREE.InstancedMesh(models[k].body, material, list.length);
    list.forEach(([x, z, turn, size = 1], i) => {
      m.compose(V(x, heightAt(x, z), z), q.setFromAxisAngle(V(0, 1, 0), turn), V(size, size, size));
      mesh.setMatrixAt(i, m);
      mesh.setColorAt(i, tint.setHSL(r(), 0.3, 0.62 + r() * 0.3));
      if (lanterns) lamps.push(models[k].lamp.clone().applyMatrix4(m));
    });
    mesh.frustumCulled = false;
    group.add(mesh);
  });
  return { group, lamps, places };
}
