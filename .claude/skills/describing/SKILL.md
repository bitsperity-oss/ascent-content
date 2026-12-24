---
name: describing
description: Write the work.json of a work for Ascent and make its preview. Use when a work runs, or when its title, place, tags or languages change.
---

# Describing a work

`works/rain/work.json` is a complete one. All fields are required except `tags` and `warning`, and no others are allowed.

| Field | |
|---|---|
| `name` | 1 to 13 of a-z, 0-9 and hyphen, never changed later: it is part of the link. |
| `title` | Up to 80 characters. A title of a film, not of a lesson. |
| `summary` | Up to 160. What the hand does and what comes of it. |
| `description` | Up to 2000. Why somebody should open it. Do not give away the surprise. |
| `kind` | film, game, music, tool, simulation, story, art, or a word of your own. |
| `place` | 1 to 6 steps through the universe, from wide to narrow: `["Music", "Instruments"]`. In English, so that all works meet. By subject, not by technique. |
| `tags` | Up to 10 words people search for. |
| `languages` | Every language the work itself speaks, the original first. Only those: Ascent offers them to people. `[]` for a work without words: it shows whatever language somebody chose. |
| `preview` | A picture (webp, jpg, png, avif) or a short silent video (webm, mp4) in the folder. |
| `minutes` | How long it takes somebody who does not hurry. |
| `devices` | `phone`, `desktop` or both. Only what you have looked at. |
| `license` | Of the whole work, such as `CC-BY-4.0`. |
| `warning` | Only for something people should know before: flashing light, violence. |

`title`, `summary` and `description` are a text, or one per language: `{ "en": "…", "de": "…" }`. Give every language
in `languages` its own, written new and not word by word.

## The preview

It is all most people ever see of the work: small, half dark, and with the title over its lower half. Take the
most beautiful moment, not the first screen. One thing, large, a little above the middle, no text in it, at least
1280 x 800, less than 300 KB. The check does not look at it, so look yourself.

`--on sharp` runs the tour on a desktop in double pixels. Let the tour take one more picture there, without the text and
cut to the thing, and turn it into `webp`:

```js
await snap("preview", { style: "p, button { visibility: hidden }", clip: { x: 260, y: 100, width: 960, height: 600 } });
```

```sh
npm run look works/<name> -- --on sharp
npm run preview .look/<name>/sharp-preview.png works/<name>/preview.webp
```

With a build, write both into the sources instead (`src/<name>/about.json`, `src/<name>/public/preview.webp`) and build again.
