---
name: making
description: Build a work for Ascent, or change one. The files it consists of, what the locked window forbids, what a work can say to Ascent, sizes, phone and reduced motion.
---

# Making a work

Choose a name of 1 to 13 characters (a-z, 0-9, hyphen).

- **Without a build** (the first choice): write `works/<name>/index.html` and its files by hand, as modules if you like.
- **With a build** (TypeScript, packages, a framework): put a `package.json` with a `build` script into `src/<name>/`,
  its own packages in it, and let it write *everything* to `../../works/<name>/`, `work.json` and the preview
  included. In the sources the preview lies in `public/` and the description is `src/<name>/about.json`, which the
  build copies to `work.json`: Ascent takes every folder with a `work.json` for a work, and two with one name for a
  mistake. Then run `npm install`. Any tool will do; with
  Vite set `base: "./"`, `build.outDir: "../../works/<name>"` and `build.emptyOutDir: true`.

Name files with relative addresses. Files without an ending and hidden files are left behind.

## What the window forbids

It runs in a sandbox without a network and without an origin of its own.

- Every script, font, picture and sound is a file in the folder. No CDN, no Google Fonts. `npm run check` names what is missing.
- `fetch("data.bin")` of an own file works, and so do own pictures and models.
- Bare package names (`import "three"`) need a build or an import map to a file in the folder.
- No `<iframe>`, `alert`, `prompt`, download, clipboard, cookie, service worker, shared worker, audio worklet,
  IndexedDB or shared memory. A plain `Worker` works. Load code later with `import()`, never with a new `<script type="module">`.
- `localStorage` works there and Ascent keeps it, up to 1 MB, but it may be missing or full. Wrap it, and run without it:

```js
const recall = () => { try { return JSON.parse(localStorage.getItem("state")); } catch { return null; } };
const keep = (state) => { try { localStorage.setItem("state", JSON.stringify(state)); } catch { /* new next time */ } };
```

- Sound starts only after a touch: make or resume the `AudioContext` in `pointerdown` and again in `pointerup`, and
  suspend it when `document.hidden`. Ascent has no switch for it, so the work needs a small one of its own.
- A link leads out only after a click, and Ascent asks the person first.
- Escape closes the work, unless you call `preventDefault()` on it.

At most 500 files and 200 MB. Aim for less than 5 MB: people wait for it.

## What it can say to Ascent

All of it is optional. Outside of Ascent `ascent` is missing, so ask with `globalThis.ascent?.`. Everything but
`languages`, `onLanguages` and `onSpot` returns a promise, which fails with a plain reason when Ascent refuses.

```js
// The end. In a playlist the next work begins at once, so let the last picture stand for a few seconds first.
globalThis.ascent?.finished().catch(console.warn);

// Where the person is, up to 200 characters. People can hang a comment on it, and others jump there with it.
globalThis.ascent?.bookmark("chapter-3").catch(console.warn);
// Called with such a spot, at once when the work was opened at one. Anybody can write one: check it.
globalThis.ascent?.onSpot((spot) => goTo(spot));

// The languages of the person, the best first, such as ["pt-BR", "en"]. Called at once and at every change.
if (globalThis.ascent) ascent.onLanguages(speak);
else speak(navigator.languages);

// More rights: ask at the moment they are needed. The work has to be good after a no as well.
if (await globalThis.ascent?.ask("microphone")) (await ascent.microphone(audioContext)).connect(analyser); // an AudioNode
if (await globalThis.ascent?.ask("camera")) context.drawImage(await ascent.camera(), 0, 0); // a canvas with the newest picture
if (await globalThis.ascent?.ask("motion")) await ascent.motion(({ beta, gamma, x, y, z }) => tilt(beta, gamma));
if (await globalThis.ascent?.ask("https://example.com/data/")) await fetch("https://example.com/data/today.json"); // GET, 60 a minute, 5 MB each
if (await globalThis.ascent?.ask("wss://example.com/ticks")) new WebSocket("wss://example.com/ticks");
```

`npm run show` asks you what Ascent would ask people, and after a yes everything above works. Get the no right first: give
the hand another way to do the same.
Microphone, camera and motion never come from `navigator.mediaDevices` or `deviceorientation`; those stay silent.

## Phone, hands, eyes

- One layout from 390 x 844 to 1280 x 800 and beyond. Compute places from `innerWidth` and `innerHeight` at every
  `resize`. `<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">`.
- Pointer events, not mouse events. `touch-action: none` on what is dragged, targets of at least 44 px.
- Ascent lays its own bar over the upper right corner, 70 px high and on a phone almost as wide as the screen. Put
  nothing there that has to be read or touched.
- Everything works with the keyboard, and what can be touched has a name for screen readers. On a canvas lay
  invisible `<button>`s over the things.
- `prefers-reduced-motion`: the same work without shaking, rushing and flashing, not a poorer one.
- WebGL works, but must survive a slow phone: measure the time per picture and lower the resolution when it is too long.
- Limit the canvas to twice the pixels (`Math.min(devicePixelRatio, 2)`) and move things by the time that has passed, not per frame.

## What makes it worth somebody's time

It should feel like cinema, never like school.

- **Show, never explain.** At most one short sentence on the screen at a time, and most of the time none. Never a
  headline with a paragraph, a "Step 2 of 5" or a "Did you know".
- **Whoever does nothing sees what to do.** After some ten seconds the work shows it by itself.
- **One light, one palette, one typeface.** Dark or bright, but with depth: a source of light, a front and a back,
  shadows. Not: a gradient in purple, floating cards, emoji, the standard font of the system.
- **Everything answers**, in picture and sound at the same moment. Sound is half of it. Make it with Web Audio:
  notes from one scale, a little echo, quiet.
- **Movement has weight.** Ease in and out, overshoot a little, let things settle. Nothing jumps, nothing is ever quite still.
- **It ends or it stays.** A film has a last picture. An instrument or a place is still there tomorrow as it was left.

Use only fonts, pictures and sounds whose license allows it. Write each into `ASSETS.md` with its source, and put
the text of a font's license next to it.
