export default async function ({ page, work, snap, size, drag }) {
  await work.waitForFunction(() => globalThis.film, undefined, { timeout: 60000 });
  page.setDefaultTimeout(60000);
  const run = async (seconds, what) => {
    await work.evaluate((seconds) => film.run(seconds), seconds);
    await page.waitForTimeout(120);
    if (what) await snap(what);
  };
  const must = async (what, test, ...given) => {
    if (!(await work.evaluate(test, ...given))) throw new Error(`${size}: ${what}`);
  };
  const place = (i) => work.evaluate((i) => film.onScreen(film.keys[i].x, film.keys[i].y, 0), i);
  const isTouch = size.startsWith("phone");
  const press = (at) => (isTouch ? page.touchscreen.tap(at.x, at.y) : page.mouse.click(at.x, at.y));

  // Whoever turns the phone gets another page, on which everything has happened that happened.
  const turned = async (what, ...tests) => {
    const { width, height } = page.viewportSize();
    for (const [w, h, name] of [[height, width, what], [width, height]]) {
      await page.setViewportSize({ width: w, height: h });
      await page.waitForTimeout(400);
      await run(0.4, name);
      await must(`${what}: something was lost when it was turned`, ...tests);
    }
  };

  // The page, and a hand that pulls a word open
  await run(4.6);
  await must("the page is not ready", () => film.state.isReady);
  await snap("01-page");
  const sea = await place(0);
  await drag(sea, { x: sea.x - 60, y: sea.y + 130 }, async () => {
    await must("the paper does not give way under a hand", () => film.tears[0].goal > 0);
    await run(0.5, "02-crack");
  });
  await run(2.6, "03-torn");
  await must("the sea did not come", () => film.tears[0].open > 0.95);
  await run(5, "04-sea");
  await turned("04-turned", () => film.tears[0].open > 0.95 && film.tears[1].open === 0 && film.state.torn === 1);
  // Every other word
  const keyboard = async () => {
    await work.focus("#hands button:nth-child(2)");
    await page.keyboard.press("Enter");
  };
  await run(6);
  if (isTouch) await press(await place(1));
  else await keyboard();
  await run(4, "05-heart");
  await must("the heart did not come", () => film.tears[1].open > 0.95);
  await run(6);
  await run(4);
  await must("nobody showed the next word", () => film.tears[2].open > 0);
  await run(2.6, "06-starlings");
  await must("no bird took a letter", () => film.worlds[2].taken > 0);
  await run(13);
  await run(4, "07-gravity");
  await must("no letter fell to the planet", () => film.worlds[3].fallen > 0);
  await run(13);
  await run(4, "08-star");
  await must("the star did not come", () => film.tears[4].open > 0.9);
  await run(10);
  await run(6, "09-seed");
  await must("the seed did not grow", () => film.worlds[5].grown.value > 1);
  // The question. It waits only for a while, so nobody may come late.
  let isOvergrown = false;
  for (let i = 0; i < 45 && !(await work.evaluate(() => film.state.isAsked)); i++) {
    await run(1);
    if (isOvergrown || !(await work.evaluate(() => film.state.act === "page" && film.worlds[5].grown.value > film.worlds[5].long * 0.75))) continue;
    isOvergrown = true;
    await snap("10-overgrown");
  }
  await must("nothing was asked", () => film.state.isAsked);
  if (isTouch) await press({ x: page.viewportSize().width / 2, y: page.viewportSize().height * 0.55 });
  await page.keyboard.type("How to whistle with two fingers", { delay: 5 });
  await must("the page does not listen", () => document.querySelector("#answer").value.length > 20);
  await snap("11-answer");
  await page.keyboard.press("Enter");
  await run(6.5, "12-lines");
  await run(6);
  await run(5, "13-rise");
  await must("the page did not stand up", () => film.mountain.rise.value > 0.3);
  await run(4, "14-mountain");
  await run(5, "15-glass");
  for (let i = 0; i < 12 && (await work.evaluate(() => film.state.act)) !== "climb"; i++) await run(1);
  await run(4.5, "16-light");
  await press({ x: page.viewportSize().width / 2, y: page.viewportSize().height * 0.4 });
  await must("a hand does not lead up", () => film.state.goal >= 2);
  await run(4, "17-higher");
  await turned("17-turned", () => film.state.act === "climb" && film.state.answer.length > 20 && film.trip.climb > 1.2);
  await work.evaluate(() => (film.state.goal = 6));
  await run(9);
  for (let i = 0; i < 12 && (await work.evaluate(() => film.state.act)) !== "sky"; i++) await run(1);
  await run(4, "18-sky");
  for (let i = 0; i < 20 && (await work.evaluate(() => film.state.act)) !== "dark"; i++) await run(1);
  await run(2, "19-dark");
  await press(await work.evaluate(() => film.onScreen(0, 0, 113)));
  await run(3.4);
  await must("the light over the summit does not answer", () => film.mountain.star.value > 0.9);
  await run(2.5, "20-yours");
  await run(4.5, "21-ascent");
  await run(9);
  await run(9);
  await must("the film does not end", () => film.words.isOver);
  await snap("22-end");
}
