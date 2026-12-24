// One street, and a sun that the finger moves through the days and the hours of a year.
import * as THREE from "three";
import { sound } from "./sound.js";
import { declination, evenings, RAD, sunAt, sunset } from "./sun.js";
import { cat, crowd, HALF, town, uniforms, WAY } from "./town.js";
import { language, speak, TOWNS, words } from "./words.js";

const clamp = (x, low = 0, high = 1) => Math.min(high, Math.max(low, x));
const mix = (a, b, t) => a + (b - a) * t;
const ease = (x) => ((x = clamp(x)), x * x * (3 - 2 * x));
const lerpTo = (dt, seconds) => 1 - Math.exp(-dt / seconds);
const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const isSmall = Math.min(innerWidth, innerHeight) < 600;

const line = document.querySelector("p");
const touch = document.querySelector("#sun");
const speaker = document.querySelector("#sound");
const dateLine = document.querySelector("#date");
const slider = document.querySelector("input");
const place = document.querySelector("output");
if (globalThis.ascent) globalThis.ascent.onLanguages((names) => (speak(names), label()));
else speak(navigator.languages);

// ---------------------------------------------------------------- the stage

const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector("canvas"), powerPreference: "high-performance" });
renderer.autoClear = false;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.shadowMap.autoUpdate = false;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, 1, 0.2, 900);
const sun = new THREE.DirectionalLight(0xffffff, 1);
sun.castShadow = true;
sun.shadow.mapSize.setScalar(isSmall ? 2048 : 4096);
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.035;
sun.shadow.radius = 1.6;
const sky = new THREE.HemisphereLight(0xffffff, 0x888888, 1);
scene.add(sun, sun.target, sky);
const { isLit, grow } = town(scene);
const inhabitants = crowd(scene, isSmall ? 64 : 84);
const { people } = inhabitants;
const pet = cat(scene);

const air = {
  toSun: uniforms.toSun,
  night: uniforms.night,
  low: { value: 0 }, // 1 when the sun touches the sea
  day: { value: 1 },
  time: { value: 0 },
  moment: { value: 0 },
  winter: { value: 0 },
  inverse: { value: new THREE.Matrix4() },
};
const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
  uniforms: air,
  depthTest: false,
  depthWrite: false,
  vertexShader: "uniform mat4 inverse;varying vec3 ray;void main(){vec4 p=inverse*vec4(position.xy,1.,1.);ray=p.xyz/p.w;gl_Position=vec4(position.xy,0.,1.);}",
  fragmentShader: `uniform vec3 toSun;uniform float night,low,day,time,moment,winter;varying vec3 ray;
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*noise(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.;a*=.5;}return s;}
float sq(float x){return x*x;}
vec3 heaven(vec3 d){float up=max(d.y,0.),s=max(dot(d,toSun),0.);
 vec3 high=mix(mix(vec3(.035,.22,.62),vec3(.16,.3,.56),winter),vec3(.16,.2,.47),low),edge=mix(mix(vec3(.4,.62,.78),vec3(.62,.7,.78),winter),vec3(1.25,.5,.2),low);
 vec3 c=mix(edge,high,pow(up,mix(.5,.42,low)));c=mix(c,vec3(.95,.38,.33),low*exp(-sq((up-.2)/.15))*.45);
 c*=mix(.03,1.,day);c+=vec3(.012,.022,.06)*(1.-day)*(1.2-up);
 // Clouds in broad strokes, like paint that was pulled with a flat brush
 vec2 q=vec2(atan(d.x,-d.z)*2.4+time*.006,up*9.);float cl=smoothstep(.5,.78,fbm(q*vec2(1.,1.3)+vec2(3.1,winter*2.))+.1*fbm(q*vec2(4.,26.)));
 cl*=smoothstep(.0,.07,up)*smoothstep(.95,.3,up);vec3 cc=mix(vec3(1.,.97,.9),vec3(1.6,.62,.3),low)*mix(.045,1.,day);cc=mix(cc,cc*vec3(.62,.55,.75),smoothstep(.35,.7,fbm(q*1.7+9.)));
 c=mix(c,cc,cl*.8);
 vec3 glow=mix(vec3(1.,.93,.74),vec3(1.9,.72,.2),low);c+=glow*(pow(s,9.)*.16+pow(s,90.)*.4+pow(s,900.)*1.1)*smoothstep(-.06,.02,toSun.y);
 c+=glow*smoothstep(.99968,.99976,s)*mix(9.,5.,low)*smoothstep(-.012,.0,d.y);
 float n=night;vec2 g=vec2(atan(d.x,-d.z),asin(clamp(d.y,-1.,1.)))*90.;vec2 cell=floor(g);float r=hash(cell);vec2 f=fract(g)-.5-(vec2(hash(cell+3.),hash(cell+7.))-.5)*.6;c+=vec3(.8,.9,1.)*step(.955,r)*exp(-dot(f,f)*90.)*n*(1.-cl)*1.1;
 return c;}
void main(){vec3 d=normalize(ray);vec3 c;
 if(d.y>0.)c=heaven(d);
 else{ // The sea at the end of the street
  float t=9./max(-d.y,.001);vec2 p=d.xz*t;float wave=fbm(vec2(p.x*.05,p.y*.16)+vec2(time*.05,time*.12))-.45;
  vec3 n=normalize(vec3(wave*.12,1.,wave*.3));vec3 r=reflect(d,n);r.y=abs(r.y)+.01;
  c=mix(mix(vec3(.02,.1,.16),vec3(.05,.24,.33),day)*(.2+.8*day),heaven(normalize(r)),.55);
  float path=exp(-sq((atan(d.x,-d.z)-atan(toSun.x,-toSun.z))*(9.+26.*smoothstep(0.,.05,-d.y))))*step(toSun.z,0.);
  c+=mix(vec3(1.,.95,.8),vec3(2.2,.8,.24),low)*path*smoothstep(.05,.3,wave+.18)*smoothstep(-.03,.03,toSun.y)*(1.1+1.4*moment);
  c=mix(c,heaven(vec3(d.x,.004,d.z)),smoothstep(-.012,0.,d.y)*.55);
 }
 // A headland on either side
 float a=atan(d.x,-d.z);float h=.018*smoothstep(.1,.5,abs(a+.03))*(.7+.6*noise(vec2(a*14.,1.)));c=mix(c,mix(vec3(.24,.32,.42),vec3(.5,.24,.3),low)*mix(.05,1.,day),smoothstep(h+.0012,h-.0012,d.y)*step(0.,d.y));
 gl_FragColor=vec4(c,1.);}`,
}));
backdrop.frustumCulled = false;
backdrop.renderOrder = -10;
scene.add(backdrop);

// Falling leaves or snow
const flakes = new THREE.Points(new THREE.BufferGeometry(), new THREE.ShaderMaterial({
  uniforms: { time: uniforms.clock, much: { value: 0 }, leafy: { value: 0 }, light: { value: new THREE.Color() }, scale: { value: 1 } },
  transparent: true,
  depthWrite: false,
  vertexShader: `uniform float time,much,leafy,scale;attribute float seed;varying float v;void main(){v=seed;vec3 p=position;float fall=mix(.9,.55,leafy)*(.7+seed*.6);p.y=mod(p.y-time*fall,14.);p.x+=sin(time*.8+seed*40.)*mix(.4,.9,leafy);p.z+=cos(time*.6+seed*30.)*.6;
   vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=mix(34.,60.,leafy)*scale/-q.z*(.6+seed*.7);if(fract(seed*17.)>much)gl_Position=vec4(9e9);}`,
  fragmentShader: "uniform float leafy;uniform vec3 light;varying float v;void main(){vec2 p=gl_PointCoord*2.-1.;p.y*=mix(1.,1.9,leafy);float r=dot(p,p);if(r>1.)discard;vec3 c=mix(vec3(1.),mix(vec3(.9,.45,.08),vec3(.7,.16,.05),fract(v*5.)),leafy);gl_FragColor=vec4(c*light,mix(smoothstep(1.,.3,r),1.,leafy)*.9);}",
}));
{
  const [spots, seeds] = [[], []];
  for (let i = 0; i < 1400; i++) {
    spots.push((Math.random() - 0.5) * 11, Math.random() * 14, 8 - Math.random() * 60);
    seeds.push(Math.random());
  }
  flakes.geometry.setAttribute("position", new THREE.Float32BufferAttribute(spots, 3));
  flakes.geometry.setAttribute("seed", new THREE.Float32BufferAttribute(seeds, 1));
}
flakes.frustumCulled = false;
scene.add(flakes);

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
const shader = (own, fragmentShader) => new THREE.ShaderMaterial({ uniforms: own, fragmentShader, depthTest: false, depthWrite: false, vertexShader: "varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}" });
const blur = shader({ from: { value: null }, by: { value: new THREE.Vector2() }, over: { value: 0 } }, "varying vec2 u;uniform sampler2D from;uniform vec2 by;uniform float over;void main(){vec3 c=vec3(0.);float n=0.;for(int i=-5;i<=5;i++){float w=exp(-float(i*i)/9.);vec3 s=min(texture2D(from,u+by*float(i)).rgb,vec3(8.));if(over>0.)s*=smoothstep(over,over+1.,max(s.r,max(s.g,s.b)));c+=s*w;n+=w;}gl_FragColor=vec4(c/n,1.);}");
const last = shader({ from: { value: null }, near: { value: null }, wide: { value: null }, light: { value: 1 }, dark: { value: 1 }, size: { value: new THREE.Vector2() }, moment: { value: 0 } }, `varying vec2 u;uniform sampler2D from,near,wide;uniform float light,dark,moment;uniform vec2 size;
  float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 c=texture2D(from,u).rgb+texture2D(near,u).rgb*.16+texture2D(wide,u).rgb*(.18+.08*moment);
  c*=light;float l=dot(c,vec3(.25,.6,.15));c=c*(1.+c*.12)/(1.+c*.62+l*.18);c=max(mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.14),0.);c*=1.-dark;
  c=pow(clamp(c,0.,1.),vec3(.4545));c=mix(c,c*c*(3.-2.*c),.3);
  // The tooth of the paper
  vec2 p=u*size;float g=noise(p*.55)*.5+noise(p*.23)*.5+hash(p)*.35-.67;c+=g*.035;vec2 d=u-.5;c*=1.-dot(d,d)*.28;gl_FragColor=vec4(c,1.);}`);

let sharp = Math.min(devicePixelRatio || 1, 1.75);
function resize() {
  renderer.setPixelRatio(sharp);
  renderer.setSize(innerWidth, innerHeight, false);
  const [w, h] = [Math.round(innerWidth * sharp), Math.round(innerHeight * sharp)];
  whole.setSize(w, h);
  small.forEach((one, i) => one.setSize(Math.max(1, w >> (i < 2 ? 2 : 4)), Math.max(1, h >> (i < 2 ? 2 : 4))));
  camera.aspect = innerWidth / innerHeight;
  camera.fov = camera.aspect < 0.8 ? 62 : camera.aspect > 1.9 ? 40 : 47;
  last.uniforms.size.value.set(innerWidth, innerHeight);
  flakes.material.uniforms.scale.value = h / 800;
}
addEventListener("resize", resize);
resize();

// ---------------------------------------------------------------- the year

let time = 0;
let latitude = 48;
let day = 96; // early in April, when the trees are in flower
let hour = 15.2;
let wantedHour = 15.2;
let wantedDay = 96;
let isRising = true; // whether lifting the sun goes on in the year
let shownDay = -99;
let moment = 0; // how near this is to the evening
let isFound = false;
let foundAt = -99;
let isAway = true; // whether it was another time since
let moved = 0;
let lifted = 0;
let idle = 0;
let act = 0; // 0 play, 1 search, 2 found, 3 free
let isGhost = false;
let finished = false;
const wrap = (x, by) => ((x % by) + by) % by;

/** Half a year up, half a year down: at the top and at the bottom the sun turns, as it does. */
function lift(amount) {
  const [top, bottom] = [172, 355];
  // In the south the sun is high when the north has winter.
  const isSouth = latitude < 0 ? -1 : 1;
  const up = amount * isSouth;
  lifted += Math.abs(amount);
  let d = wrap(wantedDay, 365);
  if (isRising) {
    const from = d >= bottom - 0.5 ? d - 365 : d;
    d = clamp(from + up, bottom - 365, top);
    if (d === top && up > 0) isRising = false;
  } else {
    d = clamp(d - up, top, bottom);
    if (d === bottom && up < 0) isRising = true;
  }
  wantedDay = d;
}

// ---------------------------------------------------------------- the words

let saying;
let until = 0;
const told = new Set();
function tell(name, seconds = 6, again = false) {
  if (told.has(name) && !again) return;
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
const nearest = () => TOWNS.reduce((best, one) => (Math.abs(one[0] - latitude) < Math.abs(best[0] - latitude) ? one : best));
function label() {
  speaker.textContent = isLoud ? words.soundOff : words.soundOn;
  touch.setAttribute("aria-label", words.help);
  slider.setAttribute("aria-label", words.latitude);
  if (saying) line.textContent = words[saying];
  shown = "";
}
let shown = "";
function tellDate() {
  const date = new Date(Date.UTC(2026, 0, 1 + Math.floor(wrap(day - 1, 365))));
  const minutes = Math.floor((wrap(hour, 24) * 60) / 5) * 5;
  const one = nearest();
  const town = Math.abs(one[0] - latitude) < 1.6 ? (language === "de" ? (one[2] ?? one[1]) : one[1]) : "";
  const now = `${words.date(date.getUTCDate(), date.getUTCMonth())}|${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}|${words.place(Math.round(latitude))}|${town}`;
  if (now === shown) return;
  shown = now;
  const [a, b, c, d] = now.split("|");
  dateLine.replaceChildren(Object.assign(document.createElement("b"), { textContent: a }), document.createTextNode(` ${b}`));
  place.replaceChildren(Object.assign(document.createElement("b"), { textContent: c }), document.createTextNode(d ? ` ${d}` : ""));
  slider.setAttribute("aria-valuetext", `${c} ${d}`);
}

// ---------------------------------------------------------------- the hands

let finger;
touch.onpointerdown = (event) => {
  if (finger || event.button > 0) return;
  sound.wake();
  touch.setPointerCapture(event.pointerId);
  finger = { id: event.pointerId, x: event.clientX, y: event.clientY };
  if (isGhost) {
    isGhost = false;
    wantedDay = day;
    wantedHour = hour;
  }
  idle = 0;
};
touch.onpointermove = (event) => {
  if (event.pointerId !== finger?.id) return;
  const [dx, dy] = [event.clientX - finger.x, event.clientY - finger.y];
  Object.assign(finger, { x: event.clientX, y: event.clientY });
  idle = 0;
  if (time - foundAt < 5) return;
  // Near the evening the sun sticks a little.
  const slow = 1 - 0.55 * moment;
  wantedHour += (dx / Math.max(420, innerWidth)) * (isSmall ? 15 : 13) * slow;
  lift((-dy / innerHeight) * 230 * slow);
  moved += Math.abs(dx) + Math.abs(dy);
};
touch.onpointerup = touch.onpointercancel = (event) => {
  if (event.pointerId === finger?.id) finger = undefined;
  sound.wake();
};
const keys = new Set();
touch.onkeydown = (event) => {
  if (!event.key.startsWith("Arrow")) return;
  event.preventDefault();
  sound.wake();
  keys.add(event.key);
  isGhost = false;
  idle = 0;
};
touch.onkeyup = (event) => keys.delete(event.key);
touch.onblur = () => keys.clear();
slider.oninput = () => {
  const from = latitude;
  latitude = Number(slider.value);
  if (from * latitude < 0 || (from === 0 && latitude < 0)) isRising = !isRising;
  idle = 0;
  isGhost = false;
  sound.wake();
};
slider.value = String(latitude);

// ---------------------------------------------------------------- the clock

const toSun = uniforms.toSun.value;
let isStill = false;
let isOdd = false;
const place3 = new THREE.Vector3();
let warmth = 0.5;

function step(dt) {
  time += dt;
  idle += dt;
  if (keys.size && time - foundAt > 5) {
    const slow = 1 - 0.6 * moment;
    wantedHour += ((keys.has("ArrowRight") ? 1 : 0) - (keys.has("ArrowLeft") ? 1 : 0)) * dt * 2.6 * slow;
    lift(((keys.has("ArrowUp") ? 1 : 0) - (keys.has("ArrowDown") ? 1 : 0)) * dt * 34 * slow);
    moved += dt * 160;
    idle = 0;
  }
  // Whoever does nothing sees a year go by, and at last the evening.
  if (idle > 7.5 && !finger && time - foundAt > 14) {
    isGhost = true;
    const t = idle - 7.5;
    const goal = evenings(latitude, WAY)[0];
    if (act < 2 && t > 13 && goal !== undefined) {
      wantedDay += (goal - wantedDay) * lerpTo(dt, 1.4);
      wantedHour += (sunset(latitude, goal, 0.9) - wantedHour) * lerpTo(dt, 1.7);
    } else {
      wantedHour += dt * (isCalm ? 0.7 : 1.5);
      wantedDay += dt * (act < 2 ? 4.5 : 1.6);
      if (wantedHour > 21.5) wantedHour = 5;
      isRising = wrap(wantedDay, 365) < 172 || wrap(wantedDay, 365) > 354;
    }
  }
  let turn = wantedDay - day;
  turn = wrap(turn + 182.5, 365) - 182.5;
  day = wrap(day + turn * lerpTo(dt, 0.16), 365);
  if (Math.abs(wantedHour - hour) > 12 && isGhost) hour = wantedHour;
  hour += (wantedHour - hour) * lerpTo(dt, 0.13);

  const where = sunAt(latitude, day, hour);
  const a = (where.way - WAY) * RAD;
  toSun.set(Math.sin(a) * Math.cos(where.height * RAD), Math.sin(where.height * RAD), -Math.cos(a) * Math.cos(where.height * RAD));

  // How near is this to the evening on which the street and the sun are one line?
  const off = wrap(where.way - WAY + 180, 360) - 180;
  const near = clamp(1 - Math.max(0, Math.abs(off) - 0.9) / 2.6) * clamp(1 - Math.max(0, Math.abs(where.height - 0.9) - 1.3) / 2.4) * (toSun.z < 0 ? 1 : 0);
  moment += (ease(near) - moment) * lerpTo(dt, 0.6);
  if (near > 0.72 && isAway && (act > 0 || moved > 250 || isGhost)) {
    foundAt = time;
    isAway = false;
    act = Math.max(act, 2);
    sound.bells();
    tell(isFound ? "twice" : "found", 5.5, true);
    if (isFound) told.add("twice");
    isFound = true;
  }
  if (near < 0.05 && time - foundAt > 8) isAway = true;
  // The evening is worth standing still for.
  if (time - foundAt < 5) {
    const goal = evenings(latitude, WAY).sort((x, y) => Math.abs(x - day) - Math.abs(y - day))[0];
    if (goal !== undefined) {
      wantedDay += (goal - wantedDay) * lerpTo(dt, 0.8);
      wantedHour += (sunset(latitude, goal, 1.5 - 0.22 * (time - foundAt)) - wantedHour) * lerpTo(dt, 0.8);
    }
  }

  seasons(dt, where);
  live(dt, where);

  // Words
  if (time > 1.2 && act === 0) tell("move", 60);
  if (saying === "move" && moved > 190) until = Math.min(until, time);
  if (act === 0 && moved > 420 && !saying && lifted < 60) tell("year", 30);
  if (saying === "year" && lifted > 60) until = Math.min(until, time);
  if (act === 0 && !saying && moved > 900 && lifted > 90 && time > 14) act = 1;
  if (act === 1) tell("find", 10);
  if (act === 2 && time - foundAt > 7 && !saying) (tell("twice", 5.5), (act = told.has("else") ? 3 : 2));
  if (act === 2 && told.has("twice") && !saying && time - foundAt > 13.5) (tell("else", 7), slider.classList.add("called"), (act = 3));
  if (act === 3 && time > until + 3 && !finished) {
    finished = true;
    globalThis.ascent?.finished().catch(console.warn);
  }
  if (!saying && act > 0 && time - foundAt > 9 && !finger) {
    if (sunset(latitude, day) === undefined) tell(sunAt(latitude, day, 12).height > 0 ? "always" : "never", 4);
  }
  if (saying && time > until) {
    line.classList.remove("shown");
    saying = undefined;
  }
  tellDate();
  sound.street({ height: where.height, hour: wrap(hour, 24), warmth, moment, time });
}

const rush = new THREE.Color();
function seasons(dt, { height }) {
  // The year of the place: -1 the middle of its winter, 1 of its summer, as strong as it is far from the equator
  const strength = clamp((Math.abs(latitude) - 14) / 22);
  const late = declination(wrap(day - 24, 365)) / 23.45; // warmth follows the sun some weeks behind
  const season = late * Math.sign(latitude || 1);
  const cold = clamp((Math.abs(latitude) - 24) / 36);
  warmth = clamp(0.95 - cold * 0.62 + season * strength * 0.46);
  const isSpring = Math.sign(declination(wrap(day + 5, 365)) - declination(wrap(day - 5, 365))) * Math.sign(latitude || 1) > 0;
  const snow = ease((0.2 - warmth) / 0.16);
  uniforms.snow.value += (snow - uniforms.snow.value) * lerpTo(dt, 0.35);
  const leaf = strength < 0.05 ? 1 : isSpring ? ease((season + 0.62) / 0.75) : ease((season + 0.86) / 0.5);
  const leafNow = mix(1, leaf, strength);
  const blossom = isSpring ? ease((season + 0.72) / 0.25) * (1 - ease((season + 0.12) / 0.34)) * strength : 0;
  const autumn = isSpring ? 0 : ease((0.3 - season) / 0.55) * strength;
  if (Math.abs(wrap(day - shownDay + 182, 365) - 182) > 0.7 || Math.abs(shownLatitude - latitude) > 0.5) {
    shownDay = day;
    shownLatitude = latitude;
    grow({ leaf: leafNow, blossom, autumn });
  }
  const falling = flakes.material.uniforms;
  const isLeafy = autumn > 0.3 && snow < 0.3;
  falling.leafy.value = isLeafy ? 1 : 0;
  falling.much.value = isLeafy ? 0.055 * ease(autumn * 1.6) * leafNow * 1.6 : snow > 0.45 ? 0.75 * snow : 0;

  // Light
  const low = Math.exp(-Math.max(0, height) / 9) * ease((height + 9) / 8);
  const day01 = ease((height + 7) / 10);
  const strong = ease((height + 0.9) / 2.8);
  uniforms.night.value = 1 - ease((height + 7) / 8);
  uniforms.clock.value = isCalm ? time * 0.4 : time;
  air.low.value = low;
  air.day.value = day01;
  air.winter.value = 1 - warmth;
  air.moment.value = moment;
  uniforms.moment.value = moment;
  air.time.value = isCalm ? time * 0.3 : time;
  rush.setRGB(1, mix(0.93, 0.4, low), mix(0.78, 0.1, low));
  sun.color.copy(rush);
  sun.intensity = strong * mix(7.4, 7.2, low) * (0.65 + 0.35 * ease(height / 14));
  uniforms.shine.value.copy(rush).multiplyScalar(strong * 2.2);
  sun.target.position.set(0, 3, -27);
  sun.position.copy(toSun).multiplyScalar(120).add(sun.target.position);
  // The shade is where the colour is.
  sky.color.setRGB(mix(0.5, 0.55, low), mix(0.62, 0.37, low), mix(1.02, 0.78, low)).multiplyScalar(mix(0.075, 1, day01));
  sky.groundColor.setRGB(mix(0.62, 0.62, low), mix(0.5, 0.33, low), mix(0.44, 0.42, low)).multiplyScalar(mix(0.05, 0.85, day01));
  sky.intensity = mix(1.2, 1.5, Math.max(low, 1 - warmth)) * (1 - 0.42 * moment);
  // Sun on one row of houses is thrown over to the other.
  const hits = strong * clamp(Math.abs(toSun.x) * 0.8 + toSun.y * 0.6) * (0.4 + 0.6 * clamp(toSun.y * 2.2));
  uniforms.bounce.value.copy(rush).multiplyScalar(hits * 0.62);
  falling.light.value.setRGB(mix(0.05, 1, day01), mix(0.06, 0.92, day01), mix(0.12, 0.95, day01)).multiplyScalar(1.1);
}
let shownLatitude = 99;

const spots = [];
for (let i = 0; i < 9; i++) for (const x of [-5.3, -2.8, 0, 2.8, 5.1]) spots.push([x, 1.5 - i * 2.1]);
let spot = [5.1, -9];
let looked = 0;
const animal = { x: 3.2, z: -6, turn: 0, phase: 0, sits: 1 };
function live(dt, { height }) {
  const isNight = height < -5;
  const isEvening = time - foundAt < 11 && time - foundAt > 0.4;
  const good = warmth < 0.62 ? 1 : -1; // looking for the sun, or for the shade
  const outside = isNight ? 0.12 : 0.42 + 0.3 * warmth;
  people.forEach((one, i) => {
    const isOut = isEvening || one.home < outside;
    // They come out of the doors, not out of the air: small at the wall, then full.
    if (isEvening && one.here < 0.03) one.x = Math.sign(one.x) * (HALF - 0.1);
    one.here += ((isOut ? 1 : 0) - one.here) * lerpTo(dt, isEvening ? 0.5 : 0.9);
    let speed = one.speed;
    let want = Math.sign(one.x) * (4.3 + one.lane * 1.2);
    let face = one.way > 0 ? 0 : Math.PI;
    if (isEvening && one.z < 2) {
      // Everybody stands in the street and looks at the sea.
      want = ((i * 0.618) % 1) * 7.6 - 3.8;
      const isThere = Math.abs(want - one.x) < 0.25;
      face = isThere ? Math.PI : Math.atan2(want - one.x, 0);
      speed = 0;
      one.x += clamp(want - one.x, -1, 1) * dt * 2.1;
      one.moving += ((isThere ? 0 : 1) - one.moving) * lerpTo(dt, 0.2);
    } else {
      if ((i + Math.floor(time * 2)) % 9 === 0 && !isNight) {
        const here = isLit(one.x, 1.4, one.z, toSun) ? 1 : -1;
        const there = isLit(-one.x, 1.4, one.z, toSun) ? 1 : -1;
        if (here !== good && there === good) one.crossing = -Math.sign(one.x);
      }
      if (one.crossing) {
        want = one.crossing * (4.3 + one.lane * 1.2);
        if (Math.abs(want - one.x) < 0.2) one.crossing = 0;
        face = Math.atan2((want - one.x) * 0.8, one.way);
      }
      one.x += clamp((want - one.x) * 1.2, -1, 1) * dt * 1.1;
      one.z += one.way * speed * dt;
      one.moving = 1;
      if (one.z > 7) one.z = -76;
      if (one.z < -77) one.z = 6;
    }
    let d = face - one.turn;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    one.turn += d * lerpTo(dt, 0.25);
    one.phase += dt * 5.4 * (speed || 1.2) * (one.moving || 0);
  });

  // The cat takes the nearest place in the sun, and in the heat of summer it takes the shade.
  looked += dt;
  if (looked > 0.4) {
    looked = 0;
    const wants = warmth < 0.93;
    const open = spots.filter(([x, z]) => isLit(x, 0.2, z, toSun) === wants);
    if (open.length && isLit(spot[0], 0.2, spot[1], toSun) !== wants) spot = open.reduce((best, one) => (Math.hypot(one[0] - animal.x, one[1] - animal.z) < Math.hypot(best[0] - animal.x, best[1] - animal.z) ? one : best));
    else if (!open.length) spot = [5.6, -9.3];
  }
  place3.set(spot[0] - animal.x, 0, spot[1] - animal.z);
  const far = place3.length();
  const isWalking = far > 0.06;
  animal.sits += ((isWalking ? 0 : 1) - animal.sits) * lerpTo(dt, 0.22);
  if (isWalking) {
    const go = Math.min(far, dt * (far > 3 ? 3.4 : 1.5));
    animal.x += (place3.x / far) * go;
    animal.z += (place3.z / far) * go;
    animal.phase += go * 9;
  }
  const goal = isWalking ? Math.atan2(place3.x, place3.z) : height > 0 ? Math.atan2(toSun.x, toSun.z) : 0.5;
  const d = Math.atan2(Math.sin(goal - animal.turn), Math.cos(goal - animal.turn));
  animal.turn += d * lerpTo(dt, 0.2);
  const s = ease(animal.sits);
  pet.group.position.set(animal.x, Math.abs(animal.x) > 4.15 ? 0.11 : 0.01, animal.z);
  pet.group.rotation.y = animal.turn;
  pet.body.rotation.x = Math.PI / 2 - s * 0.95;
  pet.body.position.set(0, mix(0.165, 0.15, s), mix(0, -0.03, s));
  pet.head.position.set(0, mix(0.235, 0.345, s), mix(0.23, 0.09, s));
  pet.ears.forEach((ear, i) => ear.position.set((i ? 1 : -1) * 0.045, pet.head.position.y + 0.088, pet.head.position.z - 0.005));
  pet.tail.forEach((ball, i) => {
    const k = i / 4;
    ball.position.set(mix(0, 0.13 * Math.sin(k * 2.2), s) + Math.sin(time * 1.6 + k * 2) * 0.012 * i, mix(0.2 + k * 0.17, 0.03, s), mix(-0.2 - k * 0.06, -0.13 + k * 0.13, s));
  });
  pet.legs.forEach((leg, i) => {
    leg.rotation.x = Math.sin(animal.phase + (i % 3 ? Math.PI : 0)) * 0.55 * (1 - s);
    leg.position.y = mix(0.14, i < 2 ? 0.16 : 0.05, s);
    leg.position.z = mix(i < 2 ? 0.13 : -0.13, i < 2 ? 0.075 : -0.05, s);
  });
}

function draw() {
  const isTall = camera.aspect < 0.8;
  const sway = isCalm ? 0 : Math.sin(time * 0.19) * 0.14;
  camera.position.set(-0.9 + sway, isTall ? 6.4 : 5.6, 9.5);
  camera.lookAt(isTall ? 0.05 : 0.15, isTall ? 5.7 : 5.3, -30);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  air.inverse.value.copy(camera.projectionMatrixInverse).premultiply(new THREE.Matrix4().extractRotation(camera.matrixWorld));
  // The shadow is drawn from the side the sun is on, and covers the street and no more.
  const box = sun.shadow.camera;
  const [wide, high] = [46, 46];
  if (box.right !== wide) Object.assign(box, { left: -wide, right: wide, top: high, bottom: -high, near: 1, far: 260 });
  box.updateProjectionMatrix();
  inhabitants.draw();
  // Every second picture is enough for the shadows, and half the work.
  isOdd = !isOdd;
  if (isOdd || isStill) renderer.shadowMap.needsUpdate = true;

  renderer.setRenderTarget(whole);
  renderer.clear();
  renderer.render(scene, camera);
  let from = whole.texture;
  for (let i = 0; i < 4; i++) {
    blur.uniforms.from.value = from;
    blur.uniforms.over.value = i ? 0 : 0.9;
    blur.uniforms.by.value.set(i % 2 ? 0 : 1.6 / small[i].width, i % 2 ? 1.6 / small[i].height : 0);
    pass(blur, small[i]);
    from = small[i].texture;
  }
  last.uniforms.from.value = whole.texture;
  last.uniforms.near.value = small[1].texture;
  last.uniforms.wide.value = small[3].texture;
  last.uniforms.light.value = mix(1.22, 1.75, uniforms.night.value);
  last.uniforms.moment.value = moment;
  last.uniforms.dark.value = 1 - ease(time / 1.2);
  pass(last, null);
}

let before = performance.now();
let slow = 0;
let pace = 0;
function frame(at) {
  if (isStill) return;
  const took = Math.min(0.6, Math.max(0.001, (at - before) / 1000));
  before = at;
  pace = mix(pace || took, took, 0.05);
  // A slow phone gets fewer pixels before it gets fewer pictures.
  slow = took > 0.03 ? slow + took : Math.max(0, slow - took * 2);
  if (slow > 1.6 && sharp > 0.75) {
    sharp *= 0.8;
    slow = 0;
    resize();
  }
  step(Math.min(0.1, took));
  draw();
  requestAnimationFrame(frame);
}
people.forEach((one) => ((one.here = one.home < 0.6 ? 1 : 0), (one.moving = 1)));
label();
requestAnimationFrame(frame);

/** For the tour: another day, faster time, and a sharp picture that stands still. */
globalThis.street = {
  set({ to = latitude, on = day, at = hour }) {
    latitude = to;
    slider.value = String(to);
    day = wantedDay = on;
    hour = wantedHour = at;
    isRising = on < 172 || on > 354;
    idle = -60;
    moved += 300;
  },
  run(seconds) {
    for (let t = 0; t < seconds; t += 1 / 30) step(1 / 30);
  },
  look: () => ({ day, hour, latitude, act, moment, isFound, height: sunAt(latitude, day, hour).height, way: sunAt(latitude, day, hour).way, out: people.filter((one) => one.here > 0.5).length, snow: uniforms.snow.value, warmth, cat: [animal.x, animal.z, isLit(animal.x, 0.2, animal.z, toSun)], pictures: Math.round(1 / pace), sharp }),
  evenings: () => evenings(latitude, WAY),
  still(value) {
    isStill = Boolean(value);
    if (value) sharp = value;
    resize();
    draw();
    if (!value) requestAnimationFrame(frame);
  },
};
