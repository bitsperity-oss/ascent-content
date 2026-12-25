// The camera. A picture is a box in the world that has to be seen: the eye goes back until it fits between the steps on top and the narrator's line below.
import * as THREE from "three";
import { clamp, isCalm, mix, smoother } from "../../../shared/together/film.js";
import { camera } from "./stage.js";
import { heightAt } from "./land.js";

const { sin, cos, tan, PI, max } = Math;
const spot = new THREE.Vector3();
/** shots: name -> (film) => { at: [x, y, z], yaw, pitch (degrees), wide, high (metres), fov }. */
export function createEye(film, shots) {
  const zone = () => (film.isTall ? [0.17, 0.72] : film.H < 500 ? [0.12, 0.66] : [0.1, 0.71]);
  const now = { at: new THREE.Vector3(), yaw: 0, pitch: 0, far: 10, shift: 0, fov: 34 };
  let framing = { name: undefined, k: 1 };
  let shake = 0;
  const measure = (name) => {
    const { at, yaw = 0, pitch = 8, wide, high, fov = 30, zone: own } = shots[name](film);
    const [top, low] = own ?? zone();
    const t = tan((fov * PI) / 360) * 2;
    const far = max(high / ((low - top) * t), wide / (0.94 * t * (film.W / film.H)));
    return { at: new THREE.Vector3(...at), yaw: (yaw * PI) / 180, pitch: (pitch * PI) / 180, far, shift: 1 - (top + low), fov };
  };
  const eye = {
    get name() { return framing.name; },
    get k() { return framing.k; },
    /** Goes to another picture, or is there at once. */
    look(name, seconds = 0, ease = smoother) {
      framing = { name, k: seconds ? 0 : 1, ease, from: seconds ? { ...now, at: now.at.clone() } : undefined };
      const mine = framing;
      return seconds ? film.during(seconds, (k) => (mine.k = k)) : undefined;
    },
    shake(by) { shake = max(shake, by); },
    step(dt, time) {
      if (!framing.name) return;
      const to = measure(framing.name);
      const e = framing.ease(framing.k);
      const { from } = framing;
      if (from && framing.k < 1) {
        now.at.lerpVectors(from.at, to.at, e);
        for (const name of ["yaw", "pitch", "shift", "fov"]) now[name] = mix(from[name], to[name], e);
        now.far = Math.exp(mix(Math.log(from.far), Math.log(to.far), e));
      } else Object.assign(now, to);
      shake *= Math.exp(-dt * 4);
      const quiet = isCalm ? 0 : 1;
      const yaw = now.yaw + sin(time * 0.23) * 0.007 * quiet;
      const pitch = now.pitch + sin(time * 0.31 + 1) * 0.004 * quiet;
      camera.position.set(now.at.x + sin(yaw) * cos(pitch) * now.far, now.at.y + sin(pitch) * now.far, now.at.z + cos(yaw) * cos(pitch) * now.far);
      camera.position.y = max(camera.position.y, heightAt(camera.position.x, camera.position.z) + 0.7);
      camera.lookAt(now.at);
      camera.position.x += sin(time * 43) * shake * 0.05 * quiet;
      camera.position.y += sin(time * 37 + 1) * shake * 0.05 * quiet;
      camera.fov = now.fov;
      camera.aspect = film.W / film.H;
      camera.near = clamp(now.far * 0.05, 0.05, 1);
      camera.updateProjectionMatrix();
      // The middle of the picture stands over the narrator's line, not in the middle of the window.
      camera.projectionMatrix.elements[9] = -now.shift;
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
      camera.updateMatrixWorld();
    },
    /** Where a place in the world is in the window. */
    on(place, size) {
      spot.copy(place).project(camera);
      return { x: (spot.x * 0.5 + 0.5) * film.W, y: (0.5 - spot.y * 0.5) * film.H, size, isBehind: spot.z > 1 };
    },
  };
  return eye;
}
