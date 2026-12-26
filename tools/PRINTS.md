# Screening and printing the series

The master edition is the set of 18 offline Ascent works under `works/`. The renderer plays
those same works to make optional, self-contained film copies. The source recordings, timing
marks, code and artwork all live in the checkout. See [Credits](../ASSETS.md) for the voices,
instruments, fonts and other materials. The film scripts are in `src/<name>/`, the second
reading and references in [fieldnotes.js](../shared/together/fieldnotes.js).

## Watch or test the works

Run from the root of this repository with Node.js 22.16 or later.

```sh
npm ci
npm run series
```

Open the printed loopback address. Add `?language=de` or `?language=en` to select the language.
The control bar, optional text, footnotes and reduced motion belong to the native edition. The
films play through without an exercise or a required tap. A browser may need an initial gesture
for sound. Episodes 13 and 18 contain bright flashes. Use the system’s reduced motion setting to see
the gentler native versions.

For changes, edit the sources and rebuild. A single work can be built with `npm run build -w hold`.
Use the pinned Playwright browser for the tours and tests.

```sh
npx playwright install chromium
npm run build
npm run check
npm run test:examples
npm run test:sync
npm run test:dialogue
npm run test:series
npm run look works/hold -- --on desktop --language de
npm run look works/hold -- --on phone --calm --language en
npm run test:matrix
node tools/test-library.js
```

- A tour checks the particular story and takes pictures under `.look/<name>/`. Look at these
  on a small screen too. The tests in `test:examples` use the arithmetic and state transitions
  that drive the pictures. `test:sync` exercises paused, held and mismatched clocks.
  `test:dialogue` checks both scripts, the delivered voice files, word marks, scene cues and
  subtitle wrapping at 25 fps before a print is ready. The proof checks the actual times.
- The matrix checks every work in two languages, two layouts and two motion settings. It fast
  forwards inside the locked frame. An unchanged, previously completed run can be reused.
  `PICTURES='desktop-de-motion|phone-en-calm' node tools/matrix.js hold` also saves images at
  the first appearance of each line for the selected layouts.
- The playback checks use a local browser. Allow local sockets and WebGL 2. Run long captures
  in sequence on a machine with headroom. Avoid a concurrent build of the same work.

## Measure the real player

The remaining steps use Python 3.11 with NumPy and SciPy, FFmpeg and ffprobe on the path,
Chromium with WebGL 2, and an H.264-capable browser for the last local-file test. FFmpeg needs
AAC, mov_text, libx264 and WebP support. No speech model is needed for existing lines.

```sh
export OPENBLAS_NUM_THREADS=1
python3 -B shared/together/master.py --check --built --json .look/voice-check.json
node tools/listen.js de hold
python3 -B tools/mix.py de hold
```

Repeat the last two commands with each film identifier and each of `de` and `en`. The order is
`Object.keys(fieldnotes)`. For a list use

```sh
node --input-type=module -e 'import {fieldnotes} from "./shared/together/fieldnotes.js"; console.log(Object.keys(fieldnotes).join(" "))'
```

The first check measures the mono MP3s copied into the works. Each reading is shaped offline.
[balance.js](../shared/together/balance.js) fixes the narration gain for playback, including
the reader. `listen.js` takes a copy of the real stereo signal at the browser output. It does
not open a microphone. `mix.py` locates every recorded line by correlation, then measures how
much of that line remains in successive half-second and 1.5-second windows. This catches a gain
drop under continuous music that a single loudness figure for the entire film would miss.

The mono aim is −18 LUFS. If the spread of active levels in overlapping two-second windows on a
single recording exceeds 4 dB, the mastering pass rebalances the uncompressed reading before
encoding it again. The stereo programme has a separate target of −16 ±1 LUFS and
a true-peak ceiling of −2 dBTP. A pause, the tail of a vowel and a soft consonant have different
levels. The test protects the voice from changes of gain, while leaving those differences intact.
Listen to transitions, quiet phrases and technical names as well. Measurements stop at the
digital output. A device, a player’s own levelling or a room can still affect what is heard.

## Project a film onto a 25 fps clock

Keep plenty of local space. The intermediate images for a single long print can occupy several
gigabytes. `.look/` and `Filme/` are local. Use the same language, device and browser throughout
a take. These commands produce the German edition of episode 8.

```sh
TRACK_ONLY=1 node tools/render.js de hold
node tools/render.js de hold
python3 -B tools/continuity.py de hold
```

The first pass performs the sound in a stereo OfflineAudioContext at 48 kHz. The second draws
the actual scene in 1920 × 1080 at exactly 1,920 audio samples per frame. Both must agree on
the timeline. The test harness hides the controls and makes room for optional subtitles.
It uses Chromium’s headless compositor. `ANGLE` selects an ANGLE backend when the default
`gl-egl` is unavailable.

For a visual study before a full performance, try `SAMPLE=6060-6240 node tools/render.js de morning`.
This saves only the requested sequence under `.look/studies/`. Its images and metadata are
kept separate from the print.

If a run was interrupted, repeat its command. The first unbroken run is preferable. Check all
resumed joins under `.look/roll/de/hold-1080-25-soft/joins/` against the corresponding images.
The comparison covers one instant. Follow persistent details across the whole shot, especially
a random public identifier, a receipt or a word. When necessary record an uninterrupted insert.
For example, the following frame numbers refer to one take of episode 2. Both ends are inclusive.

```sh
INSERT=1698-2910 node tools/render.js de number
python3 -B tools/continuity.py de number --take 1698-2910
```

Inspect both ends and the material between them. Once satisfied, use
`python3 -B tools/continuity.py de number --take 1698-2910 --apply`, repeat the continuity
check, then encode again. The old frames stay with the insert. For changed visuals or audio,
keep the old roll separately and start in a fresh directory. `VERIFY_CUES=1 node tools/render.js de hold`
is useful after a player clock change that does not affect a print. It compares times, frame
count and captions against the earlier take. It cannot verify artwork or a new sound mix.

## Encode, listen again and inspect pictures

```sh
node tools/reel.js de hold
python3 -B tools/mix.py --export de hold
python3 -B tools/proof.py de hold
```

The default is libx264 at CRF 15. `VIDEO_ENCODER=nvenc` uses the optional NVIDIA encoder at
QP 14. Both write BT.709 H.264, stereo AAC and a selectable subtitle track. Text also goes to
`CC/` as UTF-8 WebVTT and SRT. After a captions-only correction, `RECAPTION=1` on the reel
command copies the original audio and video streams. Repeat the export measurements and proof.

The proof checks presentation times, decodes every frame and compares embedded and separate
captions. It also lists dark spans, long holds, abrupt changes and local spikes of light. Check
these in motion and in adjacent frames. Fast moving objects, deliberate fades and time to read a
ledger all occur in this series. The light check is an editing aid. It cannot establish that a film
is safe for viewers with photosensitive epilepsy.

### Space for intermediate frames

Finish one film at a time when space is tight. The longest wide take here used about
8 GB for temporary frames and encoder segments. Once the MP4, sound, captions and joins
are checked, the final assembly, portrait pairing, sight register and audit can all read
the MP4 without the complete sequence of numbered JPEGs or the segments in that take’s
`picture/` directory. Keeping one image per second plus the frames around the cuts and
any flagged moments leaves a small review set. A fresh video encode will need another
capture if the full sequence is gone.

Keep both final video folders, the caption files, `mix.wav`, all timing and measurement
files, the version markers, proofs and the original recordings. The continuous film uses
the stereo WAVs. The register samples frames from the finished videos.

## Print the same performance for an upright phone

Make and inspect the wide copy first. Repeat for each work in each language. The renderer
opens the same work at 432 × 768 CSS pixels and composes it at 2.5× density for a 1080 × 1920
screen. The work chooses its own framing, text sizes and animation paths.

```sh
PORTRAIT=1 PAIR=1 node tools/render.js de hold
PORTRAIT=1 python3 -B tools/continuity.py de hold
PORTRAIT=1 node tools/reel.js de hold
PORTRAIT=1 python3 -B tools/mix.py --export de hold
PORTRAIT=1 python3 -B tools/proof.py de hold
```

The pair check requires identical voice timing, subtitle cuts, frame count and end time. The
reel copies the AAC packets of the verified wide MP4 in a single pass. The proof compares
the audio bytes and the separate text tracks, checks the time of every picture and scans
the upright print in its own 9 × 16 grid. The audit also compares the measurements after
decoding both tracks. Portrait rolls are under `.look/roll/portrait-de` and
`.look/roll/portrait-en`. Use the same `PORTRAIT=1` for studies or inserts in them.
A print with different timing needs its own soundtrack and cannot be distributed as a
matched pair. Keep that study separate.

## Screen the same sequence as one film

Once both wide editions have passed, the continuous version can be made from their
prints and the original stereo performances. Keep `mix.wav` in every roll. First test
a pair of adjacent films. The study stays under `.look/cinema/de/study`.

```sh
node tools/prologue.js
python3 -B tools/feature.py de --study say moonstone
python3 -B tools/feature.py de
python3 -B tools/feature.py en
```

The title animation has 224 frames. Eighteen reflected lights rise from the same
painted lake as in Ascent. Each chapter returns to the star before the next takes
its place. The editor compares the whole shore, the light and its movement on the
following frame. All time codes remain on the 25 fps clock. A short equal-power
crossfade touches the shore ambience on either side of the edit, clear of speech.
The first chapter includes the prologue. Only the last chapter keeps the final
wordmark. There are no fades or speed changes in the voices.

`--plan` checks the cuts and prepares the sound without encoding. The encoder can
use `VIDEO_ENCODER=nvenc` as for the individual prints. `--check` reads back an
existing film. It checks every frame timestamp, all chapter markers, embedded
and separate subtitles, integrated loudness, true peak and every spoken line.
It compares the delivered pictures with the individual master prints every
800 ms and checks the luminance at the edits. Review the joins in motion as well.

## Assemble the portable edition

After printing both languages for all 18 films, run

```sh
node tools/guide.js
node tools/paper.js
node tools/audit.js --pdf --portrait
node tools/sight.js
node tools/portable.js --portrait --cinema
node tools/test-library.js Filme/index.html
```

Omit `--cinema` to prepare a library without the continuous cut. For a set of wide
prints alone, omit both `--portrait` flags. With the paired set, the
player chooses the layout at the start of each film. Rotating a device while a film is
running preserves its source, playback position and sound.

The guide includes a spoken transcript, timed chapter links, readings, source notes, three
charts and an illustrated glossary of 24 terms. The two BTC/USD tables in `Daten/` provide
annual volatility and daily log returns. The test examples reconstruct each of the 14 annual
figures, the trading halt check and both seven-year calendars from those returns.
`--covers` on the guide command repaints both covers. The paper test compares every line of
both transcripts with the scripts and verifies page geometry in the two PDF editions. The audit joins the native session, the print and every
mono recording, and checks the file digests. The picture register has four frames for each
spoken passage. The last test opens the portable shelf directly from disk on desktop and phone.

For intermediate reviews the guide, paper, audit, sight and portable commands also accept
`--proof`. Partial results are working copies. For the finished edition, keep the whole
`Filme/` folder together and open `index.html`. The files are portable. Nothing in this process
publishes a work, updates a server or changes an Umbrel package.
