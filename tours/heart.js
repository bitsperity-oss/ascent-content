/** Beats for the heart by hand and by key, then with a hand that never tires, until it goes by itself. */
export default async function ({ page, work, snap, size }) {
  await work.waitForFunction(() => globalThis.heart, undefined, { timeout: 60000 });
  const { width, height } = page.viewportSize();
  const look = () => work.evaluate(() => globalThis.heart.look());
  const pump = (seconds, perMinute) => work.evaluate(([seconds, perMinute]) => globalThis.heart.pump(seconds, perMinute), [seconds, perMinute]);
  const run = async (seconds) => {
    await work.evaluate((seconds) => globalThis.heart.run(seconds), seconds);
    await page.waitForTimeout(500);
  };
  const must = (isRight, what) => {
    if (!isRight) throw new Error(what);
  };
  const still = async (name) => {
    await work.evaluate(() => globalThis.heart.still(2));
    await page.waitForTimeout(1500);
    await snap(name, { style: "p, button { visibility: hidden }" });
    await work.evaluate(() => globalThis.heart.still());
  };

  await page.waitForTimeout(3500);
  await snap("start");
  const at = [width * 0.52, height * 0.48];
  if (size.startsWith("phone")) await page.touchscreen.tap(...at);
  else {
    await page.mouse.move(...at);
    await page.mouse.down();
    await page.waitForTimeout(250);
    await snap("pressed");
    must((await look()).squeeze > 0.5, "The heart does not give way under the hand.");
    await page.mouse.up();
  }
  await page.waitForTimeout(700);
  must((await look()).pressed === 1, "The first press did not arrive.");
  await snap("loose");
  await page.locator("iframe").contentFrame().locator("#heart").focus();
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press("Space", { delay: 200 });
    await page.waitForTimeout(300);
  }
  must((await look()).pressed === 5, "The space bar did not press.");
  await work.evaluate(() => document.activeElement.blur());

  // A hand that is too slow does not get there.
  await pump(14, 45);
  const tired = await look();
  must(tired.flow < 0.5, `Even 45 a minute is enough: ${tired.flow}`);
  await pump(11, 110);
  await page.waitForTimeout(300);
  await snap("further");
  must((await look()).flow > tired.flow + 0.1, "The right pace is no better than the wrong one.");
  for (let i = 0; i < 20 && (await look()).life < 1; i++) await pump(4, 110);
  must((await look()).life >= 1, "It never comes to the point where it can do it alone.");
  await pump(1.35, 110);
  if (size === "sharp") await still("preview");
  await snap("now");
  await run(1.2);
  must((await look()).act !== "hold", "Letting go is not noticed.");
  await snap("silence");
  await run(7);
  must((await look()).act === "alive", "It does not beat by itself.");
  await snap("alive");
  await run(7);
  await snap("whole");
  if (size === "sharp") await still("preview-whole");
  await run(10);
  must((await look()).second > 0.8, "The second heart is not there.");
  await snap("two");
  if (size === "sharp") await still("preview-two");
  await run(22);
  must((await look()).act === "end", "It does not end.");
  await snap("end");
  console.log(`  ${size}: ${(await look()).pictures} pictures a second at ${(await look()).sharp}`);
}
