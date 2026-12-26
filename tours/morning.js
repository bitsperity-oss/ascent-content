/**
 * Plays the last film. Nobody has to touch anything in it, so MOMENT=idle sees the same.
 * It throws when a line, a picture or a label never came.
 */
export default async function ({ page, work, snap, size }) {
  await work.waitForFunction(() => globalThis.stage, null, { timeout: 90000 });
  const must = (is, what) => {
    if (!is) throw new Error(`${size}: ${what}`);
  };
  const only = new RegExp(process.env.ONLY ?? "");
  // Freeze the wall clock while each camera position is examined.
  await work.evaluate("{ const real = requestAnimationFrame, now = performance.now(); globalThis.requestAnimationFrame = draw => real(() => draw(now)); }");
  const run = (seconds) => work.evaluate((s) => film.run(s, 1 / 20), seconds);
  const when = async (test, most, what) => {
    const ready = typeof test === "string" ? test : "(" + test + ")()";
    if (await work.evaluate(`(async () => {
      film.isBlind = true;
      try {
        for (let t = 0; t < ${most}; t += 0.1) {
          if (${ready}) return true;
          await film.run(0.1, 0.05);
        }
      } finally {
        film.isBlind = false;
      }
    })()`)) return;
    throw new Error(`${size}: this never came: ${what}. ${await work.evaluate(() => `${stage.state.act}, ${stage.state.beat}, line: ${document.querySelector("#together-line").textContent}`)}`);
  };
  const beat = (act, name) => `stage.state.act === "${act}" && stage.state.beat === "${name}"`;
  const act = (name) => `stage.state.act === "${name}"`;
  const shoot = async (name, after = 0) => {
    await run(after || 0.02);
    if (!only.test(name)) return;
    // What is written fades in by the clock on the wall, and that takes as long as the machine needs.
    await work.waitForFunction(() => [...document.querySelectorAll(".label:not(.gone), #sum:not(.gone), #sum:not(.gone) p.shown")].every((one) => getComputedStyle(one).opacity === "1"), null, { polling: 60, timeout: 9000 });
    await page.waitForTimeout(500);
    await snap(name);
  };
  /** A label that can be seen, with the tool in it when it has one, inside the picture and not under the line of the narrator. */
  const says = async (text) => {
    // It opens by the clock on the wall and is laid anew in every step of the film.
    await work.waitForFunction((text) => [...document.querySelectorAll(".label.shown")].some((one) => one.textContent.includes(text)), text, { polling: 60, timeout: 9000 }).catch(() => {});
    await page.waitForTimeout(700);
    await run(0.05);
    const box = await work.evaluate((text) => {
      const one = [...document.querySelectorAll(".label.shown")].find((one) => one.textContent.includes(text));
      const r = one?.getBoundingClientRect();
      const line = document.querySelector("#together-line").getBoundingClientRect();
      return one && { isIn: r.left >= 0 && r.right <= innerWidth + 1 && r.top >= 0, isFree: r.bottom <= line.top + 4, isAnswered: !one.matches(".pair") || one.matches(".answered") };
    }, text);
    must(box, `no label says ${text}`);
    must(box.isIn && box.isFree, `the label ${text} lies outside the picture or on the line`);
    must(box.isAnswered, `the tool of ${text} is not shown`);
  };
  must((await work.evaluate(() => stage.missing.length)) === 0, `the valley has changed, the daylight does not fit into it any more: ${await work.evaluate(() => stage.missing.join())}`);
  await work.evaluate((ratio) => film.sharpen(ratio), size === "sharp" ? 2 : 1);

  await when(act("valley"), 24, "the evening");
  await shoot("01-lamp", 1.4);
  await when(beat("valley", "out"), 24, "the click");
  await shoot("02-out", 0.55);
  await when(beat("valley", "lights"), 24, "the lights of the people");
  await shoot("03-lights", 2.6);

  await when(act("voice"), 24, "the account");
  await shoot("04-account", 0.9);
  await when(beat("voice", "crumbles"), 24, "it falls to pieces");
  await shoot("05-key", 2.3);
  await when(beat("voice", "kept"), 24, "the key in the stone");
  await run(0.9);
  await says("Moonstone");
  await shoot("06-moonstone");
  await when(act("words"), 24, "the beach");
  await shoot("07-song", 1.7);
  await when(beat("words", "relays"), 6, "the windows");
  await shoot("08-relays", 1);
  await when(beat("words", "home"), 24, "the lighthouse");
  await run(0.8);
  await says("Beacon");
  await shoot("09-beacon");
  await when(act("wakes1"), 24, "the left side of the valley");
  await shoot("10-voice-woken", 2.2);

  await when(beat("money", "coin"), 24, "the water");
  await run(0.14);
  await says("Bitcoin");
  await shoot("11-bitcoin");
  await when(beat("money", "fast"), 24, "the flash");
  await run(0.43);
  await says("Lightning");
  await shoot("12-lightning");
  await when(beat("money", "cash"), 24, "the letter");
  await run(1.2);
  await says("Cashu");
  await shoot("13-cashu");
  await when(act("wakes2"), 24, "the right side of the valley");
  await shoot("14-money-woken", 2.2);

  await when(act("work"), 24, "the table");
  await shoot("15-idea", 0.32);
  await when(beat("work", "found"), 24, "Horizon");
  await run(0.6);
  await says("Horizon");
  await shoot("16-horizon");
  await when(beat("work", "signed"), 24, "the contract");
  await run(0.8);
  await page.waitForTimeout(1500);
  must(await work.evaluate(() => document.querySelector("#contract.shown") && document.querySelectorAll("#contract path").length === 2), "the contract has no two names");
  await shoot("17-contract");
  await when(act("learn"), 24, "the page");
  await shoot("18-page", 1.5);
  await when(beat("learn", "torn"), 24, "the page tears");
  await run(0.51);
  await says("Ascent");
  await shoot("19-mountain");
  await when("film.leaf?.voyage > .73", 12, "against the current");
  await shoot("19a-leaf", 0.2);
  await when("film.bench?.ask === 1", 23, "which time");
  await shoot("19b-question", 0.23);
  await when("film.bench.hand === 300", 21, "five hours");
  await shoot("19c-first", 0.15);
  await when("film.bench.hand === 375", 21, "price rise");
  await shoot("19d-price", 0.35);
  await when("film.bench.case === 'raise' && film.bench.hand === 300", 21, "wage rise");
  await shoot("19e-wage", 0.55);
  await when("film.bench.case === 'high' && film.bench.valued", 19, "after costs");
  await shoot("19f-high", 0.57);
  await when("film.bench.case === 'low' && film.bench.hand === 150", 18, "two and a half hours missing");
  await shoot("19g-low", 0.73);
  must(await work.evaluate(() => film.bench.tools.low.net === -50 && film.bench.tools.high.net === 25), "saving scenarios disagree");
  await when("film.clocks?.active === 1", 19, "two clocks");
  await shoot("19h-both", 0.26);
  await when("film.clocks.delta === 1", 18, "a call saved");
  await shoot("19i-active", 0.33);
  must(await work.evaluate(() => {
    const { self, provider, smoothPath, saved } = film.clocks;
    return saved === 12 && self.active - smoothPath.active === 2 &&
      [provider, self, smoothPath].every((p) => p.left === 15990 && p.amount === 84000 && p.active <= p.elapsed);
  }), "unequal start, fee or delivery");
  await when("film.clocks.easy && film.clocks.delta === 1", 14, "a quick provider");
  await shoot("19j-ready", 0.33);

  await when(act("sunbreak"), 24, "the sun");
  await shoot("20-sun", 1.2);
  await shoot("21-all", 2.4);
  await when(act("bridge"), 24, "the bridge");
  await shoot("22-bridge", 1.6);
  await when(beat("bridge", "stands"), 24, "there it stands");
  await shoot("23-stands", 1);
  await when(beat("bridge", "people"), 24, "the lights were people");
  await shoot("24-people", 3.2);
  await when(act("nobody"), 24, "those who planned it");
  await shoot("25-two", 1.1);
  await when(beat("nobody", "brought"), 24, "those who came");
  await shoot("26-brought", 2.2);
  await when(beat("name", "tools"), 24, "the name");
  await shoot("27-name", 2.6);
  must((await work.evaluate(() => document.querySelectorAll("#sum p.shown").length)) === 3, "not all three steps stand under the name");
  await when(beat("start", "key"), 24, "begin with your key");
  await shoot("28-your-key", 1.2);
  await when("film.walks?.earlier", 25, "one minute");
  await shoot("28a-crossing", 0.77);
  await when("film.walks?.trips === 1", 15, "ten journeys");
  await shoot("28b-count", 0.61);
  await when("film.walks.all === 1", 14, "maintenance");
  await shoot("28c-both-sides", 0.17);
  must(await work.evaluate(() => film.walks.ten.saved === 390 && film.walks.one.saved === 39 && film.walks.spot.walk === 1), "Nora’s minutes");
  await when(act("take"), 24, "Nora");
  await shoot("29-nora", 2.6);
  await when(beat("take", "seen"), 24, "she looks at you");
  await shoot("30-yours", 0.94);
  await when(act("returning"), 16, "the fork");
  await shoot("30a-fork", 3.09);
  await when("film.choice.turn === 1", 12, "she turns");
  await shoot("30b-long-way", 3.23);

  await when("stage.state.isOver", 24, "the last picture");
  await when(() => document.querySelector("#together-end"), 24, "the last page");
  // The reveal is queued on a real display frame, outside the film's simulated clock.
  await work.waitForFunction(() => document.querySelector("#together-end.shown"), null, { timeout: 9000 });
  await shoot("31-end", 3);
  const sun = await work.evaluate(() => ({ ...stage.sunAt(), W: innerWidth, H: innerHeight, night: getComputedStyle(document.querySelector("#together-night")).display }));
  must(Math.abs(sun.x / sun.W - 0.5) < 0.02 && Math.abs(sun.y / sun.H - 0.42) < 0.03, `the sun stands at ${(sun.x / sun.W).toFixed(3)}, ${(sun.y / sun.H).toFixed(3)} and not where the star stood`);
  must(sun.night === "none", "it gets dark at the end");
  must(await work.evaluate(() => document.querySelectorAll(".label").length === 0), "a label is left over");
  await when(() => /Once|Noch/.test([...document.querySelectorAll("#together-end button")].filter((one) => !one.hidden).map((one) => one.textContent).join()), 24, "once more");
  const long = await work.evaluate(() => film.time);
  must(long > 190 && long < 430, `it takes ${long.toFixed(0)} seconds`);
  console.log(`${size}: ${long.toFixed(0)} seconds`);
  await work.evaluate(() => document.querySelector("#together-ask").click());
  await page.waitForTimeout(300);
  must(await work.evaluate(() => document.querySelector("#together-truth").open), "the last page does not open");
  await shoot("32-truth");
}
