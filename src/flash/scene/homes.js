// Where people live in the bay, and who is connected with whom.
import { dice } from "./dice.js";
import { height, inland, normal } from "./land.js";

export const SIZE = 2.2;
/** Ida lives high under the clouds, Tomás down at the water. */
export const IDA = 0;
export const TOMAS = 1;

const random = dice(2140);
const home = (x, z, size = SIZE) => ({ x, z, y: height(x, z + 3) + 0.4, size, turn: 0, luck: random() });
const far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);

export const homes = [home(120, -246), home(-70, -24)];
/** So many of them live on the slope above the water. The others are all around the bay. */
export let slope = 0;
function settle(count, apart, spot, fits) {
  for (let tries = 0; tries < 9000 && count > 0; tries++) {
    const one = spot();
    if (!fits(one) || homes.some((other) => far(one, other) < apart || Math.hypot(one.x - other.x, (one.z - other.z) * 0.6) < 31)) continue;
    homes.push(one);
    count--;
  }
}
settle(34, 57, () => home(-205 + random() * 420, 30 - random() * 350), (one) => inland(one.x, one.z) > 7 && one.y > 3.5 && one.y < 312 && normal(one.x, one.z, 8).z > 0.22 && (one.x < 150 || one.y < 250));
slope = homes.length;
settle(60, 50, () => home(210 + random() * 620, 560 - random() * 760, 2), (one) => inland(one.x, one.z) > 6 && one.y < 190 && normal(one.x, one.z, 8).y > 0.5);
settle(75, 46, () => home(-960 + random() * 560, 620 - random() * 800, 2), (one) => inland(one.x, one.z) > 6 && one.y < 150 && normal(one.x, one.z, 8).y > 0.6);

/** Some are out on the water, with a lantern on the mast. */
for (const [x, z] of [[-208, 592], [-92, 470], [44, 330], [196, 430], [-24, 176], [-360, 210], [-196, 318], [330, 250], [96, 545], [-372, -30], [150, 160], [-300, 452]]) homes.push({ x, z, y: 0, size: 2.1, turn: (random() - 0.5) * 1.5, luck: random(), isBoat: true });

/** The front of a hut, where its box stands. */
export const step = ({ x, y, z, size, isBoat }) => (isBoat ? { x, y: 3, z } : { x: x + 2.1 * size, y: y + 1.4 * size, z: z + 5.2 * size });

/** Two are connected when nobody lives between them (Gabriel, 1969), and a few across the water. */
export const pairs = [];
for (let a = 0; a < homes.length; a++) {
  for (let b = a + 1; b < homes.length; b++) {
    const long = far(homes[a], homes[b]);
    if (long > (b < slope ? 128 : homes[b].isBoat ? 250 : 175)) continue;
    if (homes.some((c, i) => i !== a && i !== b && far(homes[a], c) ** 2 + far(homes[b], c) ** 2 < long ** 2)) continue;
    pairs.push([a, b]);
  }
}
const shore = (from, to) => homes.map((one, i) => [one, i]).filter(([one, i]) => i >= from && i < to && one.y < 30).map(([, i]) => i);
const [here, right, left] = [shore(0, slope), homes.map((_, i) => i).filter((i) => i >= slope && homes[i].x > 0), homes.map((_, i) => i).filter((i) => homes[i].x < -400)];
function across(from, to, count, longest) {
  const all = from.flatMap((a) => to.map((b) => [a, b, far(homes[a], homes[b])])).filter(([, , long]) => long < longest).sort((p, q) => p[2] - q[2]);
  const used = new Set();
  for (const [a, b] of all) {
    if (count === 0) break;
    if (used.has(a) || used.has(b) || pairs.some(([p, q]) => (p === a && q === b) || (p === b && q === a))) continue;
    used.add(a).add(b);
    pairs.push([a, b]);
    count--;
  }
}
across(here, left, 5, 620);
across(right, left, 5, 1100);
across(here, right.filter((i) => homes[i].y < 40), 3, 420);
