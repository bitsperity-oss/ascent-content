/** Pulls the payment out by hand (or by keys), forges for a while and follows the tower up and down again. */
export default async function ({ page, work, snap, drag, size }) {
  await work.waitForFunction(() => globalThis.tower);
  const now = () => work.evaluate(() => tower.now);
  const run = (seconds) => work.evaluate((seconds) => tower.run(seconds), seconds);
  const until = async (is, seconds, what) => {
    for (let t = 0; t < seconds; t += 0.4) {
      if (is(await now())) return;
      await run(0.4);
    }
    throw new Error(`${what} did not happen: ${JSON.stringify(await now())}`);
  };
  const isReal = await work.evaluate(() => tower.hashOf(tower.COINS) === tower.truth && tower.isValid(tower.truth) && !tower.isValid(tower.hashOf(tower.COINS - 1)));
  if (!isReal) throw new Error("The block does not give its own hash");
  await page.waitForTimeout(2400);
  await snap("1-begin");

  const { x, y, toX, toY } = await work.evaluate(() => tower.bar);
  if (size === "sharp") await work.evaluate(() => tower.sharpen());
  await drag({ x, y }, { x: x + toX * 0.5, y: y + toY * 0.5 }, async () => {
    await page.waitForTimeout(900);
    const { pull } = await now();
    if (pull < 0.3) throw new Error(`The payment does not move: ${pull}`);
    await snap("2-pull");
    if (size === "sharp") await snap("preview", { style: "p, button { visibility: hidden }" });
  });
  if (size === "sharp") return;
  await run(4);
  if ((await now()).pull > 0.2) throw new Error("The payment does not slide back");
  if (size === "phone-side") {
    await work.focus("canvas");
    await page.keyboard.down("ArrowRight");
    await until(({ act }) => act === "crack", 8, "Pulling with the keys");
    await page.keyboard.up("ArrowRight");
  } else {
    await drag({ x, y }, { x: x + toX * 1.1, y: y + toY * 1.1 }, () => page.waitForTimeout(1100));
    await until(({ act }) => act === "crack", 3, "Pulling with the hand");
  }
  await snap("3-out");
  await run(1.6);
  await page.waitForTimeout(700);
  await snap("4-wrong");
  await until(({ act }) => act === "forge", 12, "The forge");
  await page.waitForTimeout(800);
  await work.focus("canvas");
  await page.keyboard.down(" ");
  await page.waitForTimeout(5200);
  const { tries, last } = await now();
  if (!(tries > 1000) || last?.length !== 64) throw new Error(`Nothing was forged: ${tries}`);
  await snap("5-forge");
  await page.keyboard.up(" ");
  await until(({ act }) => act === "rise", 50, "The way up");
  await run(3.4);
  await snap("6-up");
  await until(({ act }) => act === "field", 12, "The top");
  await run(2);
  await page.waitForTimeout(800);
  await snap("7-everybody");
  await until(({ since }) => since > 8, 12, "The copies");
  await page.waitForTimeout(800);
  await snap("8-copies");
  await until(({ act }) => act === "heal", 12, "The answer of the others");
  await run(2.2);
  await snap("9-heal");
  await until(({ act }) => act === "paid", 14, "The way down");
  await run(3);
  await page.waitForTimeout(800);
  await snap("10-paid");
  await until(({ isFinished }) => isFinished, 12, "The end");
  await until(({ act }) => act === "pull", 5, "The second time");
}
