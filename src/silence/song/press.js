// Lets the singers sing once and puts them into small files: `npm run press` in this folder, after every change of singer.js or score.js. Needs ffmpeg.
import { spawnSync } from "node:child_process";
import { mkdir, rm, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { BREATH, CROWD, EIGHTH, fileOf, LEAD, MARK, ROUND, TUTTI_SECONDS, VALLEY, VOICES, WRAP } from "./score.js";
import { even, sing } from "./singer.js";

const to = fileURLToPath(new URL("../public/song/", import.meta.url));
const only = process.argv.slice(2);
const inSeconds = (notes, late = 0) => notes.map(([t, long, note, syllable, loud]) => [t * EIGHTH + late, long * EIGHTH, note, syllable, loud]);

/** A round is pressed with a piece of its end before it and of its beginning after it, so that its seam lies in the middle of the sound. */
function wrapped(side, rate) {
  const more = Math.round(WRAP * rate);
  const all = new Float32Array(side.length + 2 * more);
  for (let i = 0; i < all.length; i++) all[i] = side[(i - more + side.length) % side.length];
  return all;
}
async function press(name, rate, kbits, sides) {
  const lead = Math.round(LEAD * rate);
  const long = lead + sides[0].length;
  const all = new Float32Array(long * sides.length);
  let most = 0;
  sides.forEach((side, k) => {
    // Every decoder leaves another little gap before the sound. A click at a known place tells the film where the beginning is.
    all[Math.round(MARK * rate) * sides.length + k] = 0.9;
    side.forEach((value, i) => {
      all[(lead + i) * sides.length + k] = value;
      most = Math.max(most, Math.abs(value));
    });
  });
  if (most > 0.95) throw new Error(`${name} is too loud: ${most}`);
  const file = `${to}${fileOf(name)}`;
  const { status, stderr } = spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "f32le", "-ar", rate, "-ac", sides.length, "-i", "-", "-c:a", "libmp3lame", "-b:a", `${kbits}k`, "-map_metadata", "-1", file], { input: Buffer.from(all.buffer), maxBuffer: 1e8 });
  if (status) throw new Error(String(stderr));
  console.log(name, `${Math.round((await stat(file)).size / 1000)} KB, highest ${most.toFixed(2)}`);
}
function together(singers, { rate, seconds, late, loops }) {
  const sides = [0, 1].map(() => new Float32Array(Math.round(seconds * rate)));
  for (const { of, who, loud, pan } of singers) {
    const data = even(sing(inSeconds(of.notes, late), { rate, seconds, loops, tail: loops ? 1 : 0, who }));
    const angle = ((Math.max(-1, Math.min(1, pan)) + 1) * Math.PI) / 4;
    const by = [Math.cos(angle) * loud, Math.sin(angle) * loud];
    for (let i = 0; i < sides[0].length; i++) for (const k of [0, 1]) sides[k][i] += data[i] * by[k];
  }
  return sides;
}

if (!only.length) await rm(to, { recursive: true, force: true });
await mkdir(to, { recursive: true });
const isWanted = (name) => !only.length || only.includes(name);
for (const { name, of, who, rate = 24000, kbits = 40 } of VOICES) {
  if (isWanted(name)) await press(name, rate, kbits, [wrapped(even(sing(inSeconds(of.notes), { rate, seconds: of.long * EIGHTH, who })), rate)]);
}
const quieter = (sides, by) => sides.map((side) => side.map((value) => value * by));
if (isWanted("crowd")) await press("crowd", 32000, 128, quieter(together(CROWD, { rate: 32000, seconds: BREATH + TUTTI_SECONDS + 0.8, late: BREATH, loops: false }), 0.5));
if (isWanted("valley")) await press("valley", 32000, 112, quieter(together(VALLEY, { rate: 32000, seconds: ROUND, late: 0, loops: true }).map((side) => wrapped(side, 32000)), 0.5));
