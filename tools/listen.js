// Play the shipped work in the SDK's locked window. A Chromium test-only
// tap copies both PCM channels going to the speakers. Nothing is injected
// into a work at build time. No microphone, sound server or external service.
// Usage: node tools/listen.js de switch number …   (records to .look/mixes)
import { NARRATION } from "../shared/together/balance.js";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { spawn, execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const [language, ...films] = process.argv.slice(2);
assert(["en", "de"].includes(language) && films.length && films.every((name) => /^[a-z-]+$/.test(name)));
const path = ".look/mixes/" + language;
await mkdir(path, { recursive: true });

function probe({ gain, compare }) {
  const connect = AudioNode.prototype.connect;
  const start = AudioBufferSourceNode.prototype.start;
  const voices = new WeakSet();
  const results = { chunks: [], lines: [], frames: [], errors: [] };
  let target;
  AudioNode.prototype.connect = function (other, ...rest) {
    const value = connect.call(this, other, ...rest);
    if (this instanceof AudioBufferSourceNode && other instanceof GainNode && Math.abs(other.gain.value - gain) < 0.001 &&
        this.buffer?.numberOfChannels === 1) {
      voices.add(this);
      results.voiceGain = other.gain.value;
    }
    if (target || !(other instanceof AudioDestinationNode)) return value;
    const context = this.context;
    if (!(context instanceof AudioContext)) return value;
    target = this;
    results.rate = context.sampleRate;
    // Copy PCM from the audio thread, without putting a processor or a
    // compressor between the shipped audio graph and the speakers.
    const tap = context.createMediaStreamDestination();
    connect.call(this, tap);
    const track = tap.stream.getAudioTracks()[0];
    // Lossless native recorder: its buffer continues to fill when the
    // main thread is preparing the first WebGL frame. DUAL=1 also
    // saves a second raw capture through the JS track processor for QA.
    const options = { mimeType: "audio/webm;codecs=pcm" };
    const native = new MediaRecorder(tap.stream, options);
    const encoded = [];
    let pcm;
    native.ondataavailable = ({ data }) => encoded.push(data);
    native.start(1000);
    const reader = compare ? new MediaStreamTrackProcessor({ track, maxBufferSize: 512 }).readable.getReader() : null;
    let chunk = new Float32Array(2 * 16384);
    let used = 0, at;
    async function record() {
      while (true) {
        const { value: data, done } = await reader.read();
        if (done) return;
        const t = Math.round(data.timestamp * results.rate / 1e6);
        if (at === undefined) results.first = [t, context.currentTime];
        else if (Math.abs(t - at) > results.rate * 0.06) results.errors.push([t, t - at]);
        at = t + data.numberOfFrames;
        if (data.sampleRate !== results.rate || data.numberOfChannels !== 2) throw new Error("Cannot monitor this device");
        const len = 2 * data.numberOfFrames;
        if (used + len > chunk.length) {
          results.chunks.push(chunk.slice(0, used));
          chunk = new Float32Array(2 * 16384);
          used = 0;
        }
        data.copyTo(chunk.subarray(used), { planeIndex: 0, format: "f32" });
        data.close();
        used += len;
      }
    }
    if (compare) void record();
    globalThis.measureMix = {
      async finish() {
        const { chunks, ...rest } = results;
        const seconds = context.currentTime;
        const ended = new Promise((done) => { native.onstop = done; });
        native.stop();
        await ended;
        pcm = new Blob(encoded);
        encoded.length = 0;
        if (compare) {
          chunks.push(chunk.slice(0, used));
          await reader.cancel();
        }
        return { ...rest, count: chunks.length, seconds, bytes: pcm.size };
      },
      async part(i, count, raw = false) {
        const blob = raw ? new Blob(results.chunks.slice(i, i + count)) : pcm.slice(i, i + count);
        const data = new Uint8Array(await blob.arrayBuffer());
        if (data.toBase64) return data.toBase64();
        let bytes = "";
        for (let j = 0; j < data.length; j += 8192) bytes += String.fromCharCode(...data.subarray(j, j + 8192));
        return btoa(bytes);
      },
    };
    let frame = performance.now(), count = 0;
    requestAnimationFrame(function tick() {
      if (performance.now() - frame >= 1000) {
        results.frames.push([+context.currentTime.toFixed(2), count]);
        count = 0;
        frame = performance.now();
      }
      count++;
      requestAnimationFrame(tick);
    });
    return value;
  };
  AudioBufferSourceNode.prototype.start = function (when = 0, offset = 0, ...rest) {
    if (voices.has(this)) {
      const key = document.getElementById("together-line")?.dataset.key;
      const begin = Math.max(when, this.context.currentTime);
      const line = { key, begin, offset, duration: this.buffer.duration };
      results.lines.push(line);
      this.addEventListener("ended", () => { line.end = this.context.currentTime; });
    }
    return start.call(this, when, offset, ...rest);
  };
}

async function play(browser, name) {
  const revision = async () => createHash("sha256").update(await readFile("works/" + name + "/main.js")).digest("hex");
  const player = await revision();
  const host = spawn(process.execPath, ["node_modules/@bitsperity/ascent-work/dist/cli.js", "works/" + name, "--show", "--port", "0"]);
  const context = await browser.newContext({ locale: language, viewport: { width: 896, height: 560 }, deviceScaleFactor: 1 });
  try {
    const address = await new Promise((resolve, reject) => {
      let log = "";
      host.stdout.on("data", (chunk) => {
        log += chunk;
        const hit = /Look at it: (\S+)/.exec(log);
        if (hit) resolve(hit[1]);
      });
      host.on("exit", () => reject(new Error(log)));
    });
    const compare = process.env.DUAL === "1";
    await context.addInitScript(probe, { gain: NARRATION, compare });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.goto(address);
    const work = await (await page.waitForSelector("iframe")).contentFrame();
    await work.waitForFunction(() => !!globalThis.measureMix && !!globalThis.film, null, { timeout: 85000 });
    const output = path + "/" + name;
    const spoken = JSON.parse(await readFile("src/" + name + "/spoken.json", "utf8"))[language];
    const expected = Object.keys(spoken);
    const limit = 170 + Object.values(spoken).reduce((s, row) => s + row.seconds * 1.45, 0);
    await work.waitForFunction(() => !!document.querySelector("#together-again:not([hidden])"), null, { timeout: limit * 1000, polling: 400 });
    const info = await work.evaluate(() => measureMix.finish());
    assert.equal(player, await revision(), "Build changed during playback");
    info.player = player;
    info.name = name;
    info.language = language;
    await writeFile(output + ".json", JSON.stringify(info, null, 2) + "\n");
    async function save(suffix, container, n, size) {
      const blocks = [];
      for (let i = 0; i < n; i += size) {
        const bytes = await work.evaluate((args) => measureMix.part(...args), [i, Math.min(size, n - i), !!suffix]);
        blocks.push(Buffer.from(bytes, "base64"));
      }
      execFileSync("ffmpeg", ["-y", "-v", "error", ...container, "-i", "-", "-c:a", "pcm_f32le", output + suffix + ".wav"], { input: Buffer.concat(blocks) });
    }
    await save("", ["-f", "webm"], info.bytes, 4 << 20);
    if (compare) await save(".raw", ["-f", "f32le", "-ar", String(info.rate), "-ac", "2"], info.count, 32);
    console.log(language, name, info.lines.length, "lines", info.seconds.toFixed(2), "seconds", compare ? info.errors.length + " raw capture warnings" : "native PCM");
    assert(Math.abs(info.voiceGain - NARRATION) < 0.001);
    assert.deepEqual(errors, []);
    assert.deepEqual(info.lines.map((line) => line.key), expected);
    for (const line of info.lines) {
      assert(line.end >= line.begin + line.duration - 0.2 && line.offset < 0.15, name + " " + JSON.stringify(line));
    }
  } finally {
    host.kill();
    await context.close();
  }
}
const browser = await chromium.launch({ channel: "chromium", args: [
  "--autoplay-policy=no-user-gesture-required", "--disable-features=IsolateSandboxedIframes",
  "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader", "--use-angle=" + (process.env.ANGLE ?? "gl-egl"),
] });
try {
  for (const name of films) {
    try { await play(browser, name); }
    catch (error) { console.error(name, error); process.exitCode = 1; }
  }
} finally {
  await browser.close();
}
