// The small computer on the wall, and a book beside it to show how small it is.
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { paint, seatAt, THREE, WALL } from "../../shared/together/valley.js";

export function makeBox(valley) {
  const light = { value: 0 };
  const skin = (fragment) => paint({
    uniforms: { light },
    head: "varying vec3 up, own, face; uniform float light;",
    vertex: "void main(){ at = (modelMatrix * vec4(position, 1.)).xyz; up = mat3(modelMatrix) * normal; own = position; face = normal; gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }",
    fragment: `void main(){ vec3 n = normalize(up); vec3 to = normalize(cameraPosition - at); float edge = pow(1. - max(dot(n, to), 0.), 3.); ${fragment} }`,
  });
  const solid = (w, h, d, round, fragment) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 5, round), skin(fragment));
  const group = new THREE.Group();
  const slab = solid(0.94, 0.05, 0.4, 0.018, "vec4 a = texture2D(noise, at.xz * 1.9), b = texture2D(noise, at.xz * 7. + at.y); vec3 k = mix(vec3(.12, .115, .115), vec3(.27, .25, .225), a.r * .6 + b.g * .4); gl_FragColor = vec4(k * lit(at, normalize(n + (b.rgb - .5) * .3), 1.), 1.);");
  const computer = solid(0.25, 0.062, 0.18, 0.014, `
    vec3 k = vec3(.020, .026, .046); float front = smoothstep(.7, .95, face.z), top = smoothstep(.7, .95, face.y);
    vec2 p = abs(own.xy - vec2(-.070, 0.)); float star = sqrt(p.x) + sqrt(p.y); float mark = front * smoothstep(.172, .160, star); float halo = front * exp(-length(p) * 40.) * .7;
    float slots = front * step(.0, own.x) * step(own.x, .10) * step(abs(own.y), .018) * step(.5, fract(own.x * 92.)); k *= 1. - .75 * slots;
    vec3 c = k * lit(at, n, 1.) * 1.2 + (air(reflect(-to, n)) * .5 + FLAME * .05 * light) * (.10 + edge * 1.4) + vec3(.35, .24, .14) * pow(max(dot(reflect(-to, n), normalize(vec3(.75, .45, -.2))), 0.), 9.) * .22;
    c += vec3(1., .66, .26) * light * (mark * 1.7 + halo * .5 * (.85 + .15 * sin(time * 2.2)));
    gl_FragColor = vec4(c, 1.);`);
  const book = new THREE.Group();
  const cover = "vec4 a = texture2D(noise, own.xz * 9.); vec3 k = vec3(.34, .060, .045) * (.75 + .5 * a.r); float line = smoothstep(.004, .002, abs(max(abs(own.x) - .098, abs(own.z) - .073))) * step(.5, face.y); k = mix(k, vec3(.60, .42, .18), line * .8); gl_FragColor = vec4(k * lit(at, n, 1.) * 1.15 + edge * .01, 1.);";
  const [low, high, spine] = [solid(0.236, 0.006, 0.174, 0.003, cover), solid(0.236, 0.006, 0.174, 0.003, cover), solid(0.008, 0.054, 0.174, 0.004, cover)];
  low.position.y = -0.024;
  high.position.y = 0.024;
  spine.position.x = 0.115;
  const pages = solid(0.222, 0.043, 0.162, 0.002, "float leaf = .72 + .28 * sin(own.y * 2600.); vec3 k = vec3(.62, .55, .42) * mix(1., leaf, step(face.y, .5)); gl_FragColor = vec4(k * lit(at, n, 1.), 1.);");
  book.add(low, high, spine, pages);
  const x = 17.35;
  const seat = seatAt((x - WALL.from.x) / (WALL.to.x - WALL.from.x));
  group.position.set(seat.x, seat.y + 0.06, seat.z + 0.03);
  group.rotation.y = 0.07;
  computer.position.set(0.2, 0.056, 0.04);
  computer.rotation.y = 0.16;
  book.position.set(-0.2, 0.052, 0.04);
  book.rotation.y = -0.2;
  group.add(slab, computer, book);
  group.traverse((one) => {
    one.layers.set(1);
    one.frustumCulled = false;
  });
  valley.scene.add(group);
  group.updateMatrixWorld(true);
  return { group, light, at: (part = computer, up = 0.05) => part.localToWorld(new THREE.Vector3(0, up, 0)), computer, book };
}
