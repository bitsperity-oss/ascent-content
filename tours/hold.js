/**
 * Holds, lets go, holds again: with the finger or the mouse, and the second part with the keyboard where there is one.
 * With WATCH=1 nobody touches anything, and the film has to reach its end alone. With SHOTS a list of [name, code] is played.
 */
export default async function ({ page, work, snap, size }) {
  await work.waitForFunction(() => globalThis.film?.go, undefined, { timeout: 60000 });
  const get = (code) => work.evaluate(code);
  const state = () => get(() => film.state());
  const run = (seconds) => work.evaluate((s) => film.run(s), seconds);
  const must = (isSo, what) => {
    if (!isSo) throw new Error(`${size}: ${what}`);
  };
  const show = async (name, ms = 250) => {
    await page.waitForTimeout(ms);
    await snap(name);
  };
  await work.evaluate((r) => film.sharpen(r), size === "desktop" ? 1 : 2);
  if (process.env.SHOTS) {
    for (const [name, code] of JSON.parse(process.env.SHOTS)) {
      const said = await work.evaluate(`(async()=>{${code}})()`);
      if (said !== undefined) console.log(name, JSON.stringify(said));
      await show(name, 350);
    }
    return;
  }
  /** Runs until something is so. */
  const until = async (test, what, limit = 60) => {
    for (let i = 0; i < limit * 2; i++) {
      const now = await state();
      if (test(now)) return now;
      await run(0.5);
    }
    throw new Error(`${size}: ${what}. The film stands at ${JSON.stringify(await state())}`);
  };

  if (process.env.WATCH) {
    let at = 0;
    for (const [name, seconds] of [["w1", 18], ["w2", 30], ["w3", 47], ["w4", 62], ["w5", 76], ["w6", 90], ["w7", 110], ["w8", 122], ["w9", 140], ["w10", 158]]) {
      await run(seconds - at);
      at = seconds;
      await show(name, 100);
    }
    must((await state()).isAlone, "The film does not hold by itself when nobody does anything");
    await until((s) => s.isOver, "The film did not end by itself", 90);
    console.log("ended alone after", Math.round(await get(() => film.time)), "seconds");
    return;
  }

  const hasTouch = size.startsWith("phone");
  const { width, height } = page.viewportSize();
  const middle = { x: width / 2, y: height * 0.6 };
  const line = hasTouch ? await page.context().newCDPSession(page) : undefined;
  let isKeyed = false;
  const down = async () => {
    if (hasTouch) await line.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [middle] });
    else if (isKeyed) await page.keyboard.down("Space");
    else {
      await page.mouse.move(middle.x, middle.y);
      await page.mouse.down();
    }
    await page.waitForTimeout(80);
  };
  const up = async () => {
    if (hasTouch) await line.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    else await (isKeyed ? page.keyboard.up("Space") : page.mouse.up());
    await page.waitForTimeout(80);
  };

  // A coin of ice. It only melts while somebody holds it.
  await until((s) => s.isAsked, "Nobody asks to hold the ice");
  await run(1);
  await show("1-ask");
  let now = await state();
  must(now.left === 1 && now.ice === 0, "The ice melts before anybody holds it");
  must(await get(() => document.querySelector("#hold").getAttribute("aria-label")?.length > 10), "The one thing to press has no name");
  await down();
  await run(2);
  now = await state();
  must(now.grip > 0.8, "The hand does not close when it is held");
  must(now.ice > 0.5 && now.left < 1, "Holding does not melt the ice");
  await show("2-hold");
  await up();
  await run(0.6);
  const before = (await state()).ice;
  await run(1.5);
  must((await state()).ice === before, "The years go on although nobody holds");
  await down();
  await run(6);
  await show("3-her");
  now = await until((s) => s.ice > 35, "Thirty-five years never pass");
  must(Math.abs(now.left - 1 / 1.02 ** now.ice) < 0.004, `After ${now.ice} years ${now.left} of the ice is left`);
  await until((s) => s.visit > 0.99 && s.line, "She does not come for it");
  await run(0.9);
  await show("4-half");

  // And again, faster. With the keyboard where there is one.
  await up();
  isKeyed = !hasTouch;
  await until((s) => !s.isAsked && s.ice === 0, "The second part does not begin");
  await until((s) => s.isAsked, "There is no work");
  await down();
  await run(2.4);
  must((await state()).h > 1, "Holding does not work");
  await show("5-work");
  await run(5);
  await show("6-quick");
  await run(5.5);
  await show("7-more");
  await run(4);
  await show("8-hurry");

  // Silence. Something falls that does not melt.
  await until((s) => s.isKept, "Nothing else ever falls into the hand");
  await up();
  await run(3.6);
  for (let i = 1; i <= 4; i++) {
    await run(0.2);
    await show(`9-fall-${i}`, 40);
  }
  await until((s) => s.isAsked, "Nobody asks to hold the second coin");
  await run(0.8);
  await show("10-kept");
  await down();
  await run(13);
  await show("11-plant");
  await up();
  await run(0.8);
  const still = await state();
  await run(2.5);
  now = await state();
  must(now.kept === still.kept && now.kept > 1, "Letting go does not stop the years, or takes some away");
  must(now.line, "Nobody says that it waits");
  await show("12-waits");
  await down();
  for (const [h, name] of [[24, "13-grow"], [33.6, "14-bench"], [36.3, "15-winter"], [41.5, "16-empty"], [49, "17-child"], [59.5, "18-spring"]]) {
    await until((s) => s.h >= h || s.h === undefined, `The years stop before ${h}`);
    await show(name);
  }
  now = await until((s) => s.kept >= 35 && !s.isAsked, "The second thirty-five years never pass");
  must(now.left === 1, `Something of the second coin is gone: ${now.left}`);
  must(now.bridge > 6, `The bridge is not finished: ${now.bridge}`);
  await up();
  await until((s) => s.visit > 0.99, "Nobody comes for the second coin");
  await run(3.4);
  await show("19-gift");
  await until((s) => s.line?.endsWith("?"), "The question is never asked");
  await run(1.2);
  await show("20-question");
  await until((s) => s.isOver, "The film does not end");
  await run(1.5);
  await show("21-star", 1200);
  await work.click("#together-ask");
  await run(1);
  await show("22-truth", 900);
  must((await get(() => document.querySelector("#together-truth").scrollTop)) === 0, "The last page does not open at its beginning");
}
