// Somebody's heart stands still, and only the hand of whoever is here moves it.
import * as THREE from "three";
import { flesh, HEART, measured, WOMB } from "./flesh.js";
import { sound } from "./sound.js";
import { speak, words } from "./words.js";

const clamp = (x, low = 0, high = 1) => Math.min(high, Math.max(low, x));
const mix = (a, b, t) => a + (b - a) * t;
const ease = (x) => ((x = clamp(x)), x * x * (3 - 2 * x));
const lerpTo = (dt, seconds) => 1 - Math.exp(-dt / seconds);
const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;

const line = document.querySelector("p");
const touch = document.querySelector("#heart");
const speaker = document.querySelector("#sound");
if (globalThis.ascent) globalThis.ascent.onLanguages((names) => (speak(names), label()));
else speak(navigator.languages);

// ---------------------------------------------------------------- the stage

const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector("canvas"), powerPreference: "high-performance" });
renderer.autoClear = false;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(30, 1, 0.02, 20);
const { group, uniforms: u, vessels, second, tick } = flesh(await measured("body.bin"));
scene.add(group);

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
// Behind everything a warm dark, as if somebody held a hand before a lamp
const behind = shader({ heart: { value: new THREE.Vector2(0.5, 0.5) }, glow: { value: 0 }, ratio: { value: 1 }, wide: { value: 0.4 } }, `varying vec2 u;uniform vec2 heart;uniform float glow,ratio,wide;
  void main(){vec2 d=(u-heart)*vec2(ratio,1.);float r=length(d);vec3 c=vec3(.003,.0018,.0032)+vec3(.026,.0052,.0045)*exp(-r*r/(wide*wide))*(.35+glow)+vec3(.007,.0026,.0042)*exp(-r*1.6);gl_FragColor=vec4(c,1.);}`);
const blur = shader({ from: { value: null }, by: { value: new THREE.Vector2() } }, "varying vec2 u;uniform sampler2D from;uniform vec2 by;void main(){vec3 c=vec3(0.);float n=0.;for(int i=-5;i<=5;i++){float w=exp(-float(i*i)/9.);c+=min(texture2D(from,u+by*float(i)).rgb,vec3(5.))*w;n+=w;}gl_FragColor=vec4(c/n,1.);}");
const last = shader({ from: { value: null }, near: { value: null }, wide: { value: null }, time: { value: 0 }, dark: { value: 1 } }, `varying vec2 u;uniform sampler2D from,near,wide;uniform float time,dark;
  vec3 film(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){vec3 c=texture2D(from,u).rgb+texture2D(near,u).rgb*.22+texture2D(wide,u).rgb*.24;vec2 d=u-.5;c*=1.-dot(d,d)*.9;c=film(c*1.12)*(1.-dark);
  c=mix(1.055*pow(c,vec3(1./2.4))-.055,c*12.92,step(c,vec3(.0031)));float g=fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5;gl_FragColor=vec4(c+g*.022,1.);}`);

let sharp = Math.min(devicePixelRatio || 1, 1.75);
function resize() {
  renderer.setPixelRatio(sharp);
  renderer.setSize(innerWidth, innerHeight, false);
  const [w, h] = [Math.round(innerWidth * sharp), Math.round(innerHeight * sharp)];
  whole.setSize(w, h);
  small.forEach((one, i) => one.setSize(Math.max(1, w >> (i < 2 ? 2 : 4)), Math.max(1, h >> (i < 2 ? 2 : 4))));
  camera.aspect = innerWidth / innerHeight;
  u.size.value.set(w, h);
  u.pixel.value = (h / (2 * Math.tan((camera.fov * Math.PI) / 360))) * 1;
  behind.uniforms.ratio.value = camera.aspect;
}
addEventListener("resize", resize);
resize();

// ---------------------------------------------------------------- the words

let time = 0;
let saying;
let until = 0;
const told = new Set();
function tell(name, seconds = 5, again = false) {
  if ((told.has(name) && !again) || saying === name) return;
  told.add(name);
  saying = name;
  until = time + seconds;
  line.textContent = words[name];
  line.classList.add("shown");
}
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

// ---------------------------------------------------------------- the heart

// hold: the hand does it. wait: the hand has let go. alive: it beats by itself. two: the other one. end: all of her.
let act = "hold";
let since = 0;
let isDown = false;
let squeeze = 0;
let wantedSqueeze = 0;
let dent = 0;
let fill = 0.55;
let flow = 0; // how much gets through, 0 to 1
let life = 0; // how far she has come back
let presses = [];
let pressed = 0;
let releasedAt = 0;
let pressedAt = -9;
let nextOwn = 0;
let own = [];
let nextSmall = 0;
let idle = 0;
let isHelped = false;
let rate = 0;
let near = 1;
const pulses = u.pulses.value.fill(-1);
const force = u.force.value;
let nextPulse = 0;

/** Blood goes out: as much as had flowed in, and only as fast as the hand allows. */
function push(strength) {
  const out = clamp((fill - 0.18) / 0.72) * strength;
  fill = mix(fill, 0.14, 0.85 * strength);
  pulses[nextPulse] = 0;
  force[nextPulse] = out;
  nextPulse = (nextPulse + 1) % pulses.length;
  return out;
}

function press(isMine = true) {
  if (isDown) return;
  isDown = true;
  if (act !== "hold" && act !== "wait") {
    // It beats without help now, and only answers.
    if (isMine) sound.beat(0.5);
    return;
  }
  const gap = time - pressedAt;
  pressedAt = time;
  if (isMine) {
    pressed++;
    idle = 0;
    isHelped = false;
  }
  if (act === "wait") {
    act = "hold";
    since = 0;
    life = Math.min(life, 0.93);
  }
  presses.push(time);
  presses = presses.filter((at) => time - at < 4).slice(-7);
  rate = presses.length > 2 ? (60 * (presses.length - 1)) / (presses.at(-1) - presses[0]) : 0;
  const out = push(1);
  // Between 100 and 120 a minute is best, and a little beside it is still good.
  const pace = gap > 3 ? 0.45 : ease((gap - 0.26) / 0.18) * (1 - 0.65 * ease((gap - 0.72) / 0.5));
  flow = Math.min(isMine ? 1 : 0.42, flow + out * (0.045 + 0.075 * pace) * (1 - flow * 0.35));
  sound.press(out);
}
function loose() {
  if (!isDown) return;
  isDown = false;
  releasedAt = time;
  if (act === "hold") sound.loose();
}

let finger;
const ray = new THREE.Raycaster();
function feel(x, y) {
  // Where the finger is on the heart. Beside it the nearest place on it is pressed.
  const centre = HEART.clone().project(camera);
  const [px, py] = [(x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2];
  const [dx, dy] = [(px - centre.x) * camera.aspect, py - centre.y];
  const distance = camera.position.distanceTo(HEART);
  const size = Math.tan((camera.fov * Math.PI) / 360) * distance;
  const r = Math.hypot(dx, dy) * size;
  const k = r > 0.036 ? 0.036 / r : 1;
  ray.setFromCamera(new THREE.Vector2(centre.x + (dx * k) / camera.aspect, centre.y + dy * k), camera);
  const at = ray.ray.at(distance - 0.042, new THREE.Vector3());
  u.touch.value.copy(at);
  u.look.value.copy(camera.position).sub(HEART).normalize();
}
touch.onpointerdown = (event) => {
  if (finger !== undefined || event.button > 0) return;
  finger = event.pointerId;
  touch.setPointerCapture(finger);
  sound.wake();
  feel(event.clientX, event.clientY);
  press();
};
touch.onpointerup = touch.onpointercancel = (event) => {
  if (event.pointerId !== finger) return;
  finger = undefined;
  sound.wake();
  loose();
};
touch.oncontextmenu = (event) => event.preventDefault();
const isKey = ({ key }) => key === " " || key === "Enter";
touch.onkeydown = (event) => {
  if (!isKey(event)) return;
  event.preventDefault();
  if (event.repeat) return;
  sound.wake();
  feel(innerWidth / 2, innerHeight / 2);
  press();
};
touch.onkeyup = (event) => isKey(event) && (event.preventDefault(), loose());
touch.onblur = () => finger === undefined && loose();
addEventListener("keydown", (event) => {
  if (event.key === " " && document.activeElement === document.body) touch.focus(), touch.onkeydown(event);
});

// ---------------------------------------------------------------- the clock

const eye = new THREE.Vector3();
const goal = new THREE.Vector3();
let far = 0.5;
let swing = 0;
let hush = 0;

function step(dt) {
  time += dt;
  since += dt;
  if (!isDown || isHelped) idle += dt;

  // Somebody who does nothing sees how it goes, but it does not get far.
  if (act === "hold" && idle > 5.5 && finger === undefined) {
    isHelped = true;
    const beat = 60 / 108;
    const at = (idle - 5.5) % beat;
    if (at < 0.2 && !isDown) (feel(innerWidth * 0.51, innerHeight * 0.47), press(false));
    else if (at >= 0.2 && isDown) loose();
  }

  const held = isDown && (act === "hold" || act === "wait") ? 1 : 0;
  // Its own beats
  if (act === "hold" && life > 0.72 && time > nextOwn && !isDown && time - releasedAt > 0.14 && time - pressedAt > 0.24) {
    nextOwn = time + mix(5.2, 2.6, (life - 0.72) / 0.28) + Math.random();
    beat(0.75);
    if (told.has("look") || life > 0.8) tell("twitch", 5);
  }
  if ((act === "alive" || act === "two" || act === "end") && time > nextOwn) {
    const first = act === "alive" && since < 5;
    nextOwn = time + (first ? mix(1.35, 0.9, since / 5) : 60 / 74);
    beat(1);
  }
  own = own.filter((at) => time - at < 0.7);
  let self = 0;
  for (const at of own) {
    const t = time - at;
    self = Math.max(self, t < 0.13 ? ease(t / 0.13) : 1 - ease((t - 0.2) / 0.3));
  }
  wantedSqueeze = Math.max(held, self * 0.92);
  squeeze += (wantedSqueeze - squeeze) * lerpTo(dt, wantedSqueeze > squeeze ? 0.045 : 0.085);
  dent += ((isDown ? 1 : 0) - dent) * lerpTo(dt, isDown ? 0.04 : 0.1);
  fill += (1 - fill) * (squeeze < 0.4 ? lerpTo(dt, act === "hold" && pressed + presses.length === 0 ? 9 : 0.2) : 0);

  const isSelf = act === "alive" || act === "two" || act === "end";
  if (isSelf) flow += (1 - flow) * lerpTo(dt, 3.5);
  else flow *= Math.exp(-dt / (time - pressedAt > 0.9 ? 2.6 : 9));
  if (act === "hold" && !isHelped) life = clamp(life + dt * (flow > 0.5 ? 0.021 + 0.019 * flow : -0.012));
  if (isSelf) life = Math.min(1.4, life + dt * 0.1);

  // The light runs out into her, and draws back from the far end first.
  const reach = 0.06 + 1.95 * ease(flow * 0.94) ** 1.25;
  u.reach.value += (reach - u.reach.value) * lerpTo(dt, reach > u.reach.value ? 1.1 : 1.7);
  for (let i = 0; i < pulses.length; i++) if (pulses[i] >= 0) {
    pulses[i] += dt * 1.55;
    force[i] *= Math.exp(-dt * 0.55);
    if (pulses[i] > 2) pulses[i] = -1;
  }

  acts(dt);

  if (saying && time > until) {
    line.classList.remove("shown");
    saying = undefined;
  }
  sound.choir(Math.round(1 + 7 * clamp(act === "wait" ? 0 : u.reach.value / 1.7)), act === "wait" ? 0.3 : 0.4 + 0.6 * clamp(life));
}

function beat(strength) {
  own.push(time);
  push(strength);
  sound.beat(strength);
}

function acts(dt) {
  if (act === "hold") {
    if (time > 1.4 && pressed === 0) tell("press", 90);
    if (pressed === 1 && saying === "press") (saying = undefined), tell("loose", 60);
    if (isDown && !isHelped && time - pressedAt > 1.3 && pressed > 1) tell("release", 3, true);
    if (pressed >= 3 && saying === "loose") until = Math.min(until, time + 0.6);
    if (!isHelped && pressed > 5 && !saying && time - pressedAt < 1.2) {
      if (rate && rate < 88) tell("faster", 4, true);
      else if (rate > 138) tell("slower", 4, true);
    }
    if ((saying === "faster" && rate >= 96) || (saying === "slower" && rate <= 124)) until = Math.min(until, time);
    if (pressed > 6 && time - pressedAt > 1.7 && !isDown && flow > 0.12) tell("stay", 4, true);
    if (saying === "stay" && time - pressedAt < 0.5) until = Math.min(until, time);
    if (flow > 0.52 && life > 0.2 && !saying) tell("look", 5);
    if (life >= 1 && !isHelped) {
      tell("now", 40, true);
      if (!isDown && time - pressedAt > 1.15) {
        act = "wait";
        since = 0;
        until = Math.min(until, time);
        own = [];
      }
    }
  } else if (act === "wait") {
    // The longest two seconds
    if (since > 2.1) {
      act = "alive";
      since = 0;
      nextOwn = time;
    }
  } else if (act === "alive") {
    if (since > 4.2) tell("beats", 5.5);
    if (since > 13.5) {
      act = "two";
      since = 0;
      nextSmall = time + 2.6;
    }
  } else if (act === "two") {
    if (since > 7.5) tell("two", 7);
    if (since > 17) {
      act = "end";
      since = 0;
    }
  } else {
    if (since > 5.5) tell("end", 9);
    if (since > 17 && since - dt <= 17) globalThis.ascent?.finished().catch(console.warn);
  }
  if (act === "two" || act === "end") {
    second.value += (1 - second.value) * lerpTo(dt, 2.4);
    if (time > nextSmall) {
      nextSmall += 60 / 152;
      tick.value = 1;
      sound.small(act === "two" ? clamp((since - 2) / 3) : 0.45);
    }
  }
  tick.value *= Math.exp(-dt / 0.09);
  hush += ((act === "two" ? ease((since - 2.5) / 4) : 0) - hush) * lerpTo(dt, 0.8);

  // The eye draws back as far as the light has come.
  const isTall = camera.aspect < 0.8;
  const width = Math.tan((camera.fov * Math.PI) / 360);
  const fit = (high, wide) => Math.max(high / 2 / width, wide / 2 / (width * camera.aspect));
  const closeUp = fit(0.235, 0.17);
  const bust = fit(0.86, 0.5);
  const body = fit(2.3, isTall ? 0.9 : 1.05);
  const seen = act === "hold" || act === "wait" ? ease((life - 0.12) / 0.5) * 0.92 : 1;
  let want = mix(closeUp, bust, seen);
  goal.copy(HEART).lerp(new THREE.Vector3(0, 0.6, -0.04), seen);
  if (act === "hold" || act === "wait") goal.y -= seen * 0.02;
  if (act === "alive") {
    const k = ease((since - 1.5) / 9);
    want = mix(bust, body, k);
    goal.set(0, mix(0.6, -0.12, k), -0.04);
  }
  if (act === "two") {
    want = fit(0.21, 0.13);
    goal.copy(WOMB).add(new THREE.Vector3(0, 0.012, 0));
  }
  if (act === "end") {
    want = body;
    goal.set(0, -0.12, -0.04);
  }
  if (isTall && act !== "two") goal.y -= want * 0.012;
  const slow = act === "two" || act === "end" ? 1.9 : 1.5;
  far += (want - far) * lerpTo(dt, slow);
  eye.lerp(goal, lerpTo(dt, slow));
  near = 1 - ease((far - closeUp * 1.08) / (bust * 0.75 - closeUp));
  swing = isCalm ? 0.12 : 0.12 + 0.2 * Math.sin(time * 0.17) * (1 - 0.35 * seen);
}
eye.copy(HEART);

function draw() {
  camera.position.set(eye.x + Math.sin(swing) * far, eye.y + far * 0.05, eye.z + Math.cos(swing) * far);
  camera.lookAt(eye);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  if (finger === undefined && !isHelped) u.look.value.copy(camera.position).sub(HEART).normalize();
  u.time.value = time;
  u.squeeze.value = squeeze;
  u.fill.value = clamp(fill) * (0.25 + 0.75 * clamp(life + flow * 0.8)) * (0.4 + 0.6 * clamp((pressed + presses.length) / 3));
  u.life.value = clamp(0.12 + flow * 0.7 + life * 0.5);
  u.dent.value = dent * (act === "hold" || act === "wait" ? 1 : 0.35) * (near > 0.02 ? 1 : 0);
  u.warm.value = dent * 0.35 + squeeze * 0.2;
  u.near.value = near;
  u.hush.value = hush;
  u.flutter.value = act === "hold" && !isCalm ? (1 - clamp(life * 2)) * 0.6 : 0;

  const middle = HEART.clone().project(camera);
  behind.uniforms.heart.value.set(middle.x / 2 + 0.5, middle.y / 2 + 0.5);
  behind.uniforms.glow.value = (1 - squeeze * 0.4) * clamp(flow + life * 0.4) * 1.4;
  behind.uniforms.wide.value = mix(0.34, 0.5, near);
  renderer.setRenderTarget(whole);
  renderer.clear();
  pass(behind, whole);
  renderer.render(scene, camera);
  let from = whole.texture;
  for (let i = 0; i < 4; i++) {
    blur.uniforms.from.value = from;
    blur.uniforms.by.value.set(i % 2 ? 0 : 1.6 / small[i].width, i % 2 ? 1.6 / small[i].height : 0);
    pass(blur, small[i]);
    from = small[i].texture;
  }
  last.uniforms.from.value = whole.texture;
  last.uniforms.near.value = small[1].texture;
  last.uniforms.wide.value = small[3].texture;
  last.uniforms.time.value = isCalm ? 0 : time;
  last.uniforms.dark.value = 1 - ease(time / 1.8);
  pass(last, null);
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
  if (slow > 1.6 && sharp > 0.95) {
    sharp *= 0.8;
    vessels.geometry.instanceCount *= 0.86;
    slow = 0;
    resize();
  }
  step(Math.min(0.1, took));
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/** For the tour: a hand that never tires, and a sharp picture that stands still. */
globalThis.heart = {
  pump(seconds, perMinute = 110) {
    for (let t = 0; t < seconds; t += 1 / 60) {
      const at = t % (60 / perMinute);
      if (at < 0.2 && !isDown) press();
      else if (at >= 0.2 && isDown) loose();
      step(1 / 60);
    }
    loose();
  },
  run(seconds) {
    for (let t = 0; t < seconds; t += 1 / 60) step(1 / 60);
  },
  look: () => ({ act, since, flow, life, rate, pressed, reach: u.reach.value, squeeze, fill, second: second.value, far, pictures: Math.round(1 / pace), sharp }),
  still(value) {
    isStill = Boolean(value);
    if (value) sharp = value;
    resize();
    draw();
    if (!value) requestAnimationFrame(frame);
  },
};
