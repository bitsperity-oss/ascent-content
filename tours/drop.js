/**
 * Plays the film once: somebody who lets time run with a click, and with MOMENT=idle somebody who only watches.
 * MOMENT=live lets it run by the clock, untouched, and only takes the time.
 * It throws when something in the picture never came, when words lie on words, and when the numbers are not those of the rule.
 */
export default async function ({ page, work, snap, size }) {
  const isIdle = process.env.MOMENT === "idle";
  await work.waitForFunction(() => globalThis.film?.isReady, null, { timeout: 60000 });
  const ask = (code) => work.evaluate(code);
  const run = (seconds) => work.evaluate((seconds) => film.run(seconds), seconds);
  if (process.env.MOMENT === "live") {
    const [seconds, frames, acts] = await work.evaluate(() => new Promise((done) => {
      const begin = performance.now();
      let frames = 0;
      const acts = {};
      const next = () => {
        frames++;
        const one = (acts[film.act] ??= [performance.now(), 0]);
        one[2] = performance.now();
        one[1]++;
        if (film.act === "over") done([(performance.now() - begin) / 1000, frames, Object.entries(acts).map(([act, [from, many, to]]) => `${act} ${Math.round((many * 1000) / (to - from + 1))}`).join(", ")]);
        else requestAnimationFrame(next);
      };
      next();
    }));
    console.log(`  ${size}: ${Math.round(seconds)} seconds by the clock, ${Math.round(await ask("film.time"))} in the film, ${Math.round(frames / seconds)} pictures a second at ratio ${await ask("film.ratio.toFixed(2)")}: ${acts}`);
    return;
  }

  // Time stands still between the steps of the tour, however long a picture takes. Only `run` and `when` move it.
  await ask("(() => { const next = window.requestAnimationFrame.bind(window), now = performance.now(); window.requestAnimationFrame = (fn) => next(() => fn(now)); })()");
  /** Words that lie on other words, in the picture as it stands now. */
  const clash = () => work.evaluate(() => {
    const all = [...document.querySelectorAll(".ask.shown > *, #together-line.shown, #together-steps.shown li, #time.shown, #sum:not([hidden])")].filter((one) => one.textContent && !one.closest(".page"));
    const boxes = all.map((one) => {
      const range = document.createRange();
      range.selectNodeContents(one);
      return { text: one.textContent, parent: one.closest(".ask") ?? one, box: one.id === "time" ? one.getBoundingClientRect() : range.getBoundingClientRect() };
    });
    const found = [];
    for (const [i, a] of boxes.entries()) {
      if (a.box.left < 0 || a.box.right > innerWidth || a.box.top < 0 || a.box.bottom > innerHeight) found.push(`"${a.text}" leaves the picture`);
      for (const b of boxes.slice(i + 1)) if (a.parent !== b.parent && a.box.left < b.box.right - 2 && b.box.left < a.box.right - 2 && a.box.top < b.box.bottom - 2 && b.box.top < a.box.bottom - 2) found.push(`"${a.text}" and "${b.text}" lie on each other`);
    }
    return found;
  });
  const clashes = [];
  const look = async (name) => {
    await page.waitForTimeout(620);
    for (const one of await clash()) clashes.push(`${name}: ${one}`);
    await snap(name);
  };
  const when = async (test, most = 40) => {
    if (!(await ask(`film.to(() => ${test}, ${most})`))) throw new Error(`This never came: ${test}. Act: ${await ask("film.act")}, line: ${await ask("film.line")}, epoch: ${await ask("film.state.epoch")}`);
  };
  const shows = (text) => `[...document.querySelectorAll('.ask')].some((one) => one.textContent.includes(film.words.of(${JSON.stringify(text)})))`;

  if (size === "sharp") {
    // The picture on the outside: the river after its first halving, without a word.
    await when("film.act === 'run' && film.halvings === 1", 70);
    await run(4.2);
    await snap("preview", { style: "p, button, ol { visibility: hidden !important }" });
    return;
  }

  await when("film.act === 'bank' && film.line");
  await run(2);
  await look("01-how-many");
  await when(shows("loan"));
  await run(0.8);
  await look("02-a-loan");
  const lent = async () => await ask("film.state.lent");
  await when(shows("paidBack"));
  const [high, much] = [await ask("film.bank.grown.value"), await lent()];
  await run(0.8);
  await look("03-paid-back");
  await run(1.2);
  await look("03-vanished");
  if ((await ask("film.bank.grown.value")) > high / 2 || (await lent()) > much / 2) throw new Error("Nothing vanished when it was paid back");
  await when(shows("noLimit"));
  await run(1.2);
  if ((await ask("film.bank.grown.value")) < high * 2) throw new Error("The tower does not get higher than before");
  await look("04-no-limit");
  if ((await ask("film.state.lent")) < 1_000_000) throw new Error("Hardly any new euros came");
  await when("film.act === 'plan' && document.querySelectorAll('#drawn text').length === 11");
  await run(2.6);
  await look("05-plan");
  await when("!film.state.isDry");
  await run(1.6);
  await look("06-first-water");
  await when(shows("fresh"));
  await run(1.6);
  await look("07-river");
  await when("film.act === 'wages' && document.querySelector('.ask.page')");
  await run(0.8);
  await look("08-page-sealed");
  await when(shows("wage"));
  await run(0.5);
  await look("09-wage");
  await when("film.state.isAsked");
  await run(1.2);
  await look("10-touch");
  if (!isIdle) {
    const button = work.locator("#time");
    await (size.startsWith("phone") ? button.tap() : button.click({ force: true }));
    await run(0.2);
    if (await ask("film.state.isAsked")) throw new Error("Nothing came of the touch");
  }
  for (const n of [1, 2, 3, 4]) {
    if ((await ask("film.halvings")) > n) continue;
    await when(`film.halvings >= ${n}`);
    await run(0.9);
    const [shown, passed] = await ask("[document.querySelector('.ask.big b').textContent, film.halvings]");
    if (Number(shown.replace(",", ".")) !== 50 / 2 ** passed) throw new Error(`After ${passed} halvings it says ${shown}`);
    await look(`11-halving-${n}`);
  }
  await when(shows("today"));
  await run(0.7);
  await look("12-today");
  await when("film.state.epoch > 9");
  await look("13-thread");
  await when("film.act === 'up'");
  await run(2.6);
  await look("14-up");
  await when(shows("piece"));
  await run(1);
  await look("15-last-piece");
  await when(shows("under"));
  await run(0.8);
  await look("16-under-21");
  await when(shows("lastOne"));
  const silent = await ask("film.time");
  await run(0.9);
  await look("17-lets-go");
  await when("film.act === 'above'");
  await run(0.8);
  if ((await ask("film.pearlsInTheAir()")) !== 1) throw new Error("More than the last drop falls");
  await look("18-falls");
  await when("film.state.ring > 1");
  await look("19-ring");
  await when("film.act === 'check'");
  const long_ = (await ask("film.time")) - silent;
  console.log(`  ${size}: ${long_.toFixed(1)} seconds without a word after the last drop`);
  if (long_ > 6.2) throw new Error("Nobody says anything for too long");
  await run(0.8);
  await look("20-ring-far");
  await when(`film.act === 'check' && ${shows("extra")}`);
  await run(1.1);
  await look("21-extra");
  await when(shows("no") + " && document.querySelectorAll('.ask.no').length > 4");
  await run(0.7);
  await look("22-refused");
  await when("film.river.forced < 0.03");
  await run(0.6);
  await look("23-shut");
  await when("film.act === 'parts' && film.motes.light.value > 0.9");
  await run(0.6);
  await look("24-one");
  await when("film.state.splits > 5");
  await look("25-split");
  await when("film.state.splits >= 27");
  await run(0.5);
  await look("26-hundred-million");
  await when("film.act === 'honest' && document.querySelector('.price')");
  await run(3.4);
  await look("27-price");
  await when("document.querySelector('#sum tr.all.shown')");
  await run(0.8);
  await look("28-sum");
  await when("film.act === 'take' && film.line");
  await run(2.4);
  await look("29-take-home");
  await when(shows("little"));
  await run(0.5);
  await look("30-too-little");
  await when(shows("much"));
  await run(2.4);
  await look("30b-too-much");
  await when("film.act === 'over' || film.words.isOver", 40);
  await run(0.5);
  await look("31-end");
  const long = await ask("film.time");
  console.log(`  ${size}: the film takes ${Math.round(long)} seconds`);
  await (await work.waitForSelector("#together-ask")).click();
  await page.waitForTimeout(400);
  if (!(await work.$("#together-truth[open]"))) throw new Error("What was real does not open");
  await snap("32-truth");
  if (clashes.length) throw new Error(clashes.join("\n    "));
}
