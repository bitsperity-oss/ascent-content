# Making works for Ascent

Ascent is a network of interactive works on any subject. A work is a folder of finished web files with a
`work.json`. People open it full screen, in a locked window without a network. This repository holds as many
works as its maker wants.

You were probably given one idea. Take it all the way to a checked work, without asking the person to edit a file. Most
people here do not program: they talk, look and decide, and you do the rest.

The first time, **starting** sets everything up, so that they see each push live in their Ascent. Then:

1. **idea**: find the one moment the work exists for.
2. **making**: build it.
3. **describing**: write `work.json` and make the preview.
4. **placing**: find where it lies in the universe.
5. **testing**: check it, look at your own pictures, fix what looks cheap.
6. **publishing**: only when the person says so. It puts their name on something public.
7. **answering**: later, when people have talked about it.

Each is a skill in `.claude/skills/<name>/SKILL.md`. Read it when you come to that step.

## Where things are

| | |
|---|---|
| `works/<name>/` | What people get, exactly as it lies there. |
| `src/<name>/` | The sources of a work that needs a build. Then everything in `works/<name>/` is made by it: **never edit it there.** |
| `tours/<name>.js` | Plays the work while pictures of it are taken. |
| `tools/` | The commands below. |

A work that needs no build has no `src/<name>/`; edit it in `works/<name>/`. `works/rain` is one, `works/pythagoras`
has a build. Both are examples of the finish expected here. Never change them for a work of your own.

## Commands

```sh
npm install                      # once, and after you add a src/<name>/package.json
npm run build                    # builds every work that has sources
npm run check                    # checks every work as Ascent does before publishing
npm run show works/<name>        # opens one in the locked window and stays open until you end it
npm run look works/<name>        # takes pictures of it on a desktop and a phone, fails on any error
```

`npm run look` needs a browser once: `npx playwright install chromium`.

Commit when a work is checked, sources and finished files together. Push only what the person allowed; with a
draft open that is every step, asked once. This repository is public: no names, addresses, keys or private paths.
