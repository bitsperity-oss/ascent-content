/** Pulls the pendulum up, lets go, pulls time back, and waits for the picture. */
export default async function ({ page, work, snap, drag, size }) {
  await work.waitForFunction(() => globalThis.hair);
  const { width, height } = page.viewportSize();
  const look = () => work.evaluate(() => globalThis.hair.look());
  const run = async (seconds) => {
    await work.evaluate((seconds) => globalThis.hair.run(seconds), seconds);
    await page.waitForTimeout(600);
  };
  const must = (isRight, what) => {
    if (!isRight) throw new Error(what);
  };
  const still = async (name) => {
    await work.evaluate(() => globalThis.hair.still(2));
    await page.waitForTimeout(1500);
    await snap(name, { style: "p, button { visibility: hidden }" });
    await work.evaluate(() => globalThis.hair.still());
  };
  const frame = page.locator("iframe").contentFrame();

  await page.waitForTimeout(2600);
  await snap("start");
  const [x, y] = await work.evaluate(() => globalThis.hair.tip());
  const small = Math.min(width, height * 0.95);
  await drag({ x, y }, { x: width / 2 + small * 0.38, y: height * (height > width ? 0.3 : 0.2) }, async () => {
    must((await look()).act === "held", "The hand does not take the light.");
    await page.waitForTimeout(250);
    await snap("held");
  });
  await page.waitForTimeout(1500);
  must((await look()).act === "two", "Letting go did not let go.");
  await snap("one");
  const { splitAt, steps } = await look();
  must(splitAt < 20, "They never part.");
  await run(Math.max(0, splitAt - 0.5));
  await snap("split");
  await run(6);
  await snap("apart");
  await run(6);
  must((await look()).act === "back", "Time does not wait to be pulled.");
  const before = (await look()).cut;
  await drag({ x: width * 0.8, y: height * 0.5 }, { x: width * 0.55, y: height * 0.5 });
  await page.waitForTimeout(500);
  must((await look()).cut < before - steps * 0.15, "Dragging does not pull time back.");
  await snap("back");
  for (let i = 0; i < 8 && (await look()).cut > 90 && (await look()).act === "back"; i++) await drag({ x: width * 0.95, y: height * 0.5 }, { x: width * 0.1, y: height * 0.5 });
  await page.waitForTimeout(500);
  must((await look()).apart < 0.001, "At the beginning they are not in one place again.");
  await snap("home");
  for (let i = 0; i < 10 && (await look()).act === "back"; i++) await run(1.5);
  must((await look()).act === "many", "The three hundred do not come.");
  await page.waitForTimeout(3000);
  await snap("many");
  await run(3);
  await snap("burst");
  for (let i = 0; i < 12 && (await look()).act === "many"; i++) await run(2);
  await run(4.5);
  must((await look()).act === "end", "The shutter does not close.");
  await snap("picture");
  await run(6);
  await frame.locator("#keep").click();
  await page.waitForTimeout(1500);
  must(await work.evaluate(() => document.querySelector("#print img").naturalWidth > 300), "There is no print to keep.");
  await snap("print");
  await frame.locator("#print button").click();
  await frame.locator("#pendulum").focus();
  await page.keyboard.press("ArrowUp", { delay: 500 });
  must((await look()).act === "held", "The keys do not lift the pendulum.");
  await page.keyboard.press("Enter");
  await page.waitForTimeout(400);
  must((await look()).act === "many", "Enter does not let go.");
  if (size === "sharp") {
    await work.evaluate(() => globalThis.hair.pull(2.9, 3));
    await run(14);
    await still("preview");
  }
  console.log(`  ${size}: ${(await look()).pictures} pictures a second at ${(await look()).sharp}`);
}
