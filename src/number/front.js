// What stands upright in front of the sand and is not lying in the heap: the profile, the running number, the public name.
import * as THREE from "three";

export const front = {
  scene: new THREE.Scene(),
  /** Each has `isShown` and `grains`. */
  things: [],
  add(thing) {
    front.things.push(thing);
    front.scene.add(thing.grains.group);
    return thing;
  },
};
