// Her song as something one can see: small sheets of music that fly from her app to a window, and from a window to whoever listens there.
import { circle, cut, glue, rgb } from "./cut.js";
import { many, PLACE } from "./houses.js";
import { paper } from "./stage.js";

const SHEET = `${PLACE}
void main(){
  vec3 p = position; float lit = mood.z;
  A = one * tint * mix(.13, 1.32, lit); E = vec4(.9 * lit, extra.yz, 0.); L = uv;
  p.z += sin(p.x * 7. + mood.y) * .04;
  float c = cos(mood.x), s = sin(mood.x);
  p.xy = mat2(c, s, -s, c) * vec2(p.x * mix(1., .72, .5 + .5 * sin(mood.y * .7)), p.y);
  N = normalize(normal + vec3(cos(p.x * 7. + mood.y) * -.25, 0., 0.));
  P = place.xyz + p * place.w;
  gl_Position = place.w < .001 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(P, 1.);
}`;
const page = () => glue([
  cut("M -.19 -.25 L .19 -.25 L .19 .17 L .11 .25 L -.19 .25 Z", "cream", { z: 0, thick: 0.02, edge: 0.01, fine: 2 }),
  ...[-0.17, 0.14].map((y) => cut(`M -.13 ${y} L .13 ${y} L .13 ${y + 0.022} L -.13 ${y + 0.022} Z`, "rose", { z: 0.02, thick: 0.01, edge: 0, fine: 1 })),
  cut(circle(-0.045, -0.065, 0.062, 0.047), "wine", { z: 0.03, thick: 0.01, edge: 0, fine: 6 }),
  cut("M -.008 -.06 L -.008 .11 L .09 .07 L .09 .03 L .018 .055 L .018 -.06 Z", "wine", { z: 0.03, thick: 0.01, edge: 0, fine: 1 }),
]);

export function createSheets(count = 110) {
  const own = many(page(), count, paper({ vertex: SHEET }));
  const white = rgb("white");
  const sheets = Array.from({ length: count }, (_, i) => {
    own.one.array.set([white.r, white.g, white.b], i * 3);
    return { i, is: "free", x: 0, y: 0, z: 0, size: 0, turn: 0, wave: i * 1.7, light: 1 };
  });
  own.one.needsUpdate = true;
  return {
    sheets,
    /** from and to are places { x, y, z } or functions that give one. `then(sheet)` runs when it is there. A sheet that `stays` lies there until somebody lets it go. */
    fly({ from, to, seconds = 1.5, size = [0.3, 1], bend = 0.9, late = 0, light = 1, stays = false, then }) {
      const one = sheets.find((sheet) => sheet.is === "free");
      if (!one) return undefined;
      const start = typeof from === "function" ? { ...from() } : from;
      return Object.assign(one, { is: "flies", from: start, to, k: -late / seconds, seconds, sizes: size, bend, light, lightTo: light, stays, then, size: 0, lean: (Math.random() - 0.5) * 0.7 });
    },
    /** It was not let in. */
    drop(one, side = 1) {
      Object.assign(one, { is: "falls", t: 0, vx: side * 1.1, vy: 1.5, lightTo: 0 });
    },
    free(one) {
      Object.assign(one, { is: "free", size: 0, then: undefined });
    },
    step(dt) {
      for (const one of sheets) {
        if (one.is === "free") continue;
        one.light += (one.lightTo - one.light) * (1 - Math.exp(-dt * 7));
        if (one.is === "flies") {
          one.k += dt / one.seconds;
          const k = Math.min(1, Math.max(0, one.k));
          const e = k * k * (3 - 2 * k) * 0.25 + k * 0.75;
          const to = typeof one.to === "function" ? one.to() : one.to;
          const long = Math.hypot(to.x - one.from.x, to.y - one.from.y);
          one.x = one.from.x + (to.x - one.from.x) * e;
          one.y = one.from.y + (to.y - one.from.y) * e + Math.sin(e * Math.PI) * one.bend * Math.min(1.6, long * 0.3);
          one.z = one.from.z + (to.z - one.from.z) * Math.min(1, e * 1.5);
          one.size = one.k <= 0 ? 0 : (one.sizes[0] + (one.sizes[1] - one.sizes[0]) * Math.min(1, k * 3)) * (one.stays ? 1 : 1 - 0.55 * Math.max(0, (k - 0.8) / 0.2));
          one.turn = one.lean * (1 - k) + Math.sin(k * 9 + one.i) * 0.16 * (1 - k);
          one.wave += dt * 7 * (1 - k * 0.7);
          if (one.k >= 1) {
            const { then } = one;
            one.is = one.stays ? "rests" : "free";
            if (!one.stays) one.size = 0;
            then?.(one);
          }
        } else if (one.is === "falls") {
          one.t += dt;
          one.vy -= dt * 3.2;
          one.vy = Math.max(one.vy, -0.85);
          one.x += (one.vx * Math.exp(-one.t * 1.2) + Math.sin(one.t * 5) * 0.35) * dt;
          one.y += one.vy * dt;
          one.z += dt * 0.5;
          one.turn += dt * 1.6 * Math.cos(one.t * 4);
          one.wave += dt * 5;
          one.size = 1.05 * Math.min(1, Math.max(0, (2.4 - one.t) / 0.7));
          if (one.t > 2.4) one.is = "free", (one.size = 0);
        }
      }
    },
    update() {
      for (const one of sheets) {
        own.place.array.set([one.x, one.y, one.z, one.is === "free" ? 0 : one.size], one.i * 4);
        own.mood.array.set([one.turn, one.wave, one.light, 0], one.i * 4);
      }
      own.place.needsUpdate = own.mood.needsUpdate = true;
    },
  };
}
