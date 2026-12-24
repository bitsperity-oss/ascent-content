// A crossing from the islands around Tahiti to Hawaiʻi in a year around 1026, in four minutes and by the stars.
import * as THREE from "three";
import { canoe, terns } from "./boat.js";
import { RAD, shared, starAt, turnMilkyWay, turnSky, world } from "./sky.js";
import { sound } from "./sound.js";
import { STAR } from "./stars.js";
import { speak, words } from "./words.js";

const clamp = (x, low = 0, high = 1) => Math.min(high, Math.max(low, x));
const mix = (a, b, t) => a + (b - a) * t;
const ease = (x) => ((x = clamp(x)), x * x * (3 - 2 * x));
const lerpTo = (dt, seconds) => 1 - Math.exp(-dt / seconds);
const turnBetween = (a, b) => ((((a - b + 180) % 360) + 360) % 360) - 180;
const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;

const line = document.querySelector("p");
const touch = document.querySelector("#sea");
const speaker = document.querySelector("#sound");

if (globalThis.ascent) globalThis.ascent.onLanguages((names) => (speak(names), label()));
else speak(navigator.languages);

// ---------------------------------------------------------------- the stage

const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector("canvas"), powerPreference: "high-performance" });
renderer.autoClear = false;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, 1, 0.08, 400);
const outside = world(renderer);
scene.add(...outside.parts);
const { boat, sail, paddle, ember, coals } = canoe();
scene.add(boat);
const { flock, birds } = terns();
scene.add(flock);
const sky = new THREE.HemisphereLight(0x7f9fd0, 0x0a1a22, 0.1);
const sun = new THREE.DirectionalLight(0xffa060, 0);
scene.add(sky, sun);

// The way a star came, from the edge of the sea to where it stands
const thread = new THREE.Line(new THREE.BufferGeometry(), new THREE.ShaderMaterial({
  uniforms: { shown: { value: 0 } },
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  vertexShader: "attribute float t;varying float v;void main(){v=t;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;gl_Position.z=p.w*.99997;}",
  fragmentShader: "uniform float shown;varying float v;void main(){gl_FragColor=vec4(vec3(1.,.72,.4)*shown*(.12+.5*v*v),1.);}",
}));
thread.geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(41 * 3), 3));
thread.geometry.setAttribute("t", new THREE.BufferAttribute(Float32Array.from({ length: 41 }, (_, i) => i / 40), 1));
thread.frustumCulled = false;
thread.renderOrder = -7;
scene.add(thread);

// The whole picture first, then a little glow and grain over it
const whole = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
const small = [0, 1, 2, 3].map(() => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false }));
const plate = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
plate.frustumCulled = false;
const flatEye = new THREE.OrthographicCamera();
const pass = (material, target) => {
  plate.material = material;
  renderer.setRenderTarget(target);
  renderer.render(plate, flatEye);
};
const shader = (uniforms, fragmentShader) => new THREE.ShaderMaterial({ uniforms, fragmentShader, depthTest: false, depthWrite: false, vertexShader: "varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}" });
const blur = shader({ from: { value: null }, by: { value: new THREE.Vector2() } }, "varying vec2 u;uniform sampler2D from;uniform vec2 by;void main(){vec3 c=vec3(0.);float n=0.;for(int i=-5;i<=5;i++){float w=exp(-float(i*i)/9.);c+=min(texture2D(from,u+by*float(i)).rgb,vec3(5.))*w;n+=w;}gl_FragColor=vec4(c/n,1.);}");
const last = shader({ from: { value: null }, near: { value: null }, wide: { value: null }, time: { value: 0 }, light: { value: 1 }, dark: { value: 1 }, wideness: { value: 1 } }, `varying vec2 u;uniform sampler2D from,near,wide;uniform float time,light,dark,wideness;
  vec3 film(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){vec3 c=texture2D(from,u).rgb+texture2D(near,u).rgb*.12+texture2D(wide,u).rgb*.16;vec2 d=(u-.5)*vec2(min(wideness,1.4),1.);c*=1.-dot(d,d)*.75;c=film(c*light)*(1.-dark);
  c=mix(1.055*pow(c,vec3(1./2.4))-.055,c*12.92,step(c,vec3(.0031)));float g=fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5;gl_FragColor=vec4(c+g*.02,1.);}`);

let sharp = Math.min(devicePixelRatio || 1, 1.6);
function resize() {
  renderer.setPixelRatio(sharp);
  renderer.setSize(innerWidth, innerHeight, false);
  const [w, h] = [Math.round(innerWidth * sharp), Math.round(innerHeight * sharp)];
  whole.setSize(w, h);
  small.forEach((one, i) => one.setSize(Math.max(1, w >> (i < 2 ? 2 : 4)), Math.max(1, h >> (i < 2 ? 2 : 4))));
  camera.aspect = innerWidth / innerHeight;
  camera.fov = camera.aspect < 0.8 ? 74 : camera.aspect > 1.9 ? 50 : 58;
  outside.stars.scale.value = clamp(Math.min(w, h) / 800, 0.8, 2.2);
  outside.trails.pixel.value.set(w, h);
  last.uniforms.wideness.value = camera.aspect;
}
addEventListener("resize", resize);
resize();
shared.milky.value = await new Promise((done) => new THREE.TextureLoader().load("milkyway.webp", done, undefined, () => done(new THREE.Texture())));
shared.milky.value.colorSpace = THREE.NoColorSpace;
shared.milky.value.wrapS = THREE.RepeatWrapping;

// ---------------------------------------------------------------- the voyage

let time = 0;
let heading = 12; // degrees from north to the east
let wanted = 12;
let pitch = 0; // how far the eyes look up, in degrees
let wantedPitch = 5;
let latitude = -17.5;
let hours = 21.42;
let speed = 0.25;
let sum = 0;
let right = 0;
let untouched = 0;
let chapter = -1;
let since = 0; // seconds in this chapter
let good = 0; // seconds on course in this chapter
let chosen = -1;
let glow = 0;
let voices = 1;
let dark = 1;
let course; // where the bow should point, if anywhere

let until = 0;
let saying;
const told = new Set();
function tell(name, seconds = 6) {
  if (told.has(name)) return;
  told.add(name);
  saying = name;
  until = time + seconds;
  line.textContent = words[name];
  line.classList.add("shown");
}
const wait = (name, seconds, next) => told.has(name) && time > until + seconds && next();

const CHAPTERS = [
  {
    name: "rise",
    begin() {
      latitude = -17.5;
      hours = 21.52;
      heading = wanted = 14;
    },
    step(dt) {
      course = 42;
      chosen = hours < 23.2 ? STAR.mirfak : STAR.capella;
      hours += dt * mix(0.012, 0.062, right);
      latitude += dt * 0.03 * right;
      if (since > 2.2) tell("rise", 60);
      if (saying === "rise" && good > 2.5) until = Math.min(until, time);
      if (chosen === STAR.capella && hours > 23.42) tell("next", 8);
      return hours > 24.75 && since > 20;
    },
  },
  {
    name: "cloud",
    begin() {
      latitude = -4;
      hours = 23.4;
      course = undefined;
    },
    step(dt) {
      course = 10;
      chosen = -1;
      shared.cloud.value = ease(since / 4) * (1 - ease((good - 10) / 4));
      if (since > 1.2) tell("cloud", 40);
      if (saying === "cloud" && good > 6) until = Math.min(until, time);
      hours += dt * 0.012;
      // The wind pushes the bow away, so somebody has to hold it.
      if (good < 10) wanted += Math.sin(time * 0.31) * dt * 3.4;
      return good > 14;
    },
  },
  {
    name: "north",
    begin() {
      latitude = 7;
      hours = 23.7;
      shared.cloud.value = 0;
    },
    step(dt) {
      course = 0;
      chosen = STAR.polaris;
      latitude = Math.min(20.7, latitude + dt * 0.62 * right);
      hours += dt * 0.045;
      if (since > 1.5) tell("north", 8);
      if (since > 11) tell("climb", 8);
      return latitude > 20.6 && since > 21;
    },
  },
  {
    name: "zenith",
    begin() {
      latitude = 20.7;
      hours = 2.18;
      this.seen = 0;
    },
    step(dt) {
      course = undefined;
      chosen = STAR.alcyone;
      if (since > 0.8) tell("up", 30);
      const isUp = pitch > 62;
      if (isUp) {
        this.seen += dt;
        if (saying === "up") until = Math.min(until, time);
      }
      hours += (2.852 - hours) * lerpTo(dt, isUp ? 3 : 14);
      if (this.seen > 3.2) tell("zenith", 6);
      wait("zenith", 1, () => tell("under", 6.5));
      if (this.seen > 0 && !isUp && this.seen < 9) wantedPitch = Math.max(wantedPitch, 70);
      return told.has("under") && time > until + 0.5;
    },
  },
  {
    name: "west",
    begin() {
      latitude = 20.7;
      hours = 2.86;
      wantedPitch = 6;
    },
    step(dt) {
      course = 270;
      chosen = -1;
      if (since > 1.6) tell("west", 40);
      if (saying === "west" && good > 2) until = Math.min(until, time);
      // The rest of the night runs past.
      hours += dt * 0.62 * ease(good / 4) * (isCalm ? 0.7 : 1);
      return hours > 7.2;
    },
  },
  {
    name: "dawn",
    begin() {
      latitude = 20.7;
      hours = 7.2;
      if (Math.abs(turnBetween(heading, 270)) > 60) heading = wanted = 250;
      wantedPitch = 6;
    },
    step(dt) {
      course = 270;
      chosen = -1;
      hours += dt * 0.02;
      shared.dawn.value = 0.8 * ease(since / 19);
      if (since > 5) tell("bird", 7);
      shared.island.value = ease((good - 6) / 13);
      if (shared.island.value > 0.25 && !this.isBlown) {
        this.isBlown = true;
        sound.shell();
      }
      if (shared.island.value > 0.93) tell("island", 9);
      return told.has("island") && time > until + 3;
    },
  },
  {
    name: "today",
    begin() {
      latitude = 19.9;
      hours = 13.9;
      shared.island.value = 0;
      shared.dawn.value = 0;
      heading = wanted = camera.aspect < 0.8 ? 4 : 12;
      pitch = wantedPitch = 82;
      outside.stars.century.value = 0;
      this.isDone = this.isLowered = false;
      this.seen = 9;
    },
    step(dt) {
      course = undefined;
      chosen = since > 9 && since < 19 ? STAR.arcturus : -1;
      outside.stars.century.value = ease((since - 2.5) / 9);
      turnMilkyWay(outside.stars.century.value);
      if (since > 1.5) tell("today", 7.5);
      wait("today", 1.2, () => tell("name", 7));
      wait("name", 1.2, () => tell("again", 8));
      // Then the eyes go down to the north, and the night leaves its lines.
      if (since > 18 && !this.isLowered) {
        this.isLowered = true;
        wantedPitch = camera.aspect < 0.8 ? 27 : 19;
      }
      outside.trails.shown.value = ease((since - 18) / 5);
      outside.trails.grown.value = ease((since - 19) / 26) * 1.15;
      hours += dt * (0.02 + 0.17 * ease((since - 17) / 4) * (1 - ease((since - 42) / 5)));
      if (since > 43 && !this.isDone) {
        this.isDone = true;
        globalThis.ascent?.finished().catch(console.warn);
      }
      return false;
    },
  },
];
let fading = 0; // counts down while one night goes into the next
let ahead = 0;
function go(to) {
  chapter = to;
  since = good = 0;
  untouched = 0;
  fading = 0;
  line.classList.remove("shown");
  saying = undefined;
  told.clear();
  if (to !== 1) shared.cloud.value = 0;
  if (to !== 5) shared.dawn.value = shared.island.value = 0;
  outside.trails.shown.value = outside.trails.grown.value = outside.stars.century.value = 0;
  turnMilkyWay(0);
  CHAPTERS[to].isBlown = false;
  CHAPTERS[to].begin();
  if (to > 0) globalThis.ascent?.bookmark(CHAPTERS[to].name).catch(console.warn);
}
go(0);
globalThis.ascent?.onSpot((spot) => {
  const to = CHAPTERS.findIndex(({ name }) => name === spot);
  if (to >= 0) go(to);
});

// ---------------------------------------------------------------- the hands

let held;
touch.onpointerdown = (event) => {
  if (held || event.button > 0) return;
  sound.wake();
  touch.setPointerCapture(event.pointerId);
  held = { id: event.pointerId, x: event.clientX, y: event.clientY };
};
touch.onpointermove = (event) => {
  if (held?.id !== event.pointerId) return;
  const degrees = camera.fov / innerHeight;
  const [dx, dy] = [event.clientX - held.x, event.clientY - held.y];
  Object.assign(held, { x: event.clientX, y: event.clientY });
  wanted -= dx * degrees;
  wantedPitch = clamp(wantedPitch + dy * degrees * 1.15, 0, 88);
  untouched = 0;
};
touch.onpointercancel = () => (held = undefined);
touch.onpointerup = (event) => {
  sound.wake();
  if (held?.id === event.pointerId) held = undefined;
};
const keys = new Set();
addEventListener("keydown", (event) => {
  if (!event.key.startsWith("Arrow")) return;
  event.preventDefault();
  sound.wake();
  keys.add(event.key);
});
addEventListener("keyup", (event) => keys.delete(event.key));
addEventListener("blur", () => keys.clear());
let isLoud = true;
speaker.onclick = () => {
  sound.wake();
  isLoud = sound.toggle();
  label();
};
function label() {
  speaker.textContent = isLoud ? words.soundOff : words.soundOn;
  touch.setAttribute("aria-label", words.help);
  if (saying) line.textContent = words[saying];
}
label();

// ---------------------------------------------------------------- the clock

const matrix = new THREE.Matrix3();
let nextCreak = 4;
let wasRight = false;
function step(dt) {
  time += dt;
  since += dt;
  untouched += dt;
  if (keys.size) {
    wanted += ((keys.has("ArrowRight") ? 1 : 0) - (keys.has("ArrowLeft") ? 1 : 0)) * dt * 26;
    wantedPitch = clamp(wantedPitch + ((keys.has("ArrowUp") ? 1 : 0) - (keys.has("ArrowDown") ? 1 : 0)) * dt * 34, 0, 88);
    untouched = 0;
  }
  // Whoever does nothing is shown how, by the others on board.
  if (untouched > 8 && !held) {
    if (course !== undefined) wanted -= clamp(turnBetween(wanted, course), -1, 1) * dt * 11;
    if (CHAPTERS[chapter].name === "zenith") wantedPitch = Math.min(86, wantedPitch + dt * 17);
  }
  heading += (wanted - heading) * lerpTo(dt, 0.42);
  pitch += (wantedPitch - pitch) * lerpTo(dt, chapter === CHAPTERS.length - 1 && !held ? 2.2 : 0.4);

  const off = course === undefined ? 0 : Math.abs(turnBetween(heading, course));
  right += ((course === undefined ? 0.8 : 1 - ease((off - 5) / 13)) - right) * lerpTo(dt, 0.7);
  if (right > 0.75) good += dt;
  const isRight = course !== undefined && right > 0.8;
  if (isRight && !wasRight) sound.star([62, 57, 69, 74, 65, 62, 62][chapter]);
  wasRight = isRight;
  speed += (0.18 + 0.82 * right - speed) * lerpTo(dt, 1.6);
  sum += speed * dt * 4.4;

  if (!fading && CHAPTERS[chapter].step(dt)) fading = 1e-6;
  if (fading) {
    fading += dt / 1.7;
    if (saying && fading < 0.1) until = Math.min(until, time);
    if (fading >= 1) {
      const keep = [heading, wanted];
      go(chapter + 1);
      if (!["dawn", "today"].includes(CHAPTERS[chapter].name)) [heading, wanted] = keep;
      ahead = 1;
    }
  }
  ahead = Math.max(0, ahead - dt / 1.9);
  dark = Math.max(ease(fading), ease(ahead), 1 - ease(time / 2.4));

  glow += ((chosen >= 0 ? 0.55 + 0.45 * right : 0) - glow) * lerpTo(dt, 0.8);
  if (chosen >= 0) outside.stars.chosen.value = chosen;
  outside.stars.glow.value = glow * (0.86 + (isCalm ? 0 : 0.14 * Math.sin(time * 3)));
  voices = Math.min(7, chapter + 1 + Math.round(right));

  if (saying && time > until) {
    line.classList.remove("shown");
    saying = undefined;
  }
  if (time > nextCreak) {
    nextCreak = time + 3 + Math.random() * 6;
    sound.creak();
  }
}

const up = new THREE.Vector3();
const forward = new THREE.Vector3();
function draw() {
  const move = isCalm ? 0.25 : 1;
  shared.time.value = time;
  turnSky(matrix, latitude, hours);
  shared.sky.value.copy(matrix);
  const cloudy = shared.cloud.value;
  const dawn = shared.dawn.value;
  const h = heading * RAD;
  // The long swell comes from the east. Hitting the side it rolls the canoe, hitting the bow it lifts it.
  const swing = Math.sin(time * 0.82) * (1 + cloudy * 0.7);
  const swingLate = Math.sin(time * 0.82 - 0.9) * (1 + cloudy * 0.7);
  const abeam = Math.sin(h - 0.17 + Math.PI / 2);
  const roll = move * (0.03 * swing * abeam + 0.008 * Math.sin(time * 1.31));
  const nod = move * (0.034 * swingLate * Math.cos(h - 0.17 + Math.PI / 2) + 0.01 * Math.sin(time * 1.07 + 1));
  boat.rotation.set(nod, -h, roll, "YXZ");
  boat.position.y = move * 0.13 * Math.sin(time * 0.82 + 0.6);
  paddle.rotation.y = clamp((wanted - heading) * 0.03, -0.5, 0.5) + 0.12;
  sail.rotation.y = 0.5 + (isCalm ? 0 : Math.sin(time * 9) * 0.05 * (1 - right));

  boat.updateMatrixWorld();
  const p = pitch * RAD;
  // One sits to the left, beside the sail. Whoever looks up lies down at the foot of the mast.
  const lies = ease((pitch - 25) / 50);
  camera.position.set(mix(camera.aspect < 0.8 ? -1.5 : -1.75, -0.35, lies), mix(2.95, 1.75, lies), mix(camera.aspect < 0.8 ? 6.9 : 6.3, -1.1, lies)).applyMatrix4(boat.matrixWorld);
  forward.set(0, Math.sin(p - 0.02), -Math.cos(p - 0.02)).applyQuaternion(boat.quaternion);
  up.set(0, Math.cos(p), Math.sin(p)).applyQuaternion(boat.quaternion);
  // The eyes hold the horizon better than the deck does.
  camera.up.copy(up);
  camera.lookAt(camera.position.x + forward.x, camera.position.y + forward.y, camera.position.z + forward.z);
  camera.rotateZ(-roll * 0.55);
  camera.zoom = 1 + 0.45 * lies * ease(CHAPTERS[chapter].seen / 3 || 0);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();

  const flicker = isCalm ? 1 : 0.86 + 0.1 * Math.sin(time * 11) * Math.sin(time * 5.3) + 0.06 * Math.sin(time * 23);
  ember.intensity = mix(4.6, 0.6, dawn) * flicker;
  coals.material.color.setScalar(mix(1.1, 0.5, dawn) * flicker);
  sky.intensity = mix(mix(0.16, 0.05, cloudy), 1.15, dawn * dawn);
  sky.color.setRGB(mix(0.42, 0.75, dawn), mix(0.58, 0.68, dawn), mix(0.92, 0.85, dawn));
  sun.intensity = 3.2 * dawn * dawn;
  sun.position.copy(shared.sunward.value).multiplyScalar(20).add(new THREE.Vector3(0, 3.5, 0));

  if (chosen >= 0 && CHAPTERS[chapter].name === "rise") {
    const star = starAt(chosen);
    const [ra, dec] = [Math.atan2(star.y, star.x), Math.asin(star.z)];
    const rising = (ra - Math.acos(clamp(-Math.tan(latitude * RAD) * Math.tan(dec), -1, 1))) / RAD / 15;
    let passed = (((hours - rising) % 24) + 24) % 24;
    if (passed > 12) passed = 0;
    const at = thread.geometry.attributes.position;
    const m = new THREE.Matrix3();
    for (let i = 0; i <= 40; i++) {
      const d = star.clone().applyMatrix3(turnSky(m, latitude, hours - passed * (1 - i / 40)));
      at.setXYZ(i, d.x, d.y, d.z);
    }
    at.needsUpdate = true;
    thread.material.uniforms.shown.value = glow;
  } else thread.material.uniforms.shown.value = 0;

  const isMorning = CHAPTERS[chapter].name === "dawn" && since > 3;
  flock.visible = isMorning;
  if (isMorning) {
    const t = ((since - 3) / 13) % 1.6;
    for (const { bird, wings, off } of birds) {
      // From the island towards the canoe, close over the sail, and away behind it
      const way = 1 - t * 1.25 + off * 0.05;
      bird.position.set(-46 * way, 5.4 + 3 * way + Math.sin(time * 0.9 + off * 2) * 0.5 + off * 0.8, 1.2 + off * 1.7 - 9 * way * (off - 0.3));
      bird.rotation.set(0, -Math.PI / 2, Math.sin(time * 0.7 + off) * 0.2, "YXZ");
      const beat = Math.sin(time * 9.5 + off * 1.3) * (0.35 + 0.35 * Math.sin(time * 0.8 + off) ** 2);
      wings[0].rotation.z = -beat - 0.12;
      wings[1].rotation.z = beat + 0.12;
      bird.visible = t < 1.55;
    }
  }

  const u = outside.uniforms;
  u.inverse.value.copy(camera.projectionMatrixInverse).premultiply(new THREE.Matrix4().extractRotation(camera.matrixWorld));
  u.eye.value.copy(camera.position);
  u.eye.value.y = Math.max(1.2, camera.position.y);
  u.bow.value = h;
  u.speed.value = speed;
  u.sum.value = sum;
  u.swell.value = cloudy;
  u.ember.value = flicker * (1 - dawn);

  outside.reflect();
  renderer.setRenderTarget(whole);
  renderer.clear();
  renderer.render(scene, camera);
  let from = whole.texture;
  for (let i = 0; i < 4; i++) {
    blur.uniforms.from.value = from;
    blur.uniforms.by.value.set(i % 2 ? 0 : 1.5 / small[i].width, i % 2 ? 1.5 / small[i].height : 0);
    pass(blur, small[i]);
    from = small[i].texture;
  }
  last.uniforms.from.value = whole.texture;
  last.uniforms.near.value = small[1].texture;
  last.uniforms.wide.value = small[3].texture;
  last.uniforms.time.value = isCalm ? 0 : time;
  last.uniforms.light.value = mix(2.5, 1.0, ease(dawn * 1.6));
  last.uniforms.dark.value = dark;
  pass(last, null);
  sound.sail({ speed, right, heave: swing * 0.5 + 0.5, voices });
}

let before = performance.now();
let slow = 0;
let pace = 0;
let isStill = false;
function frame(at) {
  if (isStill) return;
  const took = Math.min(0.6, (at - before) / 1000);
  before = at;
  pace = mix(pace || took, took, 0.05);
  // A slow phone gets fewer pixels before it gets fewer pictures.
  slow = took > 0.03 ? slow + took : Math.max(0, slow - took * 2);
  if (slow > 1.6 && sharp > 0.6) {
    sharp *= 0.8;
    slow = 0;
    resize();
  }
  step(Math.min(0.1, took));
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/** For the tour: other chapters, faster time, and a sharp picture that stands still. */
globalThis.canoe = {
  go: (name) => go(CHAPTERS.findIndex((one) => one.name === name)),
  run(seconds) {
    for (let t = 0; t < seconds; t += 1 / 30) step(1 / 30);
  },
  look: () => ({ chapter: CHAPTERS[chapter].name, since, good, heading, course, right, pitch, latitude, hours, island: shared.island.value, dawn: shared.dawn.value, long: outside.trails.grown.value, pictures: Math.round(1 / pace), sharp }),
  where(star) {
    const d = starAt(STAR[star], outside.stars.century.value).applyMatrix3(turnSky(new THREE.Matrix3(), latitude, hours));
    return { height: Math.asin(d.y) / RAD, way: (Math.atan2(d.x, -d.z) / RAD + 360) % 360 };
  },
  still(value) {
    isStill = Boolean(value);
    if (value) sharp = value;
    resize();
    draw();
    draw();
    if (!value) requestAnimationFrame(frame);
  },
};
