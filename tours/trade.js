/**
 * Swaps with the mouse and with the keyboard, is told no, and lets the shell find its own way. Throws if a thing gets lost,
 * if anybody is made to swap, or if the end does not come.
 */
export default async function ({ page, work, snap, size }) {
  const film = (code, given) => work.evaluate(`((given) => { ${code} })(${JSON.stringify(given ?? null)})`);
  const run = async (seconds) => (await film(`film.run(${seconds})`), page.waitForTimeout(80));
  const now = () => film("return film.now");
  const must = (is, what) => { if (!is) throw new Error(what); };
  const until = async (is, what, most = 40) => {
    for (let t = 0; t < most; t += 0.5) {
      if (is(await now())) return;
      await run(0.5);
    }
    throw new Error(`${what}: ${JSON.stringify(await now())}`);
  };
  const bare = (isAll) => film(`for (const id of ["night", "star", ...(given ? ["sound"] : [])]) document.querySelector("#together-" + id)?.style.setProperty("display", "none")`, isAll);
  const drag = async (thing, person, name) => {
    const [a, b] = [await film("return film.thing(given)", thing), await film("return film.at(given)", person)];
    await page.mouse.move(a.x, a.y);
    await page.mouse.down();
    await page.mouse.move((a.x + b.x) / 2, (a.y + b.y) / 2 - 20, { steps: 4 });
    await run(0.2);
    if (name) await snap(name);
    const to = await film("return film.at(given)", person);
    await page.mouse.move(to.x, to.y, { steps: 3 });
    await run(0.25);
    await page.mouse.up();
    await run(0.1);
  };

  await work.waitForFunction(() => globalThis.film?.go);
  if (process.env.PREVIEW) {
    await bare(true);
    await film(`film.sharpen(${size === "sharp" ? 2 : 1}); film.go("clock")`);
    await run(Number(process.env.PREVIEW));
    await page.waitForTimeout(600);
    return snap("preview");
  }
  await run(1.5);
  await snap("star");

  await bare();
  await film(`film.go("swap")`);
  await run(1.4);
  await snap("glance");
  await run(1.2);
  await snap("glance2");
  await run(2.6);
  const { grams } = await now();
  await drag("jug", "baker", "carry");
  await until((is) => is.swaps === 1, "The jug did not go to the baker", 4);
  await run(0.8);
  must((await now()).holds.potter === "loaf", "The potter has no loaf");
  await snap("swapped");
  await run(5);

  // Nobody has to: the potter has her loaf and wants no hen.
  const before = await now();
  await drag("loaf", "farmer");
  await run(1.2);
  const after = await now();
  must(after.noes > before.noes, "Nobody said no");
  must(after.holds.potter === "loaf" && after.holds.farmer === "hen", "Somebody was made to swap");
  await snap("no");

  // With the keyboard: Ida's lamp to the fisherman.
  await work.locator("#hands button").nth(6).focus();
  await page.keyboard.press("Enter");
  await run(0.6);
  await work.locator("#hands button").nth(2).focus();
  await page.keyboard.press("Enter");
  await until((is) => is.holds.fisher === "lamp" && is.holds.ida === "fish", "The keyboard did not swap", 4);

  // The rest goes on by itself.
  await until((is) => is.act === "scale", "Nobody went on", 80);
  await run(6.3);
  const weighed = await now();
  must(weighed.grams === grams && Math.abs(weighed.needle) < 0.01, "Something was added");
  must(weighed.glad.filter((k) => k > 0.2).length === 7, "It is not seven people");
  await snap("scale");
  await run(7);
  await snap("richer");
  await until((is) => is.act === "stuck", "The scale held us up");
  await run(6.6);
  await snap("three");
  await run(3.6);
  must((await film("return film.barter()")) === 0, "Something still fits");
  await snap("stuck");
  await until((is) => is.act === "shell", "Being stuck never ended");
  await run(7);
  await snap("child");
  await until((is) => is.takers >= 3, "Nobody took the shell", 60);
  await run(0.5);
  await snap("shell");
  await until((is) => is.act === "clock", "The shell stopped");
  const free = await now();
  must(free.handed >= 10 && Object.values(free.holds).every((good, i) => good === "shell" || free.glad[i] > 0.85), `Not everybody got what they wanted: ${JSON.stringify(free)}`);
  must(free.grams === grams, "Something was added on the way");
  await run(3.4);
  await snap("clock");
  await run(9);
  must((await now()).found > 60, "The other squares found nothing");
  await until((is) => is.act === "horizon", "It never got late");
  await run(6.8);
  await snap("others");
  await run(13);
  await snap("horizon");
  await until((is) => is.act === "end", "The hand never came");
  await run(1);
  await snap("hand");
  await until((is) => is.isOver, "It never ended", 30);
  await work.getByRole("button", { name: /What was real|Was echt war/ }).click();
  await run(0.8);
  await page.waitForTimeout(300);
  await snap("real");
}
