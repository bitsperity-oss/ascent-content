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
python3 -B tools/test-mix.py
python3 -B shared/together/master.py --check --built --json .look/voice-check.json
node tools/listen.js de hold
python3 -B tools/mix.py de hold
```

Repeat the last two commands with each film identifier and each of `de` and `en`. The order is
`Object.keys(fieldnotes)`. For a list use

```sh
node --input-type=module -e 'import {fieldnotes} from "./shared/together/fieldnotes.js"; console.log(Object.keys(fieldnotes).join(" "))'
```

The regression test makes a copy of the first film's German dialogue in memory.
For three seconds the voice loses 6 dB while a different sound replaces exactly
the missing energy in every 250 ms block. The test must detect the change even
though the overall RMS level stays constant. It also checks for a smaller 1.5 dB
loss, a dropout and a late entrance. Natural pauses must pass.

The mastering check measures the mono MP3s copied into the works. Each reading is shaped offline.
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
The comparison covers one instant. A `crop=width:height:x:y` beside a score locates pixels
whose brightness differs by more than 40 levels. Inspect this region at full size too.
An altered pen stroke can fit in a few thousand pixels of an otherwise matching frame.
Follow persistent details across the shot, especially a public identifier, a receipt or a
signature. When necessary record an uninterrupted insert.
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

For a correction limited to reference links, first compare the compiled player before
and after the edit. Confirm that only the reader's reference text or destinations changed.
Leave the original version markers on both takes. Repeat the clock comparison for both
languages in both layouts, adding `PORTRAIT=1` for the phone. For example, run
`PORTRAIT=1 VERIFY_CUES=1 node tools/render.js de drop`. When the phone copy predates
the reference edit, the audit requires an identical source version for the two takes
and a separate timing proof for each. A change to anything shown or heard in the
film needs new prints.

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

A damaged picture can hold steady over multiple frames at an unremarkable *mean*
brightness. The proof also looks for extreme shadows and highlights occupying **the same
frame**. This catches an oversized sprite covering the island during the pullback in
film 9. A gradual fade to snow in film 8 and a dark sky full of stars are valid.
Run `python3 -B tools/test-proof.py` for the regression examples. To add this
check to an earlier proof, run `python3 -B tools/proof.py --exposure de hold`
(or set `PORTRAIT=1` for the upright print). The check verifies the file digest
before decoding the existing MP4. It does not need temporary source frames.

The default H.264 decoder is FFmpeg's software decoder. If the machine also has
`h264_cuvid`, you can offload decoding to the GPU for the full readback, register
and continuous cut with `VIDEO_DECODER=cuvid`. Compare the raw YUV 4:2:0 frames from
both decoders before using that option on another system. The screen and audio
measurements are unchanged.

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

For a new composition, prepend `REHEARSE=1` to the first command. The rehearsal
runs the film clock without storing any JPEGs and leaves the timing in
`.look/rehearsals/portrait-de` or `.look/rehearsals/portrait-en`. It can catch a shift
before a long take. It cannot certify pictures or account for all rendering side effects.

The taller calling card in film 2 gives the sand a longer fall. The portrait direction
eases the fall and times the hold on the masked number to the next voice entrance.
On the narrow shore in film 6, the writing spans a different patch of sand. Once the
tide has erased the last letter, time the quiet pause on the water to the same cue.
In English, leave two more frames on the finished inscription before the wave arrives.
The wave, the words and the next camera move retain their own pace.
In German film 9 the camera watches a different neighbour. The moment of agreement
comes two frames later, so we shorten the following hold. In film 17 the taller page
takes three more frames to turn. Its final refocus takes 20 frames instead of 23.
[Portrait direction](portrait.js)
runs only during those mobile prints. Each take records the changed intervals in
`staging.json` and pins the direction for resumed runs. The unedited movement of
the original Ascent works follows each device on its own time.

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
python3 -B tools/test-feature.py
node tools/prologue.js
python3 -B tools/feature.py de --study say moonstone
python3 -B tools/feature.py de --all-frames
python3 -B tools/feature.py en --all-frames
```

The edit test cuts a sequence of 403 distinct pictures between keyframes. It decodes the
assembled movie and compares the two grey values identifying **every** frame with its source.
A dropped picture and an extra repeat would keep the count correct but fail this test.
You can repeat the test with the optional encoder and decoder variables below.

The title animation has 224 frames. `node tools/prologue.js --poster` updates just the
programme's still for an existing title. The MP4 carries its own light warning. The
programme shows the same warning as accessible text below the player.

Eighteen reflected lights rise from the same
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
It checks the luminance at the edits. By default the picture comparison samples
one frame every 800 ms in each chapter. For the finished cuts, use `--all-frames` to
compare every frame with the original title artwork or the corresponding individual
print. Use `--check --all-frames` to extend an earlier test without re-encoding.
Review the joins in motion as well.

Each complete film must fit in a single file smaller than 4 GiB. Most shots use an average
rate per chapter. The foam, light on the seafloor, waterfall, snow and pencil dust get
additional bits around named dialogue cues. The window moves with the speech in each
language. On NVENC the historical carousel keeps its moving grain at CQ 14.
Among CQ 12, 14 and 16 this gave the highest minimum SSIM over the shot in German.
The other detail shots use CQ 16. With x264 both rates use the same mode
to preserve the picture parameter set when the streams are joined. The assembler
compares decoder headers across all segments before joining them. A mean SSIM below 0.965
in a chapter, a sampled picture below 0.89 or a luminance jump over 6 RMS at the shore
calls for review. These are editing thresholds for this series.

## Assemble the portable edition

After printing both languages for all 18 films, run

```sh
node tools/guide.js
node tools/paper.js
python3 -B tools/test-stereo.py
python3 -B tools/stereo.py --cinema
node tools/audit.js --pdf --portrait --cinema
node tools/sight.js
node tools/portable.js --portrait --cinema
node tools/test-library.js Filme/index.html
node tools/test-playthrough.js
node tools/test-playthrough.js --fullscreen
node tools/test-programme.js --print
python3 -B tools/test-package.py --manifest
```

The stereo check compares the actual AAC playback to the input of the encoder,
including music, ambience, the last fade and all chapter transitions. It reads
the two channels separately. Windows last 250 ms, start every 50 ms and enter
the comparison when their input RMS exceeds −50 dBFS. The ratio of RMS levels
measures gain. The cosine of the two sample vectors tests the waveform even if
a channel kept its level but changed polarity. We flag more than 0.75 dB of
change, a cosine below 0.95 or a missing 10 ms block at an audible level.
These are screening thresholds for this production. The separate comparison
with the clean voice in `mix.py` can also find a dip already present in the mix.
The stereo regression tests include a drop confined to the right channel and a
fault crossing a buffer boundary. The per-channel readings and times are in
`Daten/Stereo.csv`. The two-channel check needs both image formats. Omit
`--cinema` to check just the short films, or skip it for a wide-only study.

The last check is for the complete 74-video edition. It checks local links and filenames,
including collisions on case-insensitive drives. Every link in the glossary needs a target,
and each spoken passage must be reachable at its measured time from the book and the
picture register. The check reads the captions from the MP4s again,
compares them with the SRT and WebVTT files and checks the copies in the HTML players.
Before writing `Filme/SHA256SUMS`, it compares video hashes with approved prints and
requires both continuous cuts to have passed the comparison of every frame. After copying the whole folder,
run `sha256sum --check --quiet SHA256SUMS` inside the copy to detect transfer errors.
Keep working proofs outside the finished folder.

Omit all `--cinema` flags to prepare a library without the continuous cut. For a set of wide
prints alone, omit both `--portrait` flags. With the paired set, the
player chooses the layout at the start of each film. Rotating a device while a film is
running preserves its source, playback position and sound.

In a file manager, `START.txt` lists the playback options in German and English.
For a small screening on a laptop or USB drive, copy just one pair from `Filme/Kino/`.
For example, `Die-39-Minuten.mp4` and `Die-39-Minuten.html` travel together.
The HTML file carries its own poster, fonts, credits, notices, chapters, subtitles and
reading notes. It gets chapter times from the checked MP4. Selecting Print produces a
single A4 programme. Only following an external reference needs a connection.
The programme test uses the real local file, changes chapters on desktop and phone,
checks the requested files and both text tracks, and confirms the print fits one page.
With `--print` it also puts the checked handouts in `Kino/Programm-DE.pdf` and
`Kino/Programme-EN.pdf`. The titles and printed times are checked against the
embedded chapter markers in the final MP4s.

The guide includes a spoken transcript, timed chapter links, readings, source notes, three
charts and an illustrated glossary of 24 terms. The two BTC/USD tables in `Daten/` provide
annual volatility and daily log returns. The test examples reconstruct each of the 14 annual
figures, the trading halt check and both seven-year calendars from those returns.
`--covers` on the guide command repaints both covers. The paper test compares every line of
both transcripts with the scripts and verifies page geometry in the two PDF editions. The audit joins the native session, the print and every
mono recording, and checks the file digests. With the continuous cuts it also prints
a fourth sheet. On screen the tables place labels beside each value on smaller displays. The print
check also inspects those labels and their fit at the layout breakpoint and at
320 and 390 CSS pixels. The two CSVs include the chapter markers, voice onsets in
the final films and measured levels after the final AAC encode. `Filmpruefung.csv` also records the
number of film frames compared per chapter, mean and lowest SSIM and the time of the
lowest value. The picture register has four frames for each
spoken passage. The library test opens the portable shelf directly from disk on desktop and phone.
The playthrough test starts the series once per language and screen. It seeks to a long caption
and the ending of every film. Each real end must carry the volume, playback speed and subtitle
choice through to the next film. In fullscreen a single video element must stay in
fullscreen across all 17 cuts. Some browsers expose both the MP4 subtitle stream
and the portable WebVTT track. The library test simulates a viewer choosing the
embedded track, followed by the browser clearing both when it opens a new file.
It also simulates a failed file read and two language changes before the first file loads. The reader's link must still
take the viewer to the requested line. For just one playthrough, use
`node tools/test-playthrough.js Filme/index.html en phone`.

For intermediate reviews the guide, paper, audit, sight and portable commands also accept
`--proof`. Partial results are working copies. For the finished edition, keep the whole
`Filme/` folder together and open `index.html`. The files are portable. Nothing in this process
publishes a work, updates a server or changes an Umbrel package.
