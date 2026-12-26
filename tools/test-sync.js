// An animation frame does not guarantee that the speakers played a
// frame's worth of audio. Reproduce the slowdown measured during "pairs"
// and cover replay, pause, hidden previews and gesture-blocked autoplay.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { direction, stagePortrait } from "./portrait.js";

Object.assign(globalThis, {
  innerWidth: 1280, innerHeight: 720, devicePixelRatio: 1.5,
  matchMedia: () => ({ matches: false }), location: { hash: "" },
  document: { hidden: false, addEventListener() {} }, addEventListener() {},
  requestAnimationFrame: f => { next = f; },
});
let next;
const { createFilm } = await import("../shared/together/film.js");
const lines = JSON.parse(await readFile("src/trade/voice.json", "utf8"));

async function playback(sampleRate) {
  const film = createFilm({});
  const audio = { currentTime: 9, sampleRate, state: "running" };
  film.followAudio(audio);
  let frame = 0;
  const advance = (ms, played) => {
    frame += ms;
    audio.currentTime += played;
    next(frame);
  };
  await film.start();
  advance(0, 0);
  return { film, audio, advance };
}

for (const rate of [44100, 48000, 96000]) {
  test("complete speech with a slow output clock at " + rate + " Hz", async () => {
    const { film, advance } = await playback(rate);
    let nextWord = false;
    const complete = film.wait(lines.en.pairs + .92 + .60).then(() => { nextWord = true; });
    // 6.6 s of display time have passed. Only 4.4 s of the 5.03 s
    // voice recording have actually reached the audio thread.
    for (let i = 0; i < 110; i++) advance(60, .04);
    await Promise.resolve();
    assert(Math.abs(film.time - 4.4) < 1 / rate);
    assert(!nextWord);
    for (let i = 0; i < 56; i++) advance(25, .04);
    await complete;
    assert(nextWord);
    assert(Math.abs(film.time - 6.64) < 1 / rate);
  });
}

test("wall clock before a gesture and rebase at pause and visibility changes", async () => {
  const { film, audio, advance } = await playback(48000);
  audio.state = "suspended";
  advance(250, 0);
  assert(Math.abs(film.time - .25) < 1e-8);
  audio.state = "running";
  advance(20, .02);
  advance(100, 0);
  assert(Math.abs(film.time - .27) < 1e-8);
  for (const [object, key] of [[film, "paused"], [document, "hidden"]]) {
    const at = film.time;
    object[key] = true;
    advance(15000, 15);
    object[key] = false;
    advance(20, .02);
    assert.equal(film.time, at);
    advance(40, .04);
    assert(Math.abs(film.time - at - .04) < 1e-8);
  }
  film.paused = true;
  const at = film.time;
  await film.run(.5, .125);
  assert(Math.abs(film.time - at - .5) < 1e-8);
});

test("the held camera only moves on a manual step", async () => {
  const { film, advance } = await playback(48000);
  advance(40, .04);
  const at = film.time;
  for (let i = 0; i < 80; i++) advance(0, .05);
  assert.equal(film.time, at);
  await film.run(.5, .125);
  for (let i = 0; i < 20; i++) advance(0, .01);
  assert(Math.abs(film.time - at - .5) < 1e-8);
  advance(40, .04);
  assert(Math.abs(film.time - at - .54) < 1e-8);
});

test("frame-stepped editions keep exactly their old 25 fps timebase", async () => {
  const { film, advance } = await playback(48000);
  let expected = 0;
  for (let i = 0; i < 15000; i++) {
    advance(40, 1920 / 48000);
    expected += .04;
    assert.equal(film.time, expected);
  }
});

async function upright(t, name, cues, language = "de") {
  const shot = await playback(48000);
  globalThis.film = shot.film;
  t.after(() => {
    delete globalThis.film;
    delete globalThis.portraitNotes;
  });
  const lines = Object.entries(cues).map(([key, n]) => Object.freeze({ key, begin: n / 25 }));
  stagePortrait({ fps: 25, plan: direction(name, language), lines: Object.freeze(lines) });
  return { ...shot, tick: () => shot.advance(40, 1920 / 48000) };
}

test("vertical grains settle on cue without changing the clock or the spoken track", async t => {
  const { film, tick } = await upright(t, "number", { idea: 484, stepTwo: 925 });
  film.card = { isFalling: true, time: 0 };
  for (let i = 1; i <= 866; i++) {
    const before = film.card.time;
    tick();
    const extra = (film.card.time - before) * 25;
    assert(extra >= 0 && extra <= .06);
    if (i <= 382 || i > 482) assert.equal(extra, 0);
    assert.equal(Math.round(film.time * 25), i);
  }
  assert.equal(Math.round(film.card.time * 25), 4);
  film.act = "pick";
  let seen = false;
  const still = film.wait(2.2).then(() => { seen = true; });
  for (let i = 0; i < 58; i++) tick();
  await Promise.resolve();
  assert.equal(seen, false);
  tick();
  await still;
  assert.equal(Math.round(film.time * 25), 925);
  assert.deepEqual(globalThis.portraitNotes.map(item => item.correction), [-4, 4]);
});

test("only the German island hold changes, before the next spoken line", async t => {
  assert.equal(direction("seabed", "en"), undefined);
  const { film, tick } = await upright(t, "seabed", { stepThree: 1301 });
  film.state = { act: "books" };
  const ordinary = film.wait(2.4);
  for (let i = 0; i < 1225; i++) tick();
  await ordinary;
  assert.equal(globalThis.portraitNotes.length, 0);
  film.state.act = "news";
  const still = film.wait(2.4);
  for (let i = 0; i < 58; i++) tick();
  await still;
  assert.equal(Math.round(film.time * 25), 1283);
  assert.equal(globalThis.portraitNotes[0].correction, -2);
  assert.throws(() => film.wait(2.4), /Rehearse/);
});

test("the tide waits for the very last letter, then holds on the water until the cue", async t => {
  const { film, tick } = await upright(t, "sand", { yours: 407 });
  film.act = { name: "tide" };
  film.written = { isGone: false };
  const ordinary = film.wait(.9);
  for (let i = 0; i < 379; i++) tick();
  await ordinary;
  assert.deepEqual(globalThis.portraitNotes, []);
  film.written.isGone = true;
  let moving = false;
  const still = film.wait(.9).then(() => { moving = true; });
  for (let i = 0; i < 16; i++) tick();
  await Promise.resolve();
  assert.equal(moving, false);
  tick();
  await still;
  assert.equal(Math.round(film.time * 25), 396);
  const recede = film.wait(.4);
  for (let i = 0; i < 11; i++) tick();
  await recede;
  assert.equal(Math.round(film.time * 25), 407);
  assert.deepEqual(globalThis.portraitNotes, [{ shot: "tide", start: 379, end: 396, correction: -6 }]);
  assert.throws(() => film.wait(.9), /Rehearse/);
});

test("English: leave room for the hand to lift before bringing in the water", async t => {
  const { film, tick } = await upright(t, "sand", { tide: 211, yours: 425 }, "en");
  film.act = { name: "write" };
  for (let i = 0; i < 180; i++) tick();
  let handLifted = false;
  const finish = film.until(() => Math.round(film.time * 25) >= 209, 8).then(() => { handLifted = true; });
  for (let i = 0; i < 30; i++) tick();
  await Promise.resolve();
  assert.equal(handLifted, false);
  tick();
  await finish;
  assert.equal(Math.round(film.time * 25), 211);
  film.act.name = "tide";
  film.written = { isGone: true };
  for (let i = 0; i < 176; i++) tick();
  const hold = film.wait(.9);
  for (let i = 0; i < 27; i++) tick();
  await hold;
  assert.equal(Math.round(film.time * 25), 414);
  assert.deepEqual(globalThis.portraitNotes.map(item => item.correction), [2, 4]);
});

test("the tall page finishes turning, then settles into focus on the question", async t => {
  const { film, tick } = await upright(t, "dont-read", { ask: 2594 });
  film.state = { act: "page", isTurned: false };
  const page = film.during(.9, () => {});
  for (let i = 0; i < 2574; i++) tick();
  await page;
  assert.deepEqual(globalThis.portraitNotes, []);
  film.state.isTurned = true;
  const ease = [];
  const settle = film.during(.9, k => ease.push(k));
  for (let i = 0; i < 20; i++) tick();
  await settle;
  assert.equal(Math.round(film.time * 25), 2594);
  assert.equal(ease.length, 20);
  assert.equal(ease.at(-1), 1);
  assert(ease.every((n, i) => i === 0 || n > ease[i - 1]));
  assert.deepEqual(globalThis.portraitNotes, [{ shot: "page", start: 2574, end: 2594, correction: -3 }]);
  assert.throws(() => film.during(.9, () => {}), /Rehearse/);
});
