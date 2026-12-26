// An animation frame does not guarantee that the speakers played a
// frame's worth of audio. Reproduce the slowdown measured during "pairs"
// and cover replay, pause, hidden previews and gesture-blocked autoplay.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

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
