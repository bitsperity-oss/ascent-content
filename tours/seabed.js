/**
 * Plays the film twice over: a person who tells the first villager, and with MOMENT=idle one who only watches.
 * It throws when a touch did nothing, when a book says what it should not, or when a line of the narrator never came.
 * MOMENT=keys tells the first villager with the keyboard.
 * ONLY=lie,world takes the pictures of these acts only and begins at the first of them (needs --spot <act>).
 */
export default async function ({ page, work, snap, size }) {
  const isIdle = process.env.MOMENT === "idle";
  await work.waitForFunction(() => globalThis.film?.state, null, { timeout: 30000 });
  const ask = (code) => work.evaluate(code);
  const only = process.env.ONLY?.split(",");
  const isOn = (act) => !only || only.includes(act);
  const run = async (seconds, what) => {
    await work.evaluate((seconds) => film.run(seconds), seconds);
    await page.waitForTimeout(460);
    if (what) await work.waitForFunction(() => film.labels.every(({ isGone, box }) => isGone || getComputedStyle(box).opacity > 0.95), null, { polling: 60, timeout: 15000 });
    if (what) await snap(what);
  };
  const when = async (test, most = 60) => {
    if (!(await ask(`film.to(() => ${test}, ${most})`))) throw new Error(`This never came: ${test}. ${await ask("JSON.stringify({ ...film.state, step: 0, marks: 0, idaIs: 0 })")}, line: ${await ask("document.querySelector('#together-line').textContent")}`);
    await page.waitForTimeout(200);
  };
  const act = (name) => `film.state.act === '${name}'`;
  const says = (key) => `film.labels.some((one) => one.key === '${key}' && !one.isGone)`;
  // Only film.run moves the film from here on: a picture takes longer than many a label stays
  await ask("{ const real = requestAnimationFrame, now = performance.now(); globalThis.requestAnimationFrame = (fn) => real(() => fn(now)); }");
  await ask(`film.sharpen(${size === "desktop" ? 1.2 : 1.5})`);
  if (isOn("bank")) {
    await when(says("bank"));
    await run(1.2, "01-account");
    await when(says("empty"));
    await run(0.1, "02-empty");
    await when("film.bank.state.open === 1");
    await run(1.2, "03-one-line");
    await when("film.bank.state.written > 0.5");
    await run(0.2, "04-the-pen");
    await when("film.bank.state.open < 0.01 && film.state.act === 'trust'");
    await run(0.1, "05-closed");
  }
  if (isOn("stone")) {
    await when(says("worth"));
    await run(1.5, "06-worth");
    await when(act("storm"));
    await run(0.95, "07-storm");
    await when(act("sink"));
    await run(1.3, "08-sinking");
    await when(act("split"));
    await run(2.2, "09-still-counts");
    if (size === "sharp") {
      // The picture for the preview: without any words
      await ask("for (const one of document.body.querySelectorAll(':scope > :not(#sea)')) one.style.visibility = 'hidden'");
      return run(0.4, "preview");
    }
  }
  if (isOn("books")) {
    await when(says("idaIs"));
    await run(1.2, "10-who-owns-it");
    await when(says("ownBook"));
    await run(2, "11-books");
  }
  if (isOn("news")) {
    await when("film.touch");
    await run(0.9, "12-somebody-pays");
    if (process.env.MOMENT === "keys") {
      await ask("document.activeElement.blur()");
      for (let i = 0; i < 6 && (await ask("document.activeElement.id")) !== "first"; i++) await page.keyboard.press("Tab");
      await page.keyboard.press("Enter");
    } else if (!isIdle) {
      const { x, y } = await ask("film.touch()");
      await (size.startsWith("phone") ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
    }
    await when("film.state.isTold", 8);
    if (!isIdle && !(await ask("film.state.byHand"))) throw new Error("The first villager did not hear the touch");
    await when(says("check"));
    await run(0.05, "13-everybody-checks");
    await when("film.state.agreed === 1", 14);
    await when(says("allHave"));
    await run(0.1, "14-all-agree");
  }
  if (isOn("lie")) {
    await when(says("liar"));
    await run(0.9, "15-a-lie");
    await when(says("ownSays"));
    await run(0.6, "16-own-books");
    await when("film.state.isRefused", 14);
    await run(0.3, "17-refused");
  }
  if (isOn("world")) {
    await when(says("oneBook"));
    await run(1.2, "18-one-book");
    await when(says("copies"));
    await run(1.2, "19-copies");
    await when("film.state.reached === film.NODES", 20);
    await run(1.6, "20-they-agree");
    await when(act("take"));
    await run(2.4, "21-take-home");
  }
  if (isOn("old")) {
    await when("film.state.act === 'old' && film.bank.state.written > 0.45", 30);
    await run(0.1, "22-old-page");
    await when("film.state.isForged");
    await run(1.6, "23-in-secret");
    await when("film.words.isOver", 40);
    await run(0.3, "24-end");
    console.log(`The film takes ${Math.round(await ask("film.time"))} seconds`);
  }
}
