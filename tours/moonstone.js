/**
 * Plays the film twice over: a person who answers with a click, and with MOMENT=idle one who only watches.
 * It throws when an answer did nothing or when a line of the narrator never came.
 */
export default async function ({ page, work, snap, size }) {
  const isIdle = process.env.MOMENT === "idle";
  await work.waitForFunction(() => globalThis.film, null, { timeout: 20000 });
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
  const press = async (what) => {
    if (isIdle) return;
    const button = work.locator(`.sheet .${what}`);
    await (size.startsWith("phone") ? button.tap() : button.click());
  };
  await ask(`film.sharpen(${size === "sharp" ? 2 : 1.4})`);
  await when("film.act === 'passwords' && film.S.others.length > 1 && film.S.others.every((one) => one.out < 0.02)");
  await run(0.8, "01-passwords");
  await when("document.querySelector('.ask.bad')");
  await run(1.2, "02-broken-into");
  await when("film.act === 'key'");
  await run(4, "03-stone");
  await when("document.querySelector('.ask.key')");
  await run(2.5, "04-your-key");
  await when("film.act === 'everybody' && film.S.others.length > 1 && film.S.others.every((one) => one.out < 0.02)");
  await run(1.5, "05-everybody");
  await when("film.act === 'steps' && film.asks !== 'hello' && document.querySelector('.sheet').style.opacity > 0.9");
  await run(0.3, "06-step-one");
  await when("film.asks === 'hello'");
  await run(1.2, "07-step-two");
  await press("yes");
  await when("document.querySelector('.sheet.signed') && film.S.chargeTo === 0 && +document.querySelector('.sheet').style.opacity > 0.98");
  await run(0.7, "08-step-three");
  await when("film.asks === 'letters'");
  await run(1, "09-too-much");
  await press("no");
  await when("document.querySelector('.sheet.refused')");
  await run(1.9, "10-nothing");
  await when("film.act === 'agent' && film.S.plumb.come >= 1");
  await run(3, "11-agent");
  await when("film.act === 'crowd' && film.S.crowd.lit[7] > 0.9");
  await run(2, "12-hundred");
  await when("film.act === 'box' && film.S.slab.sweep >= 1");
  await run(1, "13-app");
  await when("film.S.slab.changed >= 1");
  await run(1, "14-app-approved");
  await when("film.act === 'home'");
  await run(2.5, "15-take-home");
  await when("film.act === 'over' || film.words.isOver", 40);
  await run(0.5, "16-end");
}
