/**
 * Plays the film: a person who writes a word with a finger, with MOMENT=keys one who writes with the keyboard, and with MOMENT=idle one who only watches.
 * It throws when the writing did nothing or when something the narrator speaks of never came.
 */
export default async function ({ page, work, snap, drag, size }) {
  const isIdle = process.env.MOMENT === "idle";
  await work.waitForFunction(() => globalThis.film?.time > 0.1, null, { timeout: 25000 });
  // From here on the clock only goes when the tour says so. A slow machine takes the same pictures as a fast one.
  await work.evaluate(() => {
    const next = globalThis.requestAnimationFrame.bind(globalThis);
    let still;
    globalThis.requestAnimationFrame = (fn) => next((now) => fn((still ??= now)));
  });
  await page.waitForTimeout(200);
  const ask = (code) => work.evaluate(code);
  const run = async (seconds, what) => {
    await ask(`(() => { const end = film.time + ${seconds}; return film.to(() => film.time >= end); })()`);
    await ask("film.run(0.01)");
    await page.waitForTimeout(what ? 700 : 60);
    if (what) await snap(what);
  };
  const when = async (test, most = 40) => {
    if (!(await ask(`film.to(() => ${test}, ${most})`))) throw new Error(`This never came: ${test}. ${await ask("JSON.stringify({ act: film.act.name, time: film.time, front: film.tide.front, line: document.getElementById('together-line').textContent })")}`);
  };
  const tag = (key) => `[...document.querySelectorAll('.tag')].some((one) => one.firstChild.textContent === film.words.of('${key}')[0])`;
  const { width, height } = page.viewportSize();

  await when("film.act.name === 'write'");
  await run(1.4, "01-a-place-to-write");
  if (process.env.MOMENT === "keys") {
    await work.locator("#write").focus();
    await page.keyboard.press("Enter");
    if (!(await ask("film.written.byHand"))) throw new Error("The key wrote nothing");
  } else if (!isIdle) {
    const at = (u, v) => ({ x: width * u, y: height * v });
    for (const [from, to] of [[[0.38, 0.54], [0.42, 0.68]], [[0.42, 0.68], [0.47, 0.56]], [[0.47, 0.56], [0.52, 0.68]], [[0.52, 0.68], [0.58, 0.54]]]) {
      await drag(at(...from), at(...to));
      await run(0.1);
    }
    if (!(await ask("film.written.byHand && film.written.long > 1.5"))) throw new Error("The hand wrote nothing");
  }
  await when("film.act.name === 'tide'");
  await run(1.6, "02-something-you-wrote");
  await when("film.tide.front > 0.22");
  await run(0.3, "03-the-tide-comes");
  await when(tag("gone"));
  await run(1.2, "04-gone");
  await when(tag("somebody"));
  await run(3.4, "05-somebody-elses-computer");
  await when("film.act.name === 'tower'");
  await run(2, "06-it-rises");
  await when(tag("own"));
  await run(1.4, "07-your-own-relay");
  await when("film.act.name === 'home'");
  await when("document.querySelector('#together-steps li[aria-current]')");
  await run(2, "08-beacon");
  await when(tag("computer"));
  await run(1.4, "09-a-small-computer");
  await when("document.querySelector('.card.app .press')");
  await run(1, "10-add-it-once");
  await when("document.querySelector('.card.app .added')");
  await run(0.3, "11-added");
  await when(tag("post"));
  await run(1, "12-your-post");
  await when("film.act.name === 'copy'");
  await run(1.7, "13-a-copy-goes-up");
  await when("film.act.name === 'storm'");
  await run(1.7, "14-the-wave");
  await when("document.querySelector('.card.kept')");
  await run(0.8, "15-send-it-again");
  await when("film.act.name === 'coast'");
  await run(3.9, "16-on-its-way");
  await run(2.6, "17-other-relays");
  await when(tag("power"));
  await run(0.8, "18-power");
  await when(tag("backup"));
  await run(0.7, "19-a-backup");
  await when("film.act.name === 'take'");
  await run(3.2, "20-take-home");
  await when("film.act.name === 'next'");
  await run(3.4, "21-your-words");
  await run(4.4, "22-a-loaf");
  await when("film.words.isOver", 40);
  console.log(`  ${size}: ${Math.round(await ask("film.time"))} seconds, ${isIdle ? "watched" : "written by hand"}`);
  await run(0.5, "23-end");
}
