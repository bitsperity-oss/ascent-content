# Works for Ascent

Films you can touch, instruments, games, small worlds. Everything in here runs in
[Ascent](https://github.com/bitsperity-oss), the app where people share interactive works from their own Umbrel.

## Pass It On · Die 39 Minuten

Nora can see the bakery across the river. Walking there takes forty minutes. The eighteen films follow
the drawing she sends across the valley, the people who pass it on, and the bridge they build together.
They play in German and English. Controls, transcripts, sources and reduced motion are available throughout.

With Node.js 22.16 or later, run `npm ci` once, then `npm run series`. Open the local address it prints.
The screening loads the finished works from this checkout in Ascent’s sandbox. No account or app update
is needed. For one film, try `npm run show works/hold`.

[Die Reihe und ihre Quellen](vision/Stand.md) · [Production and checks](tools/PRINTS.md) · [Credits](ASSETS.md)

## Two more works to try

- **It Was Never About Squares**: lift a rope, pour sand into a heart, fly close to the speed of light.
- **What the Rain Plays**: the roof leaks in six places, and the storm becomes your band.

## Make your own

You need an idea and a coding agent, such as Claude Code. You do not need to program.

1. **Copy this repository.** On GitHub press *Use this template*, then *Create a new repository*, and make it public.
2. **Open the copy with your agent** and give it one idea:

   > Read AGENTS.md. Idea: a lighthouse that only shines when you are quiet.

   It helps you to set up what is missing, builds the work and tests it.
3. **Watch it grow.** Your agent gives you a link to a draft in your own Ascent. It changes by itself with every step
   your agent takes. Play with it and say what you want different, in your own words.
4. **Publish it.** Press *Publish this* in the draft, or add your agent in the settings of your Ascent and say *publish
   it*. You get a link to hand on.

Your copy can hold as many works as you like. The works that are in it may stay; they are not published in your name. To remove
one, delete its folders in `works/`, `src/` and `tours/`.

## Do it by hand

You need [Node.js](https://nodejs.org) 22 or newer.

```sh
npm install
npm run show works/rain     # then open the address it prints; it asks you what Ascent would ask people
```

A work is a folder in `works/` with an `index.html` and a `work.json`. Use any tool you like to make it. All commands
and folders are explained in [AGENTS.md](AGENTS.md), how to build and publish in [.claude/skills](.claude/skills).

## License

Code is under the [MIT license](LICENSE), words, pictures and music under [CC BY 4.0](LICENSE-CONTENTS). Fonts and
other things made by somebody else are listed in [ASSETS.md](ASSETS.md). Your own works can have any license: name it in
their `work.json`.
