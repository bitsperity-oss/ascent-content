// Project the actual SDK sandbox one frame at a time with offline Web Audio.
// Usage: node tools/render.js de flash [frame limit] [short side] [burn|soft]
// Frames can be resumed after interruption. Never join two different builds.
import { NARRATION } from "../shared/together/balance.js";
import { framing, portrait, shelf } from "./framing.js";
import { direction, stagePortrait } from "./portrait.js";
import { setup } from "./camera.js";
import { captureVersion } from "./capture-version.js";
import { printCaptions } from "./captions.js";
import assert from "node:assert/strict";
import { spawn, execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile, readdir, rename } from "node:fs/promises";
import { existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { chromium } from "playwright";

const [language, name, count = Infinity, height = 1080, subs = "soft"] = process.argv.slice(2);
assert(["en","de"].includes(language) && /^[a-z-]+$/.test(name));
assert(Number(count) >= 1 && [720, 1080, 1440].includes(+height) && ["burn", "soft"].includes(subs));
const clocked = process.env.COMPOSITOR !== "page";
const fps = 25, rate = 48000; // 15 audio render quanta per frame
// Inspect a short scene before investing in a complete performance.
// Keep these visual studies separate from both inserts and prints.
const sample = process.env.SAMPLE;
const rehearse = process.env.REHEARSE === "1";
if (rehearse) assert(portrait && process.env.PAIR === "1" && !sample && !process.env.INSERT);
assert(!(sample && process.env.INSERT), "Choose SAMPLE or INSERT");
const version = await captureVersion(name);
const folder = rehearse ? ".look/rehearsals" : sample ? ".look/studies/" + version.slice(0, 12) : ".look/roll";
const path = folder + "/" + shelf(language) + "/" + name + "-" + height + "-" + fps + "-" + subs + (clocked ? "" : "-page");
await mkdir(path, { recursive: true });
// Film inserts are self-contained takes. An interrupted insert restarts
// at its first frame, so two independently generated props cannot meet
// in the middle of a shot. The soundtrack and original frames stay put.
const insert = sample || process.env.INSERT;
// A very long or frequently interrupted projection can run in two passes.
// TRACK_ONLY=1 projects a full soundtrack and subtitle timeline first.
// The normal invocation then checks the image pass against that recording.
// VERIFY_CUES is a dry replay, e.g. after changing how the interactive
// player handles a stalled wall clock. It never writes pictures, audio,
// a version marker or new cues. A visual change needs a fresh projection.
const verify = process.env.VERIFY_CUES === "1";
const track = verify || process.env.TRACK_ONLY === "1";
// Matching an upright performance to a finished wide cut preserves every
// breath, musical transient and rest. An independently timed edition uses
// the ordinary two passes. Compare motion cues as well as running time.
const pair = portrait && process.env.PAIR === "1" && !track && !insert;
const reference = ".look/roll/" + language + "/" + path.split("/").at(-1);
if (rehearse) assert(pair);
const plan = portrait && (pair || insert) && !sample ? direction(name, language) : undefined;
const trackPath = pair ? reference + "/cues.json" : path + "/track.json";
if (pair) {
  assert(clocked && subs === "soft" && +height === 1080);
  assert(existsSync(reference + "/proof.json"), "Check the wide screening print first");
  const source = await readFile(reference + "/version.txt", "utf8");
  if (source !== version) {
    const replay = JSON.parse(await readFile(reference + "/timing-proof.json", "utf8"));
    assert.equal(replay.source, source);
    assert.equal(replay.version, version);
    assert.equal(replay.cues, createHash("sha256").update(await readFile(trackPath)).digest("hex"));
  }
}
const visuals = verify || (!track && !insert && existsSync(trackPath));
assert(!(insert && track));
let slice, directory = path;
if (insert) {
  assert(/^\d+-\d+$/.test(insert), "INSERT=first-last (inclusive)");
  const [first, last] = insert.split("-").map(Number);
  assert(first > 0 && last >= first && last < count);
  slice = { first, last };
  directory = path + "/take-" + insert;
  await mkdir(directory, { recursive: true });
}
const marker = path + "/version.txt";
if (verify) {
  assert(existsSync(marker) && existsSync(path + "/cues.json"), "Missing reference performance");
} else {
  try {
    assert.equal(await readFile(marker, "utf8"), version, "Film changed. Use a fresh output directory.");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    await writeFile(marker, version, { flag: "wx" });
  }
}
if (plan && !rehearse) {
  const script = createHash("sha256").update(stagePortrait.toString()).update(JSON.stringify(plan)).digest("hex");
  const file = path + "/direction.txt";
  if (!existsSync(file)) {
    assert(!existsSync(path + "/000000.jpg"), "Start a new roll for the directed performance");
    await writeFile(file, script, { flag: "wx" });
  }
  assert.equal(await readFile(file, "utf8"), script, "Phone staging changed during a take");
}
const expected = JSON.parse(await readFile("src/" + name + "/spoken.json", "utf8"))[language];
const seconds = Math.min(620, Math.ceil(100 + Object.values(expected).reduce((s, row) => s + row.seconds * 1.24, 0)));
const host = spawn(process.execPath, ["node_modules/@bitsperity/ascent-work/dist/cli.js", "works/" + name, "--show", "--port", "0"]);
const browser = await chromium.launch({ channel: clocked ? undefined : "chromium", args: [
  ...(clocked ? ["--enable-begin-frame-control", "--run-all-compositor-stages-before-draw", "--disable-threaded-animation"] : []),
  "--autoplay-policy=no-user-gesture-required", "--disable-features=IsolateSandboxedIframes",
  "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader", "--use-angle=" + (process.env.ANGLE ?? "gl-egl"),
] });
try {
  const { viewport, page: stage, zoom: scale } = framing(height);
  // HeadlessExperimental.beginFrame returns the *outer CSS viewport*,
  // even when emulating a denser device. Zoom only the SDK frame. It
  // sees the desktop or phone layout while the compositor and JPEG
  // surface both have the requested physical dimensions.
  const context = await browser.newContext({ locale: language, viewport });
  await context.addInitScript(({ zoom, width, height }) => {
    if (self !== top) return;
    const watch = new MutationObserver(() => {
      const holder = document.querySelector("iframe");
      if (!holder) return;
      watch.disconnect();
      for (const [style, value] of Object.entries({ zoom: String(zoom), width: width + "px", height: height + "px", inset: "0" })) {
        holder.style.setProperty(style, value, "important");
      }
    });
    watch.observe(document, { childList: true, subtree: true });
  }, { zoom: scale, ...stage });
  const address = await new Promise((resolve, reject) => {
    let log = "";
    host.stdout.on("data", (chunk) => {
      log += chunk;
      const hit = /Look at it: (\S+)/.exec(log);
      if (hit) resolve(hit[1]);
    });
    host.on("exit", () => reject(new Error(log)));
  });
  await context.addInitScript(setup, { gain: NARRATION, fps, rate, seed:4436, seconds, captions: subs === "burn" });
  const page = await context.newPage();
  if (name === "hers") await page.emulateMedia({ media: "print" });
  const cdp = await context.newCDPSession(page);
  const errors = [];
  page.on("pageerror", (error) => { errors.push(error.message); console.error(error); });
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  if (clocked) await cdp.send("HeadlessExperimental.enable");
  await page.goto(address);
  const work = await (await page.waitForSelector("iframe", { state: "attached" })).contentFrame();
  await work.waitForFunction(() => !!globalThis.shutter && !!globalThis.film, null, { timeout: 95000, polling: 80 });
  // A fast replay can overtake worker messages. Finish the drawings
  // needed later in the film before engaging either clock.
  if (name === "moonstone") await work.waitForFunction(() => film.S.isSigned, null, { timeout: 95000, polling: 120 });
  if (name === "pencil") await work.waitForFunction(() => film.isReady(), null, { timeout: 120000, polling: 120 });
  if (name === "silence") await work.waitForFunction(() => film.music.ready, null, { timeout: 95000, polling: 120 });
  // An insert keeps the finished soundtrack from its full performance.
  // Advance exactly the same 48 kHz clock but do not synthesise discarded
  // PCM or transfer audio buffers. All asset decoding and cues still run.
  if (slice || visuals) await work.evaluate(() => {
    let at = 0;
    const context = OfflineAudioContext.prototype;
    Object.defineProperty(context, "currentTime", { get: () => at });
    context.suspend = async (target) => { at = target; };
    context.startRendering = context.resume = async () => {};
  });
  const lock = await work.evaluate((scale) => shutter.lock(scale), scale);
  console.log("locked", lock);
  assert.equal(lock.w, stage.width);
  assert.equal(lock.h, stage.height);
  assert(Math.abs(lock.ratio - scale) < 0.00001);
  if (plan) {
    const { lines } = JSON.parse(await readFile(reference + "/cues.json", "utf8"));
    await work.evaluate(stagePortrait, { fps, lines, plan });
  }
  let checkedSize = false;
  const output = async () => {
    const screenshot = { format: "jpeg", quality: 97, optimizeForSpeed: true };
    if (!clocked) return (await cdp.send("Page.captureScreenshot", screenshot)).data;
    const frame = await cdp.send("HeadlessExperimental.beginFrame", { interval: 1000 / fps, screenshot });
    if (!frame.screenshotData) throw new Error("Missing frame from compositor");
    return frame.screenshotData;
  };
  const first = performance.now();
  let time = { number: 0, to: 0, current: "" };
  const existing = new Set(await readdir(path));
  let made = 0, tick = 0, expose = 0;
  const frame = n => String(n).padStart(6, "0") + ".jpg";
  let saved = 0;
  if (track || rehearse) existing.clear();
  if (slice) {
    saved = slice.first;
    for (let i = 0; i < saved; i++) {
      if (sample) existing.add(frame(i)); // Replay up to the study without saving earlier frames.
      else assert(existing.has(frame(i)));
    }
    for (const file of existing) if (file >= frame(saved)) existing.delete(file);
    console.log("one continuous take", slice.first, slice.last);
  } else while (existing.has(frame(saved)) && saved < count) saved++;
  if (saved && !slice) {
    // Regenerate the last second across the join. Run the final half
    // second of discarded frames with all render layers warmed up.
    let from = Math.max(0, saved - fps);
    if (name === "number" && existsSync(trackPath)) {
      // The key changes at each performance. Record the row of dots in
      // one take, then the whole public name and both visiting cards
      // in one take. Never fix, store or replay a private key.
      const timings = JSON.parse(await readFile(trackPath, "utf8")).lines;
      const at = key => Math.round(timings.find(line => line.key === key).begin * fps);
      for (const [first, last] of [[at("stepOne"), at("stepTwo") + 2 * fps],
        [at("stepThree") - fps, at("next")]]) {
        if (from > first && from < last) from = first;
      }
    }
    for (let i = from; i < saved; i++) existing.delete(frame(i));
    saved = from;
    if (saved > 0) {
      // Keep the frame at the join for a continuity check, including
      // any per-run artwork such as signatures and the changing weather.
      await mkdir(path + "/joins", { recursive: true });
      await writeFile(path + "/joins/" + frame(saved), await readFile(path + "/" + frame(saved)));
    }
    console.log("continuing at", saved);
  }
  while (time.number < count) {
    if (track || rehearse) {
      time = await work.evaluate(n => shutter.replay(n, 1000000), Math.min(+count, time.number + 250));
      console.log("sound", time.number, time.current);
      if (time.complete) break;
      continue;
    }
    if (time.complete && existing.has(frame(time.number))) break;
    if (existing.has(frame(time.number))) {
      let next = time.number;
      while (next < count && next - time.number < 250 && existing.has(frame(next))) next++;
      // Leave the last frame for the regular sampling loop below.
      if (next === Number(count)) next--;
      if (next > time.number) {
        // The beach integrates the water, wet sand, reflections and
        // shadows across shots. Rebuild its entire render history when
        // continuing a print, including the trip into Nora’s room.
        // Morning takes a one-second exposure of the sun before the cut.
        // Some actors look at the camera from the previous draw.
        // The palm module projects the other hands in draw(). Rebuild
        // their transforms before an insert or the next frame as well.
        const warmFrom = ["trade", "sand", "moonstone"].includes(name) ? 0 : saved - (name === "morning" ? 40 : 15);
        time = await work.evaluate(([n, warm]) => shutter.replay(n, warm), [next, warmFrom]);
        console.log("resumed", time.number, time.current);
        continue;
      }
    } else {
      const t = performance.now();
      const bytes = Buffer.from(await output(), "base64");
      if (!checkedSize) {
        const size = execFileSync("ffprobe", ["-v", "error", "-show_entries", "stream=width,height", "-of", "csv=p=0", "-i", "-"], { input: bytes, encoding: "utf8" }).trim();
        console.log("Compositor", size);
        assert.equal(size, viewport.width + "," + viewport.height);
        checkedSize = true;
      }
      const file = directory + "/" + frame(time.number);
      await writeFile(file + ".part", bytes);
      await rename(file + ".part", file);
      made++;
      expose += performance.now() - t;
    }
    if (time.complete || time.number + 1 >= count || time.number === slice?.last) break;
    const a = performance.now();
    time = await work.evaluate(() => shutter.next());
    tick += performance.now() - a;
    if (time.number % fps === 0 || time.extra) console.log([time.number, time.current, time.to.toFixed(2), (made * 1000 / (performance.now() - first)).toFixed(2) + " fps", (tick / (made || 1)).toFixed(1), (expose / (made || 1)).toFixed(1)].join(" "));
    if (errors.length) throw Error(errors.join(" "));
  }
  console.log("frames", time);
  if (slice) {
    assert.equal(time.number, slice.last);
    assert.equal(made, slice.last - slice.first + 1);
    assert.deepEqual(errors, []);
    await writeFile(directory + "/take.json", JSON.stringify({ ...slice, version, made, time }, null, 2));
    console.log("take", made, directory);
  } else {
    const info = await work.evaluate(imagesOnly => imagesOnly ? shutter.timing() : shutter.finish(), visuals);
    if (time.complete) {
      assert(info.lines.every(line => line.duration >= 0.1 && Math.abs(line.duration - expected[line.key].seconds) < 0.1));
      assert.deepEqual(info.lines.map(i => i.key), Object.keys(expected));
      assert(info.lines.every(line => line.duration > 0.2 && line.offset < 0.05));
      assert(info.frames === time.number + 1);
    }
    info.complete = !!time.complete;
    info.language = language;
    info.film = name;
    if (verify) {
      const file = await readFile(path + "/cues.json");
      const captured = JSON.parse(file);
      const timing = JSON.parse(await readFile("src/" + name + "/timing.json", "utf8"))[language];
      const reference = ({ changes, bytes, ...rest }) => rest;
      assert.deepEqual(reference(info), reference(captured), "Different frame count, voice or timecode");
      const captions = movie => printCaptions(movie, expected, timing, language);
      assert.deepEqual(captions(info), captions(captured), "Different subtitle track");
      assert.deepEqual(errors, []);
      assert.equal(await captureVersion(name), version, "Film changed during replay");
      const report = {
        source: await readFile(marker, "utf8"), version,
        cues: createHash("sha256").update(file).digest("hex"),
        frames: info.frames, voices: info.lines.length, captions: captions(info).length,
      };
      await writeFile(path + "/timing-proof.json", JSON.stringify(report, null, 2));
      console.log("Verified voice and caption timing", report.voices, report.captions);
    } else if (visuals) {
      const recording = JSON.parse(await readFile(trackPath, "utf8"));
      const { bytes, ...timing } = recording;
      if (pair) {
        if (plan) {
          const notes = await work.evaluate(() => globalThis.portraitNotes);
          console.log("Staging", notes);
          assert(notes.some(item => item.shot === plan.hold));
          await writeFile(path + "/staging.json", JSON.stringify(notes, null, 2));
        }
        if (rehearse) await writeFile(path + "/observed.json", JSON.stringify(info, null, 2));
        const { changes, ...picture } = info;
        const { changes: wideChanges, ...wide } = timing;
        assert.deepEqual(picture, wide, "Different mobile timeline. Render a separate soundtrack.");
        const marks = JSON.parse(await readFile("src/" + name + "/timing.json", "utf8"))[language];
        const cc = movie => printCaptions(movie, expected, marks, language);
        assert.deepEqual(cc(info), cc(timing), "Caption drift between formats");
        const { file, sha256 } = JSON.parse(await readFile(reference + "/proof.json", "utf8"));
        assert.equal(await captureVersion(name), version);
        await writeFile(path + "/paired.json", JSON.stringify({ file, sha256 }, null, 2));
      } else {
        assert.deepEqual(info, timing, "Image and sound passes diverged");
      }
      await writeFile(path + "/cues.json", JSON.stringify(pair ? info : recording, null, 2));
    } else {
      const blocks = [];
      for (let i = 0; i < info.bytes; i += (4<<20)) {
        const data = await work.evaluate(([i,n]) => shutter.part(i,n),[i, Math.min(4<<20,info.bytes-i)]);
        blocks.push(Buffer.from(data,"base64"));
      }
      execFileSync("ffmpeg", ["-y", "-v", "error", "-f", "f32le", "-ar", String(rate), "-ac", "2", "-i", "-", "-c:a", "pcm_f32le", path + "/mix.wav"], {input: Buffer.concat(blocks)});
      if (track) assert(time.complete, "Incomplete soundtrack");
      await writeFile(track ? trackPath : path + "/cues.json", JSON.stringify(info, null, 2));
    }
    assert.equal(errors.length, 0, errors.join(" "));
    console.log("complete", time.complete, info.lines.length, time.to, path);
  }
} finally {
  host.kill();
  await browser.close();
}
