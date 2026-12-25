// The five on the hill, on the same places as on the evening of `switch`, and those who stand along the path. All of them still hold their lanterns.
import { meadowAt, people, seatAt, THREE, WALL } from "../../shared/together/valley.js";
import { clay, sparks, thing, piece, rod } from "./kit.js";
import { folk } from "./places/common.js";

const isSmall = Math.min(innerWidth, innerHeight) < 500;
const v = new THREE.Vector3();
/** How many of the crowd stand on the hill. They come first in it. */
export const NEAR = isSmall ? 26 : 46;
export async function makeHill(valley, crowd, isTall) {
  const group = new THREE.Group();
  valley.scene.add(group);
  const add = async (options, x, z, turn) => {
    const one = await folk(group, { detail: isSmall ? 1 : 1.3, ...options }, x, meadowAt(x, z), z, turn);
    one.lantern.visible = true;
    one.lantern.light = 1;
    one.lit = 1;
    return one;
  };
  const seat = seatAt(isTall ? 0.985 : 0.87);
  const cast = {
    nora: await add({ who: "nora", detail: isSmall ? 1.2 : 1.6 }, seat.x, seat.z, Math.PI),
    amara: await add({ who: "amara" }, isTall ? 21.0 : 13.6, isTall ? 663.4 : 664.6, Math.PI * (isTall ? 0.96 : 0.86)),
    jonas: await add({ who: "jonas" }, 25.6, 661.6, Math.PI * 1.1),
    ida: await add({ who: "ida" }, 27.6, 662.4, Math.PI * 1.05),
    child: await add({ seed: 12, child: true }, 17.6, 661.2, Math.PI * 0.9),
    elif: await add({ who: "elif" }, 11.2, 665.5, Math.PI * 0.95),
    other: await add({ seed: 58 }, 9.6, 665.9, Math.PI * 0.8),
  };
  cast.nora.pose("sit", 1, { seat: WALL.high, seconds: 0.01 });
  cast.amara.pose("stand", 1, { seconds: 0.01 });
  const all = Object.values(cast);

  // The next ones along the path with real bodies; the valley only has cones for them.
  const near = people.map((one, i) => ({ ...one, i, d: Math.hypot(one.x - 20, one.z - 662) })).filter((one) => one.d < 135).sort((a, b) => a.d - b.d).slice(0, NEAR);
  near.forEach((one, i) => crowd.set(i, { x: one.x, y: one.z > 640 && Math.abs(one.x - 20) < 34 ? meadowAt(one.x, one.z) : one.y, z: one.z, turn: Math.PI + Math.sin(one.i * 7) * 1.0, walk: 0, light: 1 }));
  const far = valley.parts.crowd.geometry.attributes.spot;
  for (const { i } of near) far.setY(i, -999);
  far.needsUpdate = true;

  // Her lantern, once it stands on the wall
  const lamp = thing([
    piece(rod(0.052, 0.13, 0.052, 6), "#ffcf88", { at: [0, 0.03, 0], glow: 1.6 }),
    piece(rod(0.075, 0.03, 0.08, 6), "#3b2c22"), piece(new THREE.ConeGeometry(0.085, 0.07, 6), "#3b2c22", { at: [0, 0.2, 0] }),
    ...[0, 1, 2, 3, 4, 5].map((i) => piece(rod(0.006, 0.14), "#3b2c22", { at: [Math.cos(i * 1.047) * 0.066, 0.025, Math.sin(i * 1.047) * 0.066] })),
    piece(new THREE.TorusGeometry(0.045, 0.006, 5, 14, Math.PI), "#3b2c22", { at: [0, 0.23, 0] }),
  ]);
  lamp.visible = false;
  group.add(lamp);
  const flames = sparks(valley, all.length + 1);
  return {
    ...cast, all, group, lamp, clay, seat, flames,
    /** 1: every lantern burns as in the night, 0: one hardly sees it any more. */
    glow: 1,
    /** 0: nobody has a light of their own yet, 1: everybody has. */
    given: 1,
    step(dt, time) {
      const shine = [];
      const { given } = this;
      const glow = this.glow * given;
      all.forEach((one, i) => {
        if (!group.visible) return;
        one.lantern.light = one.lit * (0.25 * given + 0.75 * glow);
        one.update(dt);
        one.lantern.position(v);
        const is = one.lantern.visible && one.group.visible ? one.lit * (0.12 * given + 0.88 * glow) : 0;
        flames.set(i, v.x, v.y, v.z, is, 1.15);
        shine.push([v.x, v.y, v.z, is * 0.9 * glow * (1 + 0.05 * Math.sin(time * 9 + i * 3))]);
      });
      if (group.visible) {
        lamp.getWorldPosition(v);
        flames.set(all.length, v.x, v.y + 0.09, v.z, lamp.visible ? 0.28 : 0, 0.8);
      }
      for (let i = 0; i < near.length; i++) crowd.set(i, { light: glow });
      for (let i = 0; i < 8; i++) valley.near(i, ...(shine[i] ?? [0, 0, 0, 0]));
    },
  };
}
