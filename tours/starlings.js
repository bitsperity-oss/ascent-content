/** Dives through the flock by hand, by keys and by waiting, meets the great bird and stays until all are asleep. */
export default async function ({ page, work, snap, drag, size }) {
  await work.waitForFunction(() => globalThis.dusk);
  const now = () => work.evaluate(() => dusk.now);
  const run = (seconds) => work.evaluate((seconds) => dusk.run(seconds), seconds);
  const until = async (is, seconds, what) => {
    for (let t = 0; t < seconds; t += 0.4) {
      if (is(await now())) return;
      await run(0.4);
    }
    throw new Error(`${what} did not happen: ${JSON.stringify(await now())}`);
  };
  const { width, height } = page.viewportSize();
  await page.waitForTimeout(1500);
  const { many } = await now();
  if (many < 6000) throw new Error(`Only ${many} birds`);
  if (size === "sharp") {
    await work.evaluate(() => dusk.sharpen());
    return void (await snap("preview", { style: "p, button { visibility: hidden }" }));
  }
  await snap("1-begin");
  await drag({ x: width / 2, y: height * 0.45 }, { x: width * 0.6, y: height * 0.42 }, async () => {
    await page.waitForTimeout(900);
    const { fold, speed, aim } = await now();
    if (fold < 0.5 || speed < 20) throw new Error(`Holding does not dive: ${fold}, ${speed}`);
    if (aim < 0.05) throw new Error(`The hand does not steer: ${aim}`);
    await snap("2-dive");
  });
  await until(({ phase }) => phase === "through", 20, "The flock");
  await run(0.3);
  await snap("3-inside");
  await until(({ passes }) => passes === 1, 20, "The first pass");
  await run(1);
  await page.waitForTimeout(900);
  await snap("4-which");
  await until(({ phase, passes }) => phase === "seek" && passes === 1, 30, "The turn");
  await work.focus("canvas");
  await page.keyboard.down("ArrowLeft");
  await page.keyboard.down(" ");
  await page.waitForTimeout(700);
  const { fold, aim } = await now();
  await page.keyboard.up(" ");
  await page.keyboard.up("ArrowLeft");
  if (fold < 0.4 || aim > -0.05) throw new Error(`The keys do not fly: ${fold}, ${aim}`);
  await snap("5-keys");
  await until(({ act }) => act === "giant", 60, "The third pass");
  await until(({ faced }) => faced > 2.2, 30, "The great bird");
  await page.waitForTimeout(300);
  await snap("6-giant");
  await until(({ faced }) => faced > 6.4, 20, "The attack");
  await snap("7-attack");
  await until(({ act }) => act === "pour", 30, "The end of the great bird");
  await run(9);
  await snap("8-pour");
  await run(3.5);
  await snap("9-reeds");
  await until(({ act }) => act === "sleep", 20, "Sleep");
  await run(3);
  await page.waitForTimeout(900);
  await snap("10-asleep");
  await until(({ isFinished }) => isFinished, 14, "The end");
  await run(3);
  await page.mouse.click(width / 2, height / 2);
  await run(4);
  if ((await now()).act !== "hunt") throw new Error("No second evening");
  await snap("11-again");
}
