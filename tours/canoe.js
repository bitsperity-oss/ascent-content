/** Steers by a star with the finger, then goes through the nights and looks whether the sky keeps its promises. */
export default async function ({ page, work, snap, drag, size }) {
  await work.waitForFunction(() => globalThis.canoe);
  const { width, height } = page.viewportSize();
  const look = () => work.evaluate(() => globalThis.canoe.look());
  const where = (star) => work.evaluate((star) => globalThis.canoe.where(star), star);
  const go = (name) => work.evaluate((name) => globalThis.canoe.go(name), name);
  const run = async (seconds) => {
    await work.evaluate((seconds) => globalThis.canoe.run(seconds), seconds);
    await page.waitForTimeout(500);
  };
  const must = (isRight, what) => {
    if (!isRight) throw new Error(what);
  };
  const still = async (name) => {
    await work.evaluate(() => globalThis.canoe.still(2));
    await page.waitForTimeout(1500);
    await snap(name, { style: "p, button { visibility: hidden }" });
    await work.evaluate(() => globalThis.canoe.still());
  };

  await page.waitForTimeout(4500);
  await snap("start");
  const before = await look();
  // A finger to the left turns the bow to the east, where Mirfak rises.
  await drag({ x: width * 0.8, y: height * 0.6 }, { x: width * 0.45, y: height * 0.6 });
  await run(1);
  const turned = await look();
  must(turned.heading > before.heading + 4, "Dragging did not turn the canoe.");
  await page.locator("iframe").contentFrame().locator("#sea").focus();
  for (let i = 0; i < 14 && (await look()).right < 0.8; i++) {
    const { heading, course } = await look();
    await page.keyboard.press(heading < course ? "ArrowRight" : "ArrowLeft", { delay: 420 });
    await run(0.6);
  }
  must((await look()).right > 0.8, "The keys did not bring the canoe on course.");
  await work.evaluate(() => document.activeElement.blur());
  await run(2);
  await snap("rise");
  const [mirfak, capella] = [await where("mirfak"), await where("capella")];
  must(mirfak.height > capella.height && Math.abs(mirfak.way - 42) < 9, `Mirfak stands at ${mirfak.way}, ${mirfak.height}.`);
  await run(21);
  await snap("next");

  await go("cloud");
  await run(9);
  await snap("cloud");
  await go("north");
  must(Math.abs((await where("polaris")).height - 7) < 7, "The pole star is not as high as the latitude.");
  await run(16);
  await snap("north");
  await go("zenith");
  await run(17);
  const over = await where("alcyone");
  must(over.height > 88.5, `Makaliʻi stands ${over.height} degrees high, not above the mast.`);
  await snap("zenith");
  if (size === "sharp") await still("preview-zenith");
  await go("west");
  await run(27);
  const west = await look();
  must(Math.abs((((west.heading % 360) + 360) % 360) - 270) < 8, "Nobody showed the way to the west.");
  await snap("west");
  await go("dawn");
  await run(11);
  await snap("bird");
  await run(11);
  must((await look()).island > 0.9, "The island did not come.");
  await snap("island");
  if (size === "sharp") await still("preview");
  await go("today");
  await run(15);
  const now = await where("arcturus");
  must(now.height > 85, `Hōkūleʻa stands ${now.height} degrees high today.`);
  await snap("today");
  await run(31);
  must((await look()).long > 1, "The stars left no trails.");
  await snap("trails");
  if (size === "sharp") await still("preview-trails");
  console.log(`  ${size}: ${(await look()).pictures} pictures a second at ${(await look()).sharp}`);
}
