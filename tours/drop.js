/**
 * Follows the flow into the lake, then three uses of money and two markets.
 * MOMENT=live lets it run by the clock, untouched, and only takes the time.
 * It throws when something in the picture never came, when words lie on words, and when the numbers are not those of the rule.
 */
export default async function ({ page, work, snap, size }) {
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
    const all = [...document.querySelectorAll(".ask.shown > *, #together-line.shown, #together-steps.shown li, #sum:not([hidden])")].filter((one) => one.textContent && !one.closest(".page"));
    const boxes = all.map((one) => {
      const range = document.createRange();
      range.selectNodeContents(one);
      return { text: one.textContent, parent: one.closest(".ask") ?? one, box: range.getBoundingClientRect() };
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
    const style = "p, button, ol, .ask, #together-line, #together-sound, #together-tools, #together-steps { visibility: hidden !important }";
    await when("film.act === 'run' && film.halvings === 1", 88);
    await run(2.1);
    await snap("river", { style });
    await when(shows("piece"), 50);
    await run(1.65);
    await snap("preview", { style });
    await when(shows("under"));
    await run(0.65);
    await snap("last", { style });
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
  await when("film.act === 'run' && document.querySelector('.ask.big')");
  await run(1.2);
  await look("10-flow");
  for (const n of [1, 2, 3, 4]) {
    if ((await ask("film.halvings")) > n) continue;
    await when(`film.halvings >= ${n}`);
    await run(0.9);
    const [shown, passed] = await ask("[document.querySelector('.ask.big b').textContent, film.halvings]");
    if (Number(shown.replace(",", ".")) !== 50 / 2 ** passed) throw new Error(`After ${passed} halvings it says ${shown}`);
    await look(`11-halving-${n}`);
    if (n === 1) {
      const was = await ask("film.pillar.fill.value");
      await when("film.state.epoch > 1.65");
      if (await ask(`film.halvings !== 1 || film.pillar.fill.value <= ${was}`)) throw new Error("The stock should rise at half flow");
      await look("11-rising");
    }
  }
  await when(shows("fourth"));
  await run(0.7);
  await look("12-fourth");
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
  await when("document.querySelector('#sum tr.all.shown')");
  await run(0.8);
  await look("27-sum");
  for (const [name, test] of [
    ["winter", "winter > 0.93"], ["saving", "save > 0.95"], ["payment", "pay > 0.99"],
    ["in-euros", "convert > 0.9"], ["in-sats", "unit > 0.92"], ["roles", "overlap > 0.95"],
    ["return", "passes > 1.05"], ["two-people", "people > 0.96"], ["bids", "bids > 0.96"], ["sale", "depth > 0.95"],
    ["annual", "years > 0.99"], ["long-view", "compare > 0.95"], ["reversal", "rise > 0.96"],
    ["each-day", "days > 0.98"], ["bright-days", "later > 0.98"], ["sorting", "order > 0.46"],
    ["centre", "centre > 0.96"], ["median", "second > 0.97"],
  ]) {
    await when("film.shop?." + test);
    await run(0.24);
    if (name === "return") {
      // The short return trip used to brush through both names. Inspect
      // the actual ellipse and the font the viewer's canvas is using.
      const room = await work.evaluate(async () => {
        const c = document.querySelector('[data-print="seasons"]').getContext("2d");
        const { ellipse, fillText } = c;
        let bottom = 0;
        const top = [];
        c.ellipse = function (x, y, rx, ry, ...rest) {
          if (rx > 200 && rx > ry) bottom = Math.max(bottom, y + ry);
          ellipse.call(this, x, y, rx, ry, ...rest);
        };
        c.fillText = function (word, x, y, ...rest) {
          if (word === "Nora" || word === "Tomás") top.push(y - this.measureText(word).actualBoundingBoxAscent);
          fillText.call(this, word, x, y, ...rest);
        };
        try {
          await film.run(.001);
        } finally {
          delete c.ellipse;
          delete c.fillText;
        }
        return bottom && top.length === 2 ? Math.min(...top) - bottom : 0;
      });
      if (!(room >= 10)) throw new Error("The return orbit reaches the names, space " + room);
    }
    await look("28-" + name);
  }
  if (!(await ask("film.shop.passes === 10 && film.shop.people > 0.99"))) throw new Error("Ten payments must end with the same two people");
  if (!(await ask("film.shop.lastPrices.join() === '98,81' && film.shop.annual.length === 14 && film.shop.annual[12] > film.shop.annual[11] && film.shop.annual[13] < film.shop.annual[1]"))) throw new Error("The last trade or the volatility sample is wrong");
  if (!(await ask("film.shop.jumps.join() === '126,43' && film.shop.medians.join() === '1.59,1.42'"))) throw new Error("The daily moves changed");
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
