// Make a local screening copy from a complete, frame-stepped Ascent performance.
// Usage: node tools/reel.js de flash [1080] [soft|burn]. No network required.
import assert from "node:assert/strict";
import { closeSync, existsSync, openSync } from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdir, readFile, rename, stat, writeFile } from "node:fs/promises";
import { fieldnotes } from "../shared/together/fieldnotes.js";
import { framing, portrait, shelf } from "./framing.js";
import { printCaptions } from "./captions.js";

const [language, name, height = "1080", subs = "soft"] = process.argv.slice(2);
const order = Object.keys(fieldnotes).indexOf(name) + 1;
assert(["en", "de"].includes(language) && order > 0 && ["soft", "burn"].includes(subs));
assert(["720", "1080", "1440"].includes(height));
const path = ".look/roll/" + shelf(language) + "/" + name + "-" + height + "-25-" + subs + (process.env.COMPOSITOR === "page" ? "-page" : "");
if (existsSync(path + "/pending")) {
  console.log("Awaiting the continuity check in " + path + "/pending");
  process.exit(0);
}
const cues = JSON.parse(await readFile(path + "/cues.json", "utf8"));
assert(cues.complete && cues.end > 0 && cues.film === name && cues.language === language && cues.fps === 25);
const spoken = JSON.parse(await readFile("src/" + name + "/spoken.json", "utf8"))[language];
const work = JSON.parse(await readFile("works/" + name + "/work.json", "utf8"));
const title = work.title[language];
const de = language === "de";
const edition = de ? "Deutsch" : "English";
const album = de ? "Die 39 Minuten" : "The 39 Minutes";
const tag = de ? "deu" : "eng";
const serial = String(order).padStart(2, "0");
const folder = (portrait ? "Filme/Hochformat/" : "Filme/") + edition;
const base = serial + "-" + name;
const destination = folder + "/" + base;
const duration = cues.frames / cues.fps;
const pad = (n, w = 2) => String(n).padStart(w, "0");
const stamp = frame => {
  const ms = Math.round(frame * 1000 / cues.fps);
  return [Math.floor(ms / 3600000), Math.floor(ms / 60000) % 60, Math.floor(ms / 1000) % 60].map(n => pad(n)).join(":") + "," + pad(ms % 1000, 3);
};

const timing = JSON.parse(await readFile("src/" + name + "/timing.json", "utf8"))[language];
const tracks = printCaptions(cues, spoken, timing, language);
const srt = tracks.map(({ text, n, end }, i) => [i + 1, stamp(n) + " --> " + stamp(end), text].join("\n")).join("\n\n") + "\n";

await mkdir(folder, { recursive: true });
await mkdir(folder + "/CC", { recursive: true });
const file = folder + "/CC/" + base;
await writeFile(file + ".srt", srt);
await writeFile(file + ".vtt", "WEBVTT\n\n" + srt.replace(/(\d\d:\d\d:\d\d),(\d{3})/g, "$1.$2"));
const ffmpeg = args => execFileSync("ffmpeg", ["-hide_banner", "-nostdin", "-loglevel", "error", "-y", ...args], { stdio: "inherit" });
const temp = path + "/feature.mp4";
const pair = portrait && existsSync(path + "/paired.json") ? JSON.parse(await readFile(path + "/paired.json", "utf8")) : undefined;
if (pair) {
  assert(!existsSync(path + "/mix.wav"), "Choose a single sound source");
  assert.equal(pair.file, "Filme/" + edition + "/" + base + ".mp4");
  const source = JSON.parse(await readFile(".look/roll/" + language + "/" + path.split("/").at(-1) + "/proof.json", "utf8"));
  assert.equal(source.sha256, pair.sha256);
  assert.equal(source.frames, cues.frames);
}
const video = "scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p";
const fade = "afade=t=out:st=" + (duration - 0.94).toFixed(3) + ":d=0.90";
const soft = subs === "soft";
const metadata = {
  title, album, artist: "bitsperity", album_artist: "bitsperity", track: order + "/18",
  description: work.summary[language], comment: fieldnotes[name][language].question, genre: "Education",
};
// Keep closed-GOP cuts. A resumed export reuses only complete encodes of
// the same source frames. Audio and captions span the entire performance
// without joins. The final video stream is copied without re-encoding.
if (process.env.RECAPTION === "1") {
  // A text-only revision need not degrade either picture or sound.
  assert(soft);
  ffmpeg([
    "-i", destination + ".mp4", "-i", file + ".srt",
    "-map", "0:v:0", "-map", "0:a:0", "-map", "1:s:0", "-c:v", "copy", "-c:a", "copy",
    "-c:s", "mov_text", "-metadata:s:s:0", "language=" + tag,
    "-metadata:s:s:0", "handler_name=" + edition, "-disposition:s:0", "0", "-movflags", "+faststart", temp,
  ]);
} else if (process.env.VERIFY_ONLY !== "1") {
  const size = cues.fps * 24;
  const list = [];
  // NVENC is optional. Keep the same colour transform, keyframe spacing,
  // pixel format, subtitle stream and audio settings on both encoders.
  const encoder = process.env.VIDEO_ENCODER === "nvenc" ? [
    "-c:v", "h264_nvenc", "-preset", "p6", "-tune", "hq", "-rc", "constqp", "-qp", "14",
    "-rc-lookahead", "24", "-bf", "3", "-b_ref_mode", "middle",
  ] : [
    "-c:v", "libx264", "-threads:v", process.env.ENCODE_THREADS || "5", "-preset", "medium", "-crf", "15",
  ];
  const settings = [
    "-filter_threads", "2", "-vf", video, ...encoder,
    "-colorspace", "bt709", "-color_trc", "bt709", "-color_primaries", "bt709", "-g", "75",
  ];
  const pieces = path + "/picture";
  await mkdir(pieces, { recursive: true });
  for (let first = 0; first < cues.frames; first += size) {
    const count = Math.min(size, cues.frames - first);
    const hash = createHash("sha256").update(JSON.stringify([cues.fps, settings]));
    const stats = await Promise.all(Array.from({ length: count }, (_, n) =>
      stat(path + "/" + String(first + n).padStart(6, "0") + ".jpg", { bigint: true })));
    for (const frame of stats) hash.update(String(frame.mtimeNs) + ":" + String(frame.size) + "\n");
    const film = first + "-" + hash.digest("hex").slice(0, 24) + ".mp4";
    const file = pieces + "/" + film;
    if (!existsSync(file)) {
      console.log("picture", first, "to", first + count - 1, "of", cues.frames);
      ffmpeg([
        "-threads", "3", "-framerate", String(cues.fps), "-start_number", String(first), "-i", path + "/%06d.jpg",
        "-map", "0:v:0", "-map_metadata", "-1", "-frames:v", String(count), ...settings,
        "-progress", path + "/encode.log", file + ".part.mp4",
      ]);
      await rename(file + ".part.mp4", file);
    }
    list.push("file " + film);
  }
  await writeFile(pieces + "/cuts.txt", list.join("\n") + "\n");
  ffmpeg([
    "-f", "concat", "-safe", "1", "-i", pieces + "/cuts.txt", "-i", pair?.file ?? path + "/mix.wav",
    ...(soft ? ["-i", file + ".srt"] : []),
    "-map", "0:v:0", "-map", "1:a:0", "-map_metadata", "-1", "-t", duration.toFixed(3),
    "-c:v", "copy",
    // Keep unvoiced consonants through the final AAC encode. A simple
    // bitrate increase in the fast encoder still lost the ends of words.
    ...(pair ? ["-c:a", "copy"] : [
      "-af", fade, "-c:a", "aac", "-b:a", "448k", "-aac_pns", "0", "-aac_coder", "twoloop", "-ar", "48000",
    ]),
    "-metadata:s:a:0", "language=" + tag,
    ...(soft ? ["-map", "2:s:0", "-c:s", "mov_text", "-metadata:s:s:0", "language=" + tag, "-metadata:s:s:0", "handler_name=" + edition, "-disposition:s:0", "0"] : []),
    ...Object.entries(metadata).flatMap(([key, value]) => ["-metadata", key + "=" + value]),
    "-movflags", "+faststart", "-progress", path + "/encode.log", temp,
  ]);
}

const meta = path + "/streams.json";
const descriptor = openSync(meta, "w");
try {
  execFileSync("ffprobe", ["-v", "error", "-show_format", "-show_streams", "-of", "json", temp], { stdio: ["ignore", descriptor, "inherit"] });
} finally {
  closeSync(descriptor);
}
const { streams, format } = JSON.parse(await readFile(meta, "utf8"));
const [v, a, cc] = streams;
const { viewport } = framing(height);
assert(v.codec_name === "h264" && v.height === viewport.height && v.width === viewport.width && v.avg_frame_rate === "25/1");
assert(+v.nb_frames === cues.frames && Math.abs(+format.duration - duration) < 0.045);
assert(a.codec_name === "aac" && a.channels === 2 && +a.sample_rate === 48000 && Math.abs(+a.duration - duration) < 0.045);
assert(Math.abs(+v.duration - +a.duration) <= 1 / cues.fps + 0.001);
if (soft) assert(cc.codec_name === "mov_text" && cc.tags.language === tag);
await rename(temp, destination + ".mp4");
await writeFile(path + "/encoded.json", JSON.stringify({ destination, duration, tracks: tracks.length, format, streams }, null, 2));
console.log(destination, duration.toFixed(2), "s", tracks.length, "captions", Math.round(+format.size / 1000000), "MB");
