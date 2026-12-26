// THE VALLEY: a bay under a mountain, two villages, a gorge between them, one great lamp. Used by `switch`, `gravity` and `morning`.
//
//   import { createValley, PLACES, heightAt } from "../../shared/together/valley.js";
//   const valley = await createValley({ canvas });          // about a second; nothing is loaded from outside, no files are needed.
//                                                          // { fine: 0.5 to 1 }: how many points the land has, 0.82 is usual
//   const film = createFilm({ step(dt, time) { valley.step(dt); }, draw(dt) { valley.draw(dt); }, resize(size) { valley.resize(size); } });
//
// SPACE. Metres. x right, y up, z towards us. The sea is y = 0. The gorge runs along x = gorgeAt(z) from the bay (z = 0) back to the waterfall
//   (z = -1240). We stand on the hill in front of the bay (PLACES.hill, z = 662) and look along -z to the mountain.
//   heightAt(x, z)      how high the ground is          slopeAt(x, z)     { dx, dz, steep }
//   gorgeAt(z), gorgeWide(z)  the middle of the gorge and half its width at the rim (about 20 m)
//   PLACES              mast hill westRim eastRim jetty landing beach market ledge hut lake waterfall summit: { x, y, z }, y is the ground
//   houses, lanes, paths, people   as lists, see valley/land.js. paths.water is the way of the boat, paths.hill the one round the bay.
//   A bridge fits between westRim and eastRim (z = -250), a lighthouse on PLACES.beach, a jetty at PLACES.jetty.
//
// TIME. valley.setHour(hour, { dusk, dawn }): 20.4 evening, 21.2 last dusk, 24 deep night, 28.6 first grey, 29.3 just before the sun, 30 long light, 31.5 day,
//   36 noon. Everything between is mixed: sky, clouds, stars, mist, shadows. dusk and dawn are the directions of the red and of the sun, in radians to
//   the right of the middle. valley.setSky(hours) turns the real stars (sidereal time at 45 degrees north, looking south; 17.8 has the heart of the
//   Milky Way over the mountain).
//
// LIGHT. valley.lamp 0..1 the great lamp and every window that hangs on it; valley.wave: metres from the lamp up to which the dark has come;
//   valley.now: the clock of the lanterns. valley.spread.give(who, when) gives somebody light and it runs on from person to person (see lights.js);
//   valley.spread.all() is the valley at the end of `switch`: everybody has light. valley.joy(x, z, far, strong) a ring in which all lift their lights.
//   valley.near(i, x, y, z, strong): eight lights that are lit one by one, for figures close to the eye. Your own things take part when they are
//   made with paint({ vertex, fragment, head, uniforms }) and use lit(at, normal, open) for all the light that falls on them; `at` has to be set to the
//   place in the world in the vertex shader. Put them into valley.scene. For the mirror of the bay layer 0 is drawn once more with mirrored = 1; what the
//   bay need not show goes into layer 1 (object.layers.set(1)). People of people.js and other materials of three.js are lit as well, with the same sky.
//   makeMeadow() is the end of the hill from close by: grass, ground, a wall. meadowAt(x, z) is its height, seatAt(t) a place on the wall, t 0 to 1.
//
// PICTURE. valley.camera is yours. valley.lens: { exposure, dark, warm, bloom }. valley.mist (times), valley.stars (times). valley.project(x, y, z) gives { x, y, isSeen } in pixels.
//   valley.parts: { land, trees, houses, iron, glass, cables, fall, crowd, lights, sea } to hide something (part.visible = false). iron is the mast.
import * as THREE from "three";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { FLAT, GLSL, NEAR, paint, pass, target, world } from "./valley/paint.js";
import { heaven, makeSky, setHour, turnSky } from "./valley/sky.js";
import { makeGround, makeWater } from "./valley/ground.js";
import { joy, makeLights, points } from "./valley/lights.js";
import { PLACES } from "./valley/land.js";

export * from "./valley/land.js";
export { GLSL, paint, world } from "./valley/paint.js";
export { makeMeadow, meadowAt, seatAt, WALL } from "./valley/meadow.js";
export { join, tube } from "./valley/ground.js";
export { THREE };

export async function createValley({ canvas, fine = Math.min(innerWidth, innerHeight) < 500 ? 0.68 : 0.82 } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, powerPreference: "high-performance", antialias: false });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.autoClear = true;
  renderer.setClearColor(0x000000, 1);
  const scene = new THREE.Scene();
  // For everything with a material of three.js itself, people for example: the same light as in the valley
  const [around, back, sun] = [new THREE.HemisphereLight(), new THREE.DirectionalLight(), new THREE.DirectionalLight()];
  scene.add(around, back, back.target, sun, sun.target);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.4, 9000);
  camera.layers.enable(1);

  setHour(21.2);
  const sky = await makeSky(renderer);
  const ground = makeGround(renderer, { fine });
  const [land, trees, houses, , iron, glass, cables, fall] = ground.parts;
  const lights = makeLights(renderer);
  lights.spread.house = houses.userData.litAt;
  lights.spread.litAt = lights.crowd.userData.litAt;

  const picture = target(4, 4, { depthBuffer: true, samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
  const mirror = target(4, 4, { depthBuffer: true, minFilter: THREE.LinearFilter });
  const hazy = target(4, 4);
  const water = makeWater(mirror.texture);
  scene.add(...sky, ...ground.parts, water.sea, water.inland, lights.crowd, lights.shown);

  const seen = { depth: { value: picture.depthTexture }, back: { value: new THREE.Matrix4() }, eye: { value: new THREE.Vector3() } };
  const RAY = `uniform sampler2D depth; uniform mat4 back; uniform vec3 eye;
    float rayTo(float z, out vec3 ray, out vec3 q){ vec4 h = back * vec4(vec3(uv_, z) * 2. - 1., 1.); q = h.xyz / h.w; ray = q - eye; float far = length(ray); ray /= far; return z >= .999999 ? 9000. : far; }`;
  // Mist lies on the bay and fills the gorge, in banks that drift. A quarter of the pixels is enough for it.
  const banks = target(4, 4);
  const mistPass = paint({
    depthTest: false,
    depthWrite: false,
    uniforms: seen,
    vertex: FLAT,
    head: "varying vec2 uv_;",
    fragment: `${RAY}
    void main(){
      vec3 ray, q; float far = rayTo(texture2D(depth, uv_).r, ray, q);
      float j = hash(gl_FragCoord.xy + fract(time) * 61.); float clear = 1.; vec3 lay = vec3(0.);
      float d = 26.; float phase = pow(max(dot(ray, sunTo), 0.), 5.);
      for (int i = 0; i < 20; i++) {
        float next = d * 1.25; float t = mix(d, next, j); if (t > far || clear < .02) break; vec3 p = eye + ray * t; float dt = next - d; d = next;
        if (p.y > 420.) { if (ray.y > 0.) break; continue; }
        vec2 m = onMap(p); float g = textureLod(heights, m, 1.).r; float round_ = textureLod(heights, m, 5.6).r; float over = p.y - max(g, 0.);
        vec2 w = p.xz * .0036 + vec2(time * .0021, -time * .0012) + p.y * .004; float bank = smoothstep(.36, .74, textureLod(noise, w, 0.).r * .62 + textureLod(noise, w * 2.9 + .4, 0.).g * .38);
        float a = .0044 * exp(-p.y * .11) * bank * smoothstep(3., -2., g); // on the bay
        a += .0085 * smoothstep(2., 34., round_ - p.y - 4.) * smoothstep(-300., 60., -p.z) * (.25 + .9 * bank); // in the gorge
        a += .0011 * exp(-max(over, 0.) * .05) * bank * smoothstep(375., 75., p.y); // in the meadows
        a = 1. - exp(-a * mist * dt); if (a < .0005) continue;
        vec3 v = lampAt - p; float r = dot(v, v);
        vec3 l = skyUp * 1.15 + skyLow * .5 + glow * .02 + textureLod(pools, m, 2.6).rgb * exp(-max(over, 0.) * .045) * .5;
        l += LAMP * lamp * 900. / (1600. + r);
        if (sunIs.x > .001) l += sunIs * sunny(p) * (.10 + .85 * phase);
        lay += clear * a * l; clear *= 1. - a;
      }
      gl_FragColor = clamp(vec4(lay, clear), 0., 60.); }`,
  });
  const fog = paint({
    depthTest: false,
    depthWrite: false,
    uniforms: { ...seen, picture: { value: picture.texture }, banks: { value: banks.texture }, dot_: { value: new THREE.Vector2() } },
    vertex: FLAT,
    head: "varying vec2 uv_;",
    fragment: `uniform sampler2D picture, banks; uniform vec2 dot_; ${RAY}
    void main(){
      float z = texture2D(depth, uv_).r; vec3 ray, q; float far = rayTo(z, ray, q); vec3 c = texture2D(picture, uv_).rgb;
      // The air between: things far away take the colour of the sky behind them.
      if (far < 8999.) { float veil = 1. - exp(-far * haze * mix(1., .35, smoothstep(0., 700., q.y))); c = mix(c, distant(ray), veil); }
      // The mist, smoothed over the coarse dots, but not over the edge of something that stands in front of it.
      vec4 sum = vec4(0.); float all = 0.;
      for (int i = 0; i < 5; i++) { vec2 o = i == 0 ? vec2(0.) : i == 1 ? vec2(1.2, .5) : i == 2 ? vec2(-.5, 1.2) : i == 3 ? vec2(-1.2, -.5) : vec2(.5, -1.2); vec2 at_ = uv_ + o * dot_;
        float w = exp(-abs(log(max(1e-6, 1. - texture2D(depth, at_).r)) - log(max(1e-6, 1. - z))) * 5.) + .001; sum += texture2D(banks, at_) * w; all += w; }
      sum /= all; c = c * sum.a + sum.rgb;
      // The great lamp hangs in the air: a halo.
      if (lamp > .001) { vec3 v = lampAt - eye; float b = dot(v, ray), k = sqrt(max(dot(v, v) - b * b, 30.)); c += LAMP * lamp * ((atan((far - b) / k) + atan(b / k)) / k) * .30 * min(mist, 1.); }
      // Nothing that is not a number may get into the glow.
      if (any(isinf(c)) || any(isnan(c))) c = vec3(0.);
      gl_FragColor = vec4(clamp(c, 0., 60.), 1.); }`,
  });

  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.32, 0.6, 0.7);
  // Limit an intense, unresolved reflection before downsampling it.
  // Otherwise a single bad HDR sample can light up several levels of
  // the bloom texture for a frame. Keep the lamp's hue at the shoulder.
  bloom.materialHighPassFilter.fragmentShader = `
    uniform sampler2D tDiffuse;
    uniform float luminosityThreshold, smoothWidth;
    varying vec2 vUv;
    void main() {
      vec3 light = texture2D(tDiffuse, vUv).rgb;
      if (any(isinf(light)) || any(isnan(light))) light = vec3(0.);
      light = max(vec3(0.), light);
      float peak = max(light.r, max(light.g, light.b));
      if (peak > 8.) light *= (8. + 8. * (1. - exp(-(peak - 8.) / 8.))) / peak;
      float open = smoothstep(luminosityThreshold, luminosityThreshold + smoothWidth, luminance(light));
      gl_FragColor = vec4(light * open, open);
    }
  `;
  const lens = { picture: { value: hazy.texture }, exposure: { value: 1 }, dark: { value: 0 }, iris: world.iris, shape: { value: 1 }, warm: { value: 0 } };
  const print = paint({
    depthTest: false,
    depthWrite: false,
    uniforms: { ...lens, picture: lens.picture },
    vertex: FLAT,
    head: "varying vec2 uv_;",
    fragment: `uniform sampler2D picture; uniform float iris, exposure, dark, shape, warm;
    vec3 film(vec3 x){ return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
    void main(){ vec2 d = uv_ - .5; vec2 o = d * vec2(min(shape, 1.3), 1.); float r = dot(o, o);
      vec3 c = vec3(texture2D(picture, uv_ - d * r * .0026).r, texture2D(picture, uv_).g, texture2D(picture, uv_ + d * r * .0026).b);
      c *= (1. - smoothstep(.10, .85, r) * .5) * exposure * iris * (1. - dark);
      // Bright light keeps its colour a little and does not turn to paper.
      float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(c, vec3(l), smoothstep(2., 14., l) * .4);
      c = pow(film(c * 1.35), vec3(1. / 2.2));
      c = mix(c, c * c * (3. - 2. * c), .30);
      l = dot(c, vec3(.3, .6, .1)); c = max(mix(vec3(l), c, 1.10), 0.);
      c += vec3(.010, .003, -.006) * warm;
      float g = hash(gl_FragCoord.xy + fract(time * 7.) * 91.) + hash(gl_FragCoord.yx + fract(time * 5.) * 57.) - 1.;
      gl_FragColor = vec4(c + g * .013, 1.); }`,
  });
  // Uniforms of paint() are copied by reference, so these stay in the hand of the film.
  for (const name of ["exposure", "dark", "iris", "shape", "warm"]) print.uniforms[name] = lens[name];

  const other = new THREE.PerspectiveCamera();
  other.matrixAutoUpdate = other.matrixWorldAutoUpdate = false;
  const flip = new THREE.Matrix4().makeScale(1, -1, 1);
  const v = new THREE.Vector3();
  let size = { W: innerWidth, H: innerHeight, ratio: 1 };
  let hour = 21.2;
  let mist = 1;
  let stars = 1;

  const valley = {
    renderer,
    scene,
    camera,
    spread: lights.spread,
    parts: { land, trees, houses, iron, glass, cables, fall, crowd: lights.crowd, lights: lights.shown, sea: water.sea },
    water: water.uniforms,
    points,
    world,
    get hour() {
      return hour;
    },
    setHour(next, options) {
      hour = next;
      setHour(next, options);
      world.mist.value *= mist;
    },
    setSky: turnSky,
    get lamp() {
      return world.lamp.value;
    },
    set lamp(next) {
      world.lamp.value = next;
    },
    get wave() {
      return world.wave.value;
    },
    set wave(next) {
      world.wave.value = next;
    },
    get now() {
      return world.now.value;
    },
    set now(next) {
      world.now.value = next;
    },
    /** Times the mist of the hour. */
    get mist() {
      return mist;
    },
    set mist(next) {
      mist = next;
      valley.setHour(hour);
    },
    /** Times the brightness of the stars. */
    get stars() {
      return stars;
    },
    set stars(next) {
      stars = heaven.shine.value = next;
    },
    joy: (x, z, far, strong) => joy.value.set(x, z, far, strong),
    near(i, x, y, z, strong = 1) {
      if (i < NEAR) world.nearAt.value[i].set(x, y, z, strong);
    },
    lens: {
      get exposure() {
        return lens.exposure.value;
      },
      set exposure(next) {
        lens.exposure.value = next;
      },
      get dark() {
        return lens.dark.value;
      },
      set dark(next) {
        lens.dark.value = next;
      },
      get warm() {
        return lens.warm.value;
      },
      set warm(next) {
        lens.warm.value = next;
      },
      get bloom() {
        return bloom.strength;
      },
      set bloom(next) {
        bloom.strength = next;
      },
    },
    project(x, y, z) {
      v.set(x, y, z).project(camera);
      return { x: (v.x * 0.5 + 0.5) * size.W, y: (0.5 - v.y * 0.5) * size.H, isSeen: v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1 };
    },
    /** How many pixels one metre is at a distance. */
    pixels: (distance) => (size.H * 0.5 * camera.projectionMatrix.elements[5]) / distance,
    resize(next) {
      size = next;
      const { W, H, ratio } = next;
      renderer.setPixelRatio(ratio);
      renderer.setSize(W, H, false);
      const [w, h] = [Math.round(W * ratio), Math.round(H * ratio)];
      // Smooth edges cost the most where there are many pixels, and a machine that was given fewer pixels has no time for them.
      const samples = ratio > 1.2 || ratio < 0.9 ? 2 : 4;
      if (picture.samples !== samples) {
        picture.samples = samples;
        picture.dispose();
      }
      picture.setSize(w, h);
      hazy.setSize(w, h);
      mirror.setSize(Math.round(w * 0.42), Math.round(h * 0.42));
      banks.setSize(Math.ceil(w / 2), Math.ceil(h / 2));
      fog.uniforms.dot_.value.set(2 / w, 2 / h);
      water.uniforms.screen.value.set(w, h);
      bloom.setSize(w / 2, h / 2);
      lens.shape.value = W / H;
      points.size.value = h;
      heaven.point.value = Math.max(0.8, Math.min(2.4, (Math.min(W, H) * ratio) / 760));
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
    },
    step(dt) {
      world.time.value += dt;
    },
    draw(dt) {
      ground.cast();
      around.color.setRGB(...world.skyUp.value.toArray());
      around.groundColor.setRGB(...world.skyLow.value.toArray());
      around.intensity = Math.PI;
      // Behind them the last red of the sky and the great lamp
      const { x: r, y: g, z: b } = world.glow.value;
      const strong = world.lamp.value * 0.09;
      const cold = world.starry.value * heaven.shine.value * 0.035;
      back.color.setRGB(r * 0.05 + strong + cold * 0.8, g * 0.05 + strong * 0.74 + cold * 0.95, b * 0.05 + strong * 0.42 + cold * 1.3);
      back.intensity = Math.PI;
      back.position.copy(world.glowTo.value).setY(0.12 + world.starry.value * 0.5);
      sun.color.setRGB(...world.sunIs.value.toArray());
      sun.intensity = Math.PI;
      sun.position.copy(world.sunTo.value);
      lights.drawPools();
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      seen.back.value.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse);
      seen.eye.value.setFromMatrixPosition(camera.matrixWorld);
      if (water.sea.visible) {
        // The valley upside down, for the bay
        other.projectionMatrix.copy(camera.projectionMatrix);
        other.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
        other.matrixWorld.multiplyMatrices(flip, camera.matrixWorld);
        other.matrixWorldInverse.multiplyMatrices(camera.matrixWorldInverse, flip);
        world.mirrored.value = 1;
        const full = points.size.value;
        points.size.value = full * 0.5;
        const hidden = [water.sea, water.inland, fall, cables, trees, lights.crowd].filter((part) => part.visible);
        for (const part of hidden) part.visible = false;
        renderer.setRenderTarget(mirror);
        renderer.render(scene, other);
        for (const part of hidden) part.visible = true;
        points.size.value = full;
        world.mirrored.value = 0;
      }
      renderer.setRenderTarget(picture);
      renderer.render(scene, camera);
      pass(renderer, mistPass, banks);
      pass(renderer, fog, hazy);
      bloom.render(renderer, null, hazy, dt, false);
      pass(renderer, print, null);
    },
  };
  valley.PLACES = PLACES;
  return valley;
}
