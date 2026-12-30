# Make your own works for Ascent

Films you can touch, instruments, games, small worlds: this template holds everything you need to make them and to publish them in
[Ascent](https://github.com/bitsperity-oss), the app where people share interactive works from their own Umbrel.

Two finished examples show you and your agent what a work can be.

- **What the Rain Plays**: the roof leaks in six places, and the storm becomes your band. Plain files, no build.
- **It Was Never About Squares**: lift a rope, pour sand into a heart, fly close to the speed of light. In 3D, with a build.

More to look at: [everything bitsperity made for Ascent](https://github.com/bitsperity-oss/ascent-media).

## How it goes

You need an idea and a coding agent, such as Claude Code. You do not need to program.

1. **Copy this repository.** On GitHub press *Use this template*, then *Create a new repository*, and make it public.
2. **Open the copy with your agent** and give it one idea:

   > Read AGENTS.md. Idea: a lighthouse that only shines when you are quiet.

   It helps you to set up what is missing, builds the work and tests it.
3. **Watch it grow.** Your agent gives you a link to a draft in your own Ascent. It changes by itself with every step
   your agent takes. Play with it and say what you want different, in your own words.
4. **Publish it.** Press *Publish this* in the draft, or add your agent in the settings of your Ascent and say *publish
   it*. You get a link to hand on.

Your copy can hold as many works as you like. The two examples may stay; they are not published in your name. To remove
one, delete its folders in `works/` and `src/` and its file in `tours/`.

## Do it by hand

You need [Node.js](https://nodejs.org) 22.16 or newer. The checker and player come with the template
as a versioned [Ascent Engine package](vendor/). Keep it in your copy.

```sh
npm ci
npm run show works/rain     # then open the address it prints; it asks you what Ascent would ask people
```

A work is a folder in `works/` with an `index.html` and a `work.json`. Use any tool you like to make it. All commands
and folders are explained in [AGENTS.md](AGENTS.md), how to build and publish in [.claude/skills](.claude/skills).

### Updating an older copy

If your checker still comes from a Git URL, copy the engine package in `vendor/` from the
[current template](https://github.com/bitsperity-oss/ascent-template). In `package.json`, replace the old
checker dependency and the `check` and `show` scripts with the template's entries. Bring over the changes
to `tools/look.js` as well. Run `npm install` once, then `npm run check`. Commit the package and
the updated files, including `package-lock.json`. Your own works stay where they are.

## Work API

The [guide to the work API](.claude/skills/making/SKILL.md#what-it-can-say-to-ascent) shows how to follow
language changes, leave a bookmark and open a shared spot. The installed package includes the TypeScript
definitions in `@bitsperity/ascent-engine/maker`.

## License

Ascent Engine is licensed under Apache-2.0. Its license is included in the package.

Code is under the [MIT license](LICENSE), words, pictures and music under [CC BY 4.0](LICENSE-CONTENTS). Fonts and
other things made by somebody else are listed in [ASSETS.md](ASSETS.md). Your own works can have any license: name it in
their `work.json`.
