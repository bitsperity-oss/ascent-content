/**
 * Plays the film as a person who picks a grain, and with MOMENT=idle as one who only watches.
 * It throws when the tap did nothing, when a number is no number, or when a line of the narrator never came.
 * With --spot number, fall, public or key it begins there.
 */
export default async function ({ page, work, snap, size }) {
  const isIdle = process.env.MOMENT === "idle";
  await work.waitForFunction(() => globalThis.film, null, { timeout: 40000 });
  const ask = (code) => work.evaluate(code);
  const run = async (seconds, what) => {
    await work.evaluate((seconds) => film.run(seconds), seconds);
    await page.waitForTimeout(260);
    if (what) await snap(what);
  };
  const when = async (test, most = 60) => {
    if (!(await ask(`film.to(() => ${test}, ${most})`))) throw new Error(`This never came: ${test}. Act: ${await ask("film.act")}, line: ${await ask("film.line")}`);
    await page.waitForTimeout(260);
  };
  const line = async (key) => when(`film.line === film.words.of("${key}")`);
  // Only the tour moves the clock, or the film would go on while a picture is taken.
  await ask("{ const next = requestAnimationFrame; const now = performance.now(); globalThis.requestAnimationFrame = (then) => next(() => then(now)); }");
  await ask(`film.sharpen(${size === "sharp" ? 2 : 1.3})`);
  // The preview is cut from this one, and there no words stand in the picture.
  if (size === "sharp") await ask("document.head.append(Object.assign(document.createElement('style'), { textContent: '#together-line, #together-steps, #together-sound, .tag { visibility: hidden }' }))");
  const from = await ask("film.act");
  const order = ["account", "idea", "pick", "number", "fall", "back", "name", "key", "honest", "home"];
  const has = (act) => order.indexOf(act) >= order.indexOf(from);
  if (has("account")) {
    await line("account");
    await run(2, "01-your-account");
    await when("film.card.state === 'owned'");
    await run(1.2, "02-the-companys");
    await when("film.card.state === 'locked'");
    await run(1, "03-locked");
    for (const [i, seconds] of [1.5, 1.5, 1.6, 1.8].entries()) await run(seconds, `04-sand-${i}`);
    await line("idea");
    await run(4, "05-idea");
  }
  if (has("pick")) {
    await line("stepOne");
    await run(3, "06-chance");
    await when("!document.querySelector('#pick').hidden && document.querySelector('.tag.touch')");
    await run(1, "07-pick");
    if (!isIdle) {
      const { width, height } = page.viewportSize();
      await (size.startsWith("phone") ? page.touchscreen.tap(width * 0.44, height * 0.42) : page.mouse.click(width * 0.44, height * 0.42));
    }
    await when("film.mine.name", 9);
    if ((await ask("film.isPicked")) === isIdle) throw new Error("The tap was not what picked the grain");
    await run(0.4, "08-one-stays");
    await when("document.querySelector('.tag.long')");
    await run(2.6, "09-number");
    const { figures, name } = await ask("({ figures: film.mine.figures, name: film.mine.name })");
    if (!/^\d{60,78}$/.test(figures) || !/^npub1[02-9ac-hj-np-z]{58}$/.test(name)) throw new Error(`No number or no name: ${figures}, ${name}`);
  }
  if (has("number")) {
    await line("stepTwo");
    await run(1, "10-digits");
    await run(3.5, "11-digits");
    await run(3.4, "12-digits");
  }
  if (has("fall")) {
    await when("film.act === 'fall'");
    for (const [i, seconds] of [2.4, 2.4, 2.8, 1.6, 2, 2.4, 2.6].entries()) if ((await ask("film.act")) === "fall") await run(seconds, `13-fall-${String.fromCharCode(97 + i)}`);
  }
  if (has("back")) {
    await when("['back', 'name'].includes(film.act)");
    await run(4.05, "14-back");
    await line("stepThree");
    await run(1.6, "15-secret");
    await run(1.6, "16-pours");
    await run(2.6, "17-public");
    await when("film.publicName.back >= 0");
    await run(1, "18-no-way-back");
    await run(1.6, "19-one-way");
  }
  if (has("key")) {
    await line("name");
    await run(1.9, "20-your-key");
    await run(2.7, "21-apps");
    await run(4.4, "22-stays");
    await line("honest");
    await run(4.6, "23-copy");
    await run(2.6, "24-careful");
    await line("take");
    await run(3.4, "25-take-home");
    await line("next");
    await run(2.5, "26-next");
    console.log(`  the last line after ${Math.round(await ask("film.time"))} seconds`);
    await when("film.act === 'over' || film.words.isOver", 40);
    await run(0.5, "27-end");
    await ask("document.querySelector('#together-ask').click()");
    await page.waitForTimeout(900);
    await snap("28-truth");
    const said = await ask("document.querySelector('#together-truth').innerText");
    if (!/npub1/.test(said)) throw new Error("The last page does not know the name");
  }
}
