---
name: testing
description: Check a work for Ascent and look at it on a desktop and a phone in the locked window. Use after every change to a work and before saying that it is done.
---

# Testing a work

```sh
npm run build
npm run check
npm run look works/<name>
npm run look works/<name> -- --calm --language de --on phone
npm run look works/<name> -- --refuse                    # only for a work that asks for more rights
npm run look works/<name> -- --spot chapter-3            # only for a work with bookmarks
```

**`check` says what Ascent would refuse.** It fails here on "This will be missing when it runs" too, which is
no refusal but almost always a mistake: a file that is not there, an address on the network.

**`look` says whether it runs.** It opens the work in the locked window, prints what it logs, fails on every error and
puts pictures into `.look/<name>/`. It says yes to whatever the work asks for; its microphone beeps once a second and its
camera shows a moving picture. Without a tour that is one picture after three seconds, which proves little. Write
`tours/<name>.js` that plays the work like a person:

```js
/** `page` has the keyboard, `work` is the window of the work, `snap(name)` takes a picture, `drag` uses a finger on phones. */
export default async function ({ page, work, snap, drag, size }) {
  await page.waitForTimeout(1500);
  await snap("1-start");
  const box = await (await work.$("button")).boundingBox();
  await drag({ x: box.x + box.width / 2, y: box.y + box.height / 2 }, { x: 300, y: 600 });
  await page.waitForTimeout(800);
  await snap("2-after");
}
```

Give it every important moment, the end too, and let it `throw` when something did not happen: a thing that was not
moved, a state that is gone after `page.reload()`. A picture alone does not fail. A tour may take minutes: run it in the background, one size at a time with
`--on`. For a long work let the tour jump: `works/pythagoras` puts an object on
`globalThis` that runs the film faster than the clock.

**Open every picture and look at it.** An agent that does not look delivers something broken. Ask of each:

- Is the text readable, inside the screen, on nothing busy? Is the upper right corner free?
- Is it as good on the phone, or only smaller? Are there large dead areas?
- Would you stop at this picture if it were a still of a film? If not, name what looks cheap (flat light, even
  spacing, thin default lines, no depth) and change that. Do this at least twice.

Then try what a tour forgets: do nothing for fifteen seconds. Turn the phone (`--on phone-side`). Press only keys. If
the work keeps something, open it again: is it still there? A work that saves when it closes also undoes a `localStorage.clear()`
from a tour, so stop it from saving before `page.reload()`. `look` serves the files as they are: build before it runs, not
while. You cannot hear, so say that nobody has listened to it yet. When the person wants to try it, start `npm run show works/<name>` in the background and give
them the address.
