/** Lives through the first minute, leaves for an hour and for three days, and comes back. */
export default async function ({ page, work, snap, drag, size }) {
  const { width, height } = page.viewportSize();
  const look = () => work.evaluate(() => globalThis.bottle.look());
  const run = async (seconds) => {
    await work.evaluate((seconds) => globalThis.bottle.run(seconds), seconds);
    await page.waitForTimeout(500);
  };
  const still = async (name) => {
    await work.evaluate(() => globalThis.bottle.still(2, 0.85));
    await page.waitForTimeout(1500);
    await snap(name, { style: "p, button { visibility: hidden }", clip: { x: 150, y: 0, width: 980, height: 660 } });
    await work.evaluate(() => globalThis.bottle.still());
  };
  // The first minute has fixed times, whatever the pictures cost.
  const runTo = async (at) => run(Math.max(0, at - (await look()).time));
  const morning = new Date();
  morning.setHours(9, 40, 0, 0);
  const comeBack = async (hours) => {
    await page.clock.setFixedTime(new Date(morning.getTime() + hours * 3600e3));
    await page.reload();
    work = await (await page.waitForSelector("iframe")).contentFrame();
    await work.waitForFunction(() => globalThis.bottle);
  };
  await page.clock.setFixedTime(morning);
  await work.evaluate(() => {
    localStorage.clear();
    Storage.prototype.setItem = () => {};
  });
  await comeBack(0);
  await page.waitForTimeout(2200);
  await snap("1-start");
  await runTo(14);
  await snap("2-young");
  const before = await look();
  await drag({ x: width * 0.25, y: height * 0.55 }, { x: width * 0.72, y: height * 0.55 });
  await page.waitForTimeout(300);
  await snap("3-turned");
  const after = await look();
  if (Math.abs(after.turn - before.turn) < 0.5) throw new Error("The bottle did not turn");
  await runTo(28);
  await snap("4-turned-back");
  if (size === "phone" || size === "phone-side") await page.touchscreen.tap(width * 0.5, height * 0.45);
  else await page.mouse.click(width * 0.5, height * 0.45);
  await page.waitForTimeout(1100);
  await snap("5-rain");
  if ((await look()).plants !== after.plants + 1) throw new Error("Nothing was sown where it rained");
  await runTo(40);
  await snap("6-grown");
  await runTo(56);
  await snap("7-evening");
  await runTo(74);
  await snap("8-night");
  const first = await look();
  if (size === "sharp") {
    await drag({ x: width * 0.4, y: height * 0.5 }, { x: width * 0.57, y: height * 0.54 });
    await run(3);
    await still("preview-night");
  }
  if (first.night < 0.9) throw new Error(`It did not become night: ${JSON.stringify(first)}`);

  await comeBack(1);
  await page.waitForTimeout(1500);
  await run(14);
  await snap("9-an-hour-later");
  const second = await look();
  if (second.plants !== first.plants) throw new Error("What was sown is gone");
  if (second.day < first.day + 8 || second.bloom < 0.8) throw new Error(`An hour made no difference: ${JSON.stringify(second)}`);

  await comeBack(73);
  await page.waitForTimeout(2600);
  await snap("a-three-days-pass");
  await run(14);
  await snap("b-three-days-later");
  const third = await look();
  if (third.day < second.day + 50 || !third.snail) throw new Error(`Three days made no difference: ${JSON.stringify(third)}`);
  await page.keyboard.press("Tab");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(900);
  if (Math.abs((await look()).turn - third.turn) < 0.1) throw new Error("The keys do not turn it");
  console.log(`  ${size}: ${(await look()).pictures} pictures a second at ${(await look()).sharp}`);
  if (size === "sharp") {
    await run(8);
    await still("preview");
  }
}
