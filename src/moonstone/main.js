// It Never Left: a stone in a hand, and many other hands that would like to have it.
import { Vector3 } from "three/src/math/Vector3.js";
import { clamp, createFilm, follow, isCalm, mix, outBack, outCubic, smooth, smoother } from "../../shared/together/film.js";
import { ANSWER, sound, THEME } from "../../shared/together/sound.js";
import { opening } from "../../shared/together/star.js";
import { createTeller } from "../../shared/together/tell.js";
import { createWords } from "../../shared/together/words.js";
import { mixPose, POSES } from "./hand/hand.js";
import { createKeys } from "./keys.js";
import { createStage, CROWD, RINGS } from "./stage.js";
import { voice } from "./voice.js";
import times from "./voice.json";
import { twoDoors } from "./doors.js";
import { twoLetters } from "./permission.js";
import { SPOKEN } from "./words.js";

const canvas = document.querySelector("canvas");
const stage = await createStage(canvas);
const { S } = stage;
const keys = createKeys();

// ---------------------------------------------------------------- the hand of the person

const hand = { at: undefined, x: 0, y: 0, lx: 0, ly: 0, lt: 0 };
let act = "opening";

const film = createFilm({
  // A phone has so many points that fewer of them are as sharp, and it stays cool.
  highest: Math.min(innerWidth, innerHeight) < 600 ? 1.6 : 1.8,
  resize(size) {
    stage.resize(size);
    for (const one of S.others) one.lay?.();
  },
  step(dt) {
    S.charge = follow(S.charge, S.chargeTo ?? 0, dt, 3.2);
    S.curl = follow(S.curl, S.isShut ? 1 : (S.curlTo ?? 0), dt, S.isShut ? 9 : 5);
    stage.step(dt);
    voice.turn(S.wake > 0.5 ? S.spin.length() : 0, dt, act === "crowd" ? 0.4 : 1);
    layLabels();
  },
  draw: () => film.isBlind || stage.draw(),
});
const words = createWords(film, sound, SPOKEN, () => queueMicrotask(name));
const teller = createTeller(film, sound, words, times);
const { tell } = teller;

// The stone may be turned at any time. Nothing in the film waits for it.
canvas.addEventListener("pointerdown", (event) => {
  film.touched();
  if (hand.at !== undefined) return;
  Object.assign(hand, { at: event.pointerId, lx: event.clientX, ly: event.clientY, lt: performance.now() });
  canvas.setPointerCapture?.(event.pointerId);
  canvas.classList.add("held");
  S.touched?.(event.clientX, event.clientY);
});
canvas.addEventListener("pointermove", (event) => {
  if (event.pointerType === "mouse" && hand.at === undefined) S.leanTo = [(event.clientX / film.W - 0.5) * 0.14, (0.5 - event.clientY / film.H) * 0.1];
  if (event.pointerId !== hand.at) return;
  const now = performance.now();
  const much = 1 / Math.max(70, stage.radius() * 0.95);
  const wanted = new Vector3((event.clientY - hand.ly) * much, (event.clientX - hand.lx) * much, 0).divideScalar(Math.max(8, now - hand.lt) / 1000);
  S.spin.lerp(wanted.clampLength(0, 9), 0.55);
  Object.assign(hand, { lx: event.clientX, ly: event.clientY, lt: now });
  S.touched?.(event.clientX, event.clientY, true);
});
for (const kind of ["pointerup", "pointercancel"]) canvas.addEventListener(kind, (event) => {
  if (event.pointerId !== hand.at) return;
  canvas.classList.remove("held");
  hand.at = undefined;
});
const stoneButton = Object.assign(document.createElement("button"), { type: "button", id: "stone", className: "touch" });
stoneButton.addEventListener("click", (event) => event.detail === 0 && ((S.spin.y += 2.4), film.touched()));
document.body.append(stoneButton);

// ---------------------------------------------------------------- what stands in the picture

/** Words that belong to a thing in the picture: `put` says where the thing is, `lines` what stands there, read again when the language changes. */
const labels = [];
function label(put, lines, className = "") {
  const box = Object.assign(document.createElement("p"), { className: `ask ${className}` });
  document.body.append(box);
  const one = { box, put, lines };
  labels.push(one);
  fill(one);
  layLabels();
  requestAnimationFrame(() => requestAnimationFrame(() => one.isGone || box.classList.add("shown")));
  return one;
}
function fill({ box, lines }) {
  box.replaceChildren(...lines().map((text, i) => Object.assign(document.createElement(i ? "small" : "b"), { textContent: text })));
}
function quiet(one) {
  if (!one || one.isGone) return;
  one.isGone = true;
  one.box.classList.remove("shown");
  setTimeout(() => (one.box.remove(), labels.splice(labels.indexOf(one), 1)), 700);
}
function layLabels() {
  for (const { box, put } of labels) {
    const { x, y } = put(film);
    const half = box.offsetWidth / 2 + 14;
    box.style.transform = `translate(${clamp(x, half, Math.max(half, film.W - half))}px, ${y}px) translate(-50%, -50%)`;
  }
  const { x, y } = stage.center();
  const r = Math.max(28, stage.radius());
  Object.assign(stoneButton.style, { left: `${x - r}px`, top: `${y - r}px`, width: `${r * 2}px`, height: `${r * 2}px` });
  if (sheet.isOut) laySheet();
}
function name() {
  if (!words.of) return;
  stoneButton.setAttribute("aria-label", words.of("stone"));
  labels.forEach(fill);
  if (sheet.key) fillSheet();
}

/** What the app hands in and gets back: the post itself, big enough to read. */
const sheet = { box: document.createElement("div"), at: { x: 0, y: 0, size: 1, light: 0 } };
sheet.box.className = "sheet";
sheet.box.innerHTML = '<p class="who"></p><p class="what"></p><p class="mark"><svg viewBox="-1.15 -1.15 2.3 2.3" aria-hidden="true"><path pathLength="1"/></svg><span></span></p><p class="decision"></p>';
document.body.append(sheet.box);
const part = (query) => sheet.box.querySelector(query);
function fillSheet() {
  const { key, app, mark } = sheet;
  part(".who").replaceChildren(Object.assign(document.createElement("b"), { textContent: words.of("apps")[app] ?? words.of(app) }), ` ${words.of("kinds")[key]}`);
  part(".what").textContent = words.of("posts")[key];
  const hello = papers[words.language]?.hello;
  if (hello) part(".mark path").setAttribute("d", hello.path);
  part(".mark span").textContent = words.of(mark ?? "signed");
  part(".decision").textContent = words.of(key === "letters" ? "no" : "yes");
}
function laySheet() {
  const { x, y, size, light } = sheet.at;
  const half = (sheet.box.offsetWidth * size) / 2 + 12;
  sheet.box.style.transform = `translate(${clamp(x, half, Math.max(half, film.W - half))}px, ${y}px) translate(-50%, -50%) scale(${Math.max(0.001, size)})`;
  sheet.box.style.opacity = light;
}
/** The way of the sheet: from one point to another, asked in every step. */
async function carry(seconds, from, to) {
  await film.during(seconds, (k) => {
    const e = smoother(k);
    const [a, b] = [from(), to()];
    sheet.at = { x: mix(a.x, b.x, e), y: mix(a.y, b.y, e) - Math.sin(k * Math.PI) * 18, size: mix(a.size, b.size, e), light: mix(a.light, b.light, e) };
  });
}
/** The figure of a signature as a line for the sheet: the same turning circles that the light draws in the hand. */
function drawn(figure) {
  const CIRCLES = 8;
  return [0, 1].map((line) => {
    const points = Array.from({ length: 220 }, (_, i) => {
      let [x, y] = [0, 0];
      for (let k = 0; k < CIRCLES; k++) {
        const [a, b, turns] = figure.subarray((line * CIRCLES + k) * 4);
        const [c, s] = [Math.cos((turns * i * Math.PI * 2) / 220), Math.sin((turns * i * Math.PI * 2) / 220)];
        x += a * c - b * s;
        y += a * s + b * c;
      }
      return `${x.toFixed(3)} ${(-y).toFixed(3)}`;
    });
    return `M${points.join("L")}Z`;
  }).join("");
}
const middle = () => ({ x: film.W / 2, y: film.H * (film.isTall ? 0.44 : film.H < 500 ? 0.36 : 0.35), size: 1, light: 1 });
const inStone = () => ({ ...stage.center(), size: 0.06, light: 0 });
const inHand = (one) => () => ({ ...stage.project(one.P), size: 0.14, light: 0 });

// ---------------------------------------------------------------- the other hands

// Palms face the stone when an app asks to use it.
const WIDE = {
  left: { at: [-.66, .52], side: -1 },
  right: { at: [.66, .52], side: 1 },
  farLeft: { at: [-.86, -.22], side: -1 },
  farRight: { at: [.86, -.22], side: 1 },
};
const TALL = {
  left: { at: [-.49, .816], side: -1 },
  right: { at: [.49, .816], side: 1 },
};
let count = 0;
function come(slot, { row = 1 + (count % 7), late = 0 } = {}) {
  const seed = ++count * 1.7;
  const one = { slot, row, seed, out: 1, light: 0, gold: 0, pen: 0, glow: 0, beam: 0, sign: 0, pose: mixPose(POSES.keep, POSES.ask, 0.3), roll: Math.sin(seed * 3) * 0.12, tilt: -0.42, bow: 0, P: new Vector3() };
  const lay = () => {
    const place = film.isTall && TALL[slot] || WIDE[slot];
    one.P.copy(stage.inPlane(...place.at)).setZ(.05);
    one.size = film.isTall ? Math.min(.81, film.W / film.H * 1.53) :
      clamp(film.W / film.H * .56, .74, .98);
    one.side = place.side;
  };
  one.words = () => ({
    x: film.W * (.5 + one.side * (film.isTall ? .25 : .334)),
    y: film.H * (film.isTall ? .365 : .595),
  });
  lay();
  one.lay = lay;
  S.others.push(one);
  const pan = one.P.x * 0.5;
  one.pan = clamp(pan, -0.8, 0.8);
  one.here = (async () => {
    if (late) await film.wait(late);
    voice.come(one.pan);
    await film.during(1.35, (k) => {
      one.out = 1 - outCubic(k);
      one.light = smooth(k * 1.4);
      one.pose = mixPose(POSES.keep, POSES.ask, smoother(clamp(k * 1.3 - 0.2)));
    });
  })();
  return one;
}
async function leave(one, { seconds = 1.5, isGlad = true } = {}) {
  const from = one.pose;
  await film.during(0.75, (k) => (one.bow = Math.sin(smooth(k) * Math.PI * 0.5) * 0.42));
  await film.during(seconds, (k) => {
    const e = smoother(k);
    one.out = e;
    one.light = 1 - smooth(clamp(k * 1.25 - 0.25));
    one.glow = (one.glow || 0) * (k > 0.6 ? 0.94 : 1);
    one.bow = 0.42 * (1 - e);
    if (!isGlad) one.pose = mixPose(from, POSES.keep, e * 0.6);
  });
  S.others.splice(S.others.indexOf(one), 1);
}
/** The beam goes through the stone and writes the sign into the open hand. */
async function write(one, { sign, notes }) {
  one.sign = sign;
  one.glow = 1;
  voice.write(one.pan, notes);
  await film.during(isCalm ? 1 : 1.45, (k) => {
    one.pen = Math.max(0.001, k);
    one.beam = smooth(k * 8) * (1 - smooth((k - 0.9) / 0.1));
    one.gold = smooth(k * 1.2);
    S.flash = 1 + 0.5 * Math.sin(Math.PI * k);
  });
  one.beam = 0;
  await film.during(0.35, (k) => (one.glow = 1 + 1.6 * Math.sin(k * Math.PI)));
}

// What is asked for is a real draft of a Nostr event. The two that go too far are no drafts at all.
const drafts = (language) => ({
  hello: { kind: 1, content: SPOKEN[language].posts.hello },
  sale: { kind: 1, content: SPOKEN[language].posts.sale },
  picture: { kind: 20, content: "Fog over the gorge.", tags: [["title", "This morning"]] },
  song: { kind: 7, content: "❤" },
  bread: { kind: 1, content: "Tomás, two loaves for tomorrow, please." },
  follow: { kind: 3, content: "", tags: [["p", "0".repeat(64)]] },
  give: { kind: 22242, content: "" },
});
const events = [];
const papers = {};
const diagrams = [];
const DRAWINGS = [{ kind: 1063, content: "Footbridge, side view. Checked." }, { kind: 1063, content: "Joint of the two main beams. Checked." }];
let rowsDone = 0;
async function prepare() {
  const { me, plumb } = await keys.shapes;
  const of = (bytes, i) => bytes[i] / 255;
  const angle = of(me, 0) * Math.PI * 2;
  S.shape = [0.55 + 0.45 * Math.cos(angle), 0.75 * Math.sin(angle * 0.5), of(me, 1) * 6.28, of(me, 2) * 6.28];
  S.smallShape = [of(plumb, 0) - 0.5, of(plumb, 1), of(plumb, 2) * 6.28, of(plumb, 3) * 6.28];
  // A local film prop for each translation. The signed contents are the
  // same words that appear on the two sheets after a language change.
  for (const language of ["de", "en"]) {
    papers[language] = {};
    for (const [key, draft] of Object.entries(drafts(language))) {
      if (language === "en" && !["hello", "sale"].includes(key)) continue;
      const { event, figure } = await keys.sign(draft);
      papers[language][key] = { path: drawn(figure), index: rowsDone, event };
      stage.write(rowsDone++, figure);
      events.push(event);
    }
  }
  for (const draft of DRAWINGS) {
    const { event, figure } = await keys.sign(draft, "plumb");
    diagrams.push(rowsDone);
    stage.write(rowsDone++, figure);
    events.push(event);
  }
  // Plumb's stone does not sign a letter: this comes back empty.
  S.refused = (await keys.sign({ kind: 1, content: "Dear Ida" }, "plumb")).event === undefined;
  for (let i = 0; i < CROWD; i++) {
    const { event, figure } = await keys.sign({ kind: 1, content: `${i + 1}`, created_at: 1798146000 + i });
    stage.write(32 + i, figure);
    events.push(event);
  }
  S.isSigned = true;
}
const signing = prepare();

// ---------------------------------------------------------------- the film

/** An app hands in a sheet. The decision is Nora’s, shown on the paper. */
async function request(one, { app, key, wanted = "yes", ask, notes = [62, 66, 69], lines }) {
  Object.assign(sheet, { key, app, mark: "signed", isOut: true });
  fillSheet();
  sheet.box.classList.remove("signed", "refused", "decided");
  void sound.cue("page", { level: 0.62 });
  sound.air({ from: 1800, to: 900, seconds: 0.7, loud: 0.05, attack: 0.2, pan: one.pan });
  const first = lines?.[0] && tell(lines[0]);
  await carry(1.2, inHand(one), middle);
  await first;
  if (ask) teller.steps(["s1", "s2", "s3"], 2);
  const answer = wanted;
  film.asks = key;
  if (lines?.[1]) {
    const line = tell(lines[1]);
    await film.wait(teller.at(lines[1], words.language === "de" ? "erlaubt" : "permission"));
    sheet.box.classList.add("decided");
    await line;
  } else {
    await film.wait(0.65);
    sheet.box.classList.add("decided");
    await film.wait(1.05);
  }
  film.asks = undefined;
  sound.note("wood", answer === "yes" ? 62 : 50, { loud: 0.3 });
  await film.wait(0.35);
  if (answer === "yes") {
    if (ask) teller.steps(["s1", "s2", "s3"], 3);
    S.chargeTo = 1;
    await carry(0.8, middle, inStone);
    ring(1.6, 0.8);
    voice.gather(1);
    sheet.box.classList.add("signed");
    const third = lines?.[2] && tell(lines[2]);
    await film.wait(0.35);
    await carry(0.9, inStone, middle);
    S.chargeTo = 0;
    await film.wait(isCalm ? 1.2 : 1.9);
    void carry(1, middle, inHand(one));
    await film.wait(0.6);
    await write(one, { sign: papers[words.language].hello.index, notes });
    const open = one.pose;
    void film.during(0.6, (k) => (one.pose = mixPose(open, POSES.keep, smoother(k) * 0.82)));
    await third;
  } else {
    sheet.box.classList.add("refused");
    S.isShut = true;
    voice.shut();
    await film.wait(0.5);
    void carry(1.1, middle, () => ({ ...inHand(one)(), light: 0 }));
    await film.wait(0.6);
    S.isShut = false;
    voice.open();
  }
  sheet.isOut = false;
  sheet.box.style.opacity = 0;
  return answer;
}
/** A thin ring of light that goes out from the stone. */
function ring(to, light, color = [1, 0.66, 0.28]) {
  if (isCalm) return;
  const one = { k: 0, light: 0, size: to, color };
  S.rings.push(one);
  void film.during(1.3, (k) => ((one.k = mix(0.25, 0.95, outCubic(k))), (one.light = light * 0.5 * (1 - k) ** 1.6))).then(() => S.rings.splice(S.rings.indexOf(one), 1));
}
const near = () => (film.isTall ? Math.max(2.2, 1.58 / (film.W / film.H)) : 1.75);
const table = () => (film.isTall ? 10 : 6.5);


/** Where the words of a hand stand: under its fingers, and never on the words of the film. */
const byHand = (one) => () => one.words();
const APPS = ["mail", "shop", "photo", "music"];

/** The thing everybody knows: a password here, a password there. */
async function passwords() {
  act = "passwords";
  Object.assign(S, { wake: 0, grow: 0, dist: table(), distTo: table(), at: film.isTall ? [0, -0.46] : [0, -0.24], atTo: film.isTall ? [0, -0.46] : [0, -0.24], pane: 1.3 });
  // The stone is not there yet.
  S.pull.set(0, -30, 0);
  teller.ready("many", "cracked", "nostr");
  await opening(film, { to: () => ({ x: film.W / 2, y: film.H * 0.45, size: 20 }), hold: 0.7, seconds: 1.1 });
  sound.mood("alone", { loud: 0.42, open: 460, seconds: 2 });
  const slots = film.isTall || film.W < 700 ? ["left", "right"] : ["left", "right", "farLeft", "farRight"];
  const all = slots.map((slot, i) => come(slot, { row: 1 + i, late: i * .5 }));
  const doors = twoDoors(film, stage, all);
  for (const [i, one] of all.entries()) {
    void one.here.then(() => {
      one.label = label(byHand(one), () => [words.of("apps")[APPS[i]], words.of("password") + " ••••••••"], "account");
      one.lay();
    });
  }
  await tell("many", { rest: 0.7 });
  const bad = all[1];
  const said = tell("cracked", { rest: 0.6 });
  await film.wait(1.9);
  // One of them is broken into, and what comes out of it says it is you.
  sound.thump({ note: 33, loud: 0.5, seconds: 1.2 });
  sound.mood("tense", { loud: 0.5, open: 420, seconds: 0.6 });
  doors.leaked();
  bad.label.lines = () => [words.of("apps")[APPS[1]], words.of("broken")];
  fill(bad.label);
  bad.label.box.classList.add("bad");
  bad.gold = 0.7;
  await film.wait(0.92);
  const mail = all[0];
  mail.label.lines = () => [words.of("apps").mail, words.of("risk")];
  fill(mail.label);
  mail.label.box.classList.add("bad");
  mail.gold = 0.54;
  await said;
  void doors.leave();
  for (const one of all) quiet(one.label), void leave(one, { isGlad: false });
  await film.wait(0.9);
}
/** The one key. */
async function key() {
  act = "key";
  teller.ready("both", "danger", "ask", "need");
  S.pull.set(0, 0, 0);
  S.ease = 1;
  S.dist = S.distTo = near();
  S.at = [0, 0.16];
  S.atTo = [0, 0.16];
  sound.mood("night", { loud: 0.45, open: 560, seconds: 3 });
  sound.note("bowl", 50, { loud: 0.3, wet: 0.9 });
  void film.during(3.2, (k) => {
    S.wake = smoother(clamp(k * 1.35 - 0.1));
    S.flash = 0.25 + 0.75 * smooth(k * 1.2 - 0.2);
    S.core = 1.6 - 0.6 * smooth(k);
    S.pane = 1.3 + 1.3 * smooth(k);
  });
  S.spin.set(0.1, 0.9, 0);
  void sound.cue("opal", { level: 0.84 });
  await tell("nostr", { rest: 0.4 });
  const mine = label(() => ({ x: film.W / 2, y: stage.center().y - stage.radius() * 1.28 }), () => [words.of("key")], "key");
  sound.note("glass", 74, { loud: 0.14, wet: 0.9 });
  S.toBlue = 1;
  await tell("both", { rest: 0.8 });
  S.toBlue = 0;
  await tell("danger", { rest: 0.5 });
  return mine;
}
/** Every app would like to have it. */
async function everybody(mine) {
  act = "everybody";
  teller.ready("stepOne", "stepTwo", "stepThree");
  S.ease = 1.15;
  S.settle = 1.1;
  S.distTo = table();
  S.atTo = film.isTall ? [0, -0.46] : [0, -0.24];
  sound.mood("alone", { loud: 0.4, open: 420, seconds: 2 });
  mine.put = () => { const { x, y } = stage.center(); const far = stage.radius(); return { x: x + far * (film.isTall ? 2.35 : 2.2), y: y + far * (film.isTall ? 0.9 : 0.75) }; };
  void film.during(3.4, (k) => ((S.grow = 0.25 + 4 * smoother(k)), (S.pane = 2.6 - 1.3 * smooth(k))));
  await film.wait(1.6);
  const all = ["left", "right"].map((slot, i) => {
    const one = come(slot, { row: 1 + i, late: i * .7 });
    void one.here.then(() => {
      one.label = label(byHand(one), () => [words.of("apps")[i ? "photo" : "chat"], words.of("give")], "request");
    });
    return one;
  });
  await tell("ask", { rest: 1.6 });
  await tell("need", { rest: 0.4 });
  const [first, ...others] = all;
  for (const one of others) quiet(one.label), void leave(one, { isGlad: false });
  quiet(first.label);
  return first;
}
/** How it works, in three steps, with a real signature. */
async function steps(first) {
  act = "steps";
  sound.mood("open", { loud: 0.5, open: 760, seconds: 1.5 });
  await film.until(() => !!papers.en?.sale);
  teller.steps(["s1", "s2", "s3"], 1);
  await request(first, { app: "chat", key: "hello", ask: true, lines: ["stepOne", "stepTwo", "stepThree"], notes: [62, 69, 74] });
  await film.wait(0.6);
  teller.noSteps();
  void leave(first);
  await film.wait(0.7);
}
async function scope() {
  act = "scope";
  const pair = ["hello", "sale"];
  const ink = papers[words.language];
  const requests = pair.map((name) => ({ name, app: "chat", kind: ink[name].event.kind }));
  const sheet = twoLetters(film, words, requests, (language) => pair.map((name) => papers[language][name].path));
  film.decisions = sheet.decisions;
  await sheet.fade(1);
  const second = tell("second", { rest: 0.6 });
  await film.wait(Math.max(0, teller.at("second", words.language === "de" ? "Ich" : "I’m") - 0.7));
  void sound.cue("page");
  await sheet.set("second", 0.72);
  await second;
  const scope = tell("scope", { rest: 0.83 });
  await film.wait(teller.at("scope", words.language === "de" ? "Dieselbe App" : "Same app"));
  void sound.cue("wood");
  await sheet.set("seal", 0.86);
  await scope;
  const single = tell("once", { rest: 1.24 });
  void sound.cue("page", { level: 0.82 });
  void sheet.set("back", 1.05);
  await film.wait(teller.at("once", words.language === "de" ? "einen Auftrag" : "this request"));
  sound.note("bowl", 71, { loud: 0.16, pan: 0.3 });
  await sheet.set("limit", 1.28);
  await single;
  await sheet.fade(0);
  sheet.remove();
}
async function tooMuch() {
  act = "tooMuch";
  teller.ready("tooMuch", "nothing", "agent");
  sound.mood("tense", { loud: 0.4, open: 420, seconds: 1.5 });
  const one = come("right", { row: 2 });
  await one.here;
  const answer = await request(one, { app: "shop", key: "letters", wanted: "no", lines: ["tooMuch"] });
  sound.mood("warm", { loud: 0.5, open: 800, seconds: 1.4 });
  if (answer === "no") await tell("nothing", { rest: 0.5 });
  void leave(one, { isGlad: answer === "yes" });
  await film.wait(0.6);
}
async function agent(mine) {
  act = "agent";
  quiet(mine);
  teller.ready("agent", "hundred");
  sound.mood("night", { loud: 0.45, open: 520, seconds: 2 });
  const tall = film.isTall;
  S.ease = 0.9;
  S.atTo = tall ? [0, -0.5] : [-0.42, -0.36];
  void film.during(2.5, (k) => (S.sleep = 0.6 * smoother(k)));
  const isLow = film.H < 500 && !tall;
  const lay = stage.inPlane(...(tall ? [-0.3, 0.5] : isLow ? [0.5, 0.54] : [0.3, 0.45]));
  const size = tall ? 0.85 : isLow ? 0.8 : 0.88;
  Object.assign(S.plumb, { x: lay.x, y: lay.y + 2.2, z: 0.3, size, work: 0, come: 0, sheets: [] });
  await film.during(2, (k) => ((S.plumb.come = smooth(k * 2)), (S.plumb.y = lay.y + 2.2 * (1 - outBack(k, isCalm ? 0 : 0.7)))));
  [74, 78, 81].forEach((note, i) => sound.note("glass", note, { loud: 0.07, late: i * 0.2, pan: 0.3 }));
  const at = (dx, dy) => () => { const p = stage.project(new Vector3(S.plumb.x + dx, S.plumb.y + dy, 0.3)); return { x: p.x, y: p.y }; };
  const his = [
    label(at(size * (tall ? 1.05 : 0.95), size * 0.42), () => [words.of("plumb")]),
    label(at(size * (tall ? 1 : 0.95), -size * 0.6), () => [words.of("plumbKey"), words.of("plumbMay")], "key"),
  ];
  const story = tell("agent", { rest: 0.96 });
  await film.wait(teller.at("agent", words.language === "de" ? "So sieht" : "Ida can") - 0.36);
  his.forEach(quiet);
  const target = stage.inPlane(...(tall ? [0.18, 0.02] : [0.27, 0.014]));
  const radius = Math.min(tall ? 0.67 : 0.91, S.distTo * 0.254 * film.W / film.H * 0.54);
  const drawing = { x: target.x, y: target.y, z: 0.44, size: radius, paper: 0, sign: diagrams[0], light: 0, lit: 0, pen: 0, beam: 0, roll: -0.07 };
  S.plumb.sheets = [drawing];
  void sound.cue("page", { level: 0.45 });
  await film.during(0.75, (k) => {
    drawing.y = target.y - (isCalm ? 0 : 0.38 * (1 - smooth(k)));
    drawing.light = smooth(k);
  });
  voice.write(0.3, [69, 74, 76]);
  await film.during(1.31, (k) => {
    drawing.beam = S.plumb.work = Math.sin(k * Math.PI);
    drawing.pen = smooth(k);
    drawing.lit = 0.6 + 0.3 * drawing.beam;
  });
  await story;
  await film.during(0.6, (k) => (drawing.light = 1 - smooth(k)));
  S.plumb.sheets.length = 0;
  void film.during(1.6, (k) => ((S.plumb.y = lay.y + 2.6 * smoother(k)), (S.plumb.come = 1 - smooth(k * 1.4 - 0.4))));
  S.isShut = true;
  await film.wait(1);
}
async function crowd() {
  act = "crowd";
  await film.until(() => S.isSigned, 4);
  sound.hush(0.5);
  words.hush();
  S.ease = 1;
  S.atTo = film.isTall ? [0, 0.1] : [0, 0.06];
  S.distTo = table() * 0.72;
  teller.ready("name", "keeps", "take", "next");
  await film.wait(1.2);
  // Two seconds of nothing. Then the hand opens, and we fall back.
  S.isShut = false;
  S.crowd.lit.fill(0);
  void film.during(2, (k) => (S.sleep = 1 - k));
  voice.open();
  S.ease = isCalm ? 3 : 0.42;
  S.distTo = film.isTall ? 27 : 20.5;
  void film.during(isCalm ? 2 : 8.4, (k) => (S.crowd.come = k));
  void film.until(() => ((S.crowd.turn = (S.crowd.turn ?? 0) + (isCalm ? 0 : 0.00045)), act !== "crowd"));
  await film.wait(1.3);
  sound.thump({ note: 38, loud: 0.7, seconds: 2.4 });
  const beat = 0.72;
  const notes = [...THEME, ...ANSWER];
  sound.mood("home", { loud: 0.75, open: 900, seconds: 3 });
  for (let i = 0; i < RINGS.length; i++) {
    sound.note("bowl", notes[i], { loud: 0.4, wet: 0.9, pan: Math.sin(i * 1.9) * 0.4 });
    sound.note("glass", notes[i] + 12, { loud: 0.06 + i * 0.008, wet: 1, pan: -Math.sin(i * 1.9) * 0.6 });
    if (i % 4 === 0) sound.thump({ note: 38, loud: 0.5, seconds: 1.6 });
    void film.during(1.25, (k) => (S.crowd.lit[i] = smooth(k)));
    sound.mood(["home", "home", "warm", "warm", "lift", "lift", "hope", "home"][i], { loud: 0.75 + i * 0.03, open: 900 + i * 260, seconds: 0.8 });
    await film.wait(i === 3 ? beat * 1.5 : beat);
  }
  ring(9, 0.9);
  // Every sign answers to a finger.
  let last = -1;
  S.touched = (x, y, isMove) => {
    let best = Math.min(film.W, film.H) * 0.12;
    let found = -1;
    for (const one of stage.crowd) {
      if (!one.m) continue;
      const p = stage.project(new Vector3(0, 0.47, 0.2).applyMatrix4(one.m));
      const d = Math.hypot(p.x - x, p.y - y);
      if (d < best) [best, found] = [d, one.i];
    }
    if (found < 0 || (isMove && found === last)) return;
    last = found;
    sound.note("glass", [74, 78, 81, 83, 86, 88][found % 6], { loud: 0.1, wet: 0.9, pan: (x / film.W) * 2 - 1 });
    void film.during(1.4, (k) => (S.crowd.touched[found] = (1 - k) ** 2));
  };
  await film.wait(1.6);
  void film.during(1, (k) => (S.shade = 0.88 * smooth(k)));
  await tell("hundred", { rest: 0.8 });
}
/** The right to revoke, illustrated on a slab of dark stone. */
async function box() {
  act = "box";
  S.touched = undefined;
  sound.mood("open", { loud: 0.45, open: 700, seconds: 1.5 });
  S.ease = isCalm ? 2 : 0.9;
  await film.during(1.8, (k) => ((S.crowd.come = 1 - smoother(k)), (S.shade = 0.88 * (1 - k))));
  S.crowd.come = 0;
  const lay = () => {
    S.distTo = film.isTall ? 9.4 : 6.2;
    S.atTo = film.isTall ? [0, -0.52] : [-0.6, -0.3];
    const hx = (S.distTo * 0.268 * film.W) / film.H;
    if (film.isTall) stage.laySlab("tall", stage.inPlane(0, 0.4).setZ(0.2), Math.min(hx * 0.84, 1.27), 0, -0.06, words.language);
    else stage.laySlab("wide", stage.inPlane(0.27, 0.18).setZ(0.1), Math.min(hx * 0.60, 1.72), -0.13, -0.03, words.language);
  };
  lay();
  voice.write(0.3, [62, 66, 69, 74]);
  void film.until(() => (act === "box" && lay(), act !== "box"));
  void film.during(1.1, (k) => (S.slab.come = smooth(k)));
  void film.during(2.4, (k) => (S.slab.sweep = smoother(k)));
  const naming = tell("name", { rest: 0.3 });
  await film.wait(Math.max(0, teller.at("name", words.language === "de" ? "Zugang" : "access") - 1.75));

  // The film presses the button itself, taking back an app’s access for the future.
  await film.during(2, (k) => (S.slab.press = 0.45 + 0.4 * Math.sin(k * 9)));
  S.slab.press = 2.2;
  sound.note("bowl", 62, { loud: 0.3, wet: 0.9 });
  void film.during(1.6, () => (S.slab.press *= 0.97));
  await film.during(1.5, (k) => (S.slab.changed = smoother(k)));
  await naming;
  await tell("keeps", { rest: 0.73 });
  act = "close";
  void film.during(1.2, (k) => (S.slab.come = 1 - smooth(k)));
  S.atTo = [0, 0.16];
  S.distTo = film.isTall ? 7 : 4.9;
  await film.wait(1.4);
}
async function home() {
  act = "home";
  sound.mood("home", { loud: 0.6, open: 1000, seconds: 2 });
  S.spin.set(0, 0.9, 0);
  await tell("take", { rest: 1.8 });
  sound.mood("open", { loud: 0.4, open: 700, seconds: 2 });
  await tell("next", { rest: 0.8 });
  void film.during(2, (k) => (S.curlTo = 0.3 * smooth(k)));
  void film.during(3, (k) => ((S.core = 1 + 1.4 * smooth(k * 3)), (S.light = 1)));
  await words.end({ from: () => stage.core() });
  act = "over";
}

document.fonts?.load?.("400 24px Fraunces").catch(() => {});
film.start();
globalThis.film = Object.assign(film, {
  S, stage, keys, events, words,
  /** For the tour: runs until something is so. */
  async to(test, most = 240) {
    film.isBlind = true;
    let isFound = false;
    for (let t = 0; t < most && !(isFound = Boolean(test())); t += 0.05) await film.run(0.05, 0.05);
    film.isBlind = false;
    return isFound;
  },
});
Object.defineProperties(film, { act: { get: () => act }, line: { get: () => document.getElementById("together-line").textContent } });
await passwords();
const mine = await key();
const first = await everybody(mine);
await steps(first);
await scope();
await tooMuch();
await agent(mine);
await crowd();
await box();
await home();
void signing;
