// What several places need: people, a boat, a house of logs, a writing on a surface.
import { createPerson } from "../../../shared/together/people.js";
import { THREE } from "../../../shared/together/valley.js";
import { pause } from "../slowly.js";

/** Somebody at a spot. Everything of people belongs to the eye close by. */
export async function folk(group, options, x, y, z, turn) {
  await pause(4);
  const one = createPerson({ detail: 1.1, ...options });
  one.group.position.set(x, y, z);
  one.group.rotation.y = turn;
  one.group.traverse((o) => o.layers.set(1));
  group.add(one.group);
  return one;
}

/** A sheet to write or draw on. */
export function sheet(w, h, draw) {
  const canvas = Object.assign(document.createElement("canvas"), { width: w, height: h });
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.NoColorSpace;
  texture.anisotropy = 8;
  const again = () => {
    const pen = canvas.getContext("2d");
    pen.clearRect(0, 0, w, h);
    draw(pen, w, h);
    texture.needsUpdate = true;
  };
  again();
  return { texture, again };
}
