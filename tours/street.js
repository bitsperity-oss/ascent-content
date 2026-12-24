/** Pulls the sun with the hand, looks at the seasons and at places far away, and finds the evening. */
export default async function ({ page, work, snap, drag, size }) {
  await work.waitForFunction(() => globalThis.street, undefined, { timeout: 60000 });
  const { width, height } = page.viewportSize();
  const look = () => work.evaluate(() => globalThis.street.look());
  const set = (to) => work.evaluate((to) => globalThis.street.set(to), to);
  const run = async (seconds) => {
    await work.evaluate((seconds) => globalThis.street.run(seconds), seconds);
    await page.waitForTimeout(700);
  };
  const must = (isRight, what) => {
    if (!isRight) throw new Error(what);
  };
  const still = async (name) => {
    await work.evaluate(() => globalThis.street.still(2));
    await page.waitForTimeout(2000);
    await snap(name, { style: "p, button, #date, #place { visibility: hidden }" });
    await work.evaluate(() => globalThis.street.still());
  };

  await page.waitForTimeout(3200);
  await snap("start");
  const before = await look();
  await drag({ x: width * 0.6, y: height * 0.5 }, { x: width * 0.3, y: height * 0.5 });
  await page.waitForTimeout(900);
  const earlier = await look();
  must(earlier.hour < before.hour - 1, "Dragging to the side does not move the hour.");
  await snap("earlier");
  await drag({ x: width * 0.5, y: height * 0.6 }, { x: width * 0.5, y: height * 0.35 });
  await page.waitForTimeout(900);
  must((await look()).height > earlier.height && (await look()).day > earlier.day + 20, "Lifting the sun does not bring the summer.");
  await page.locator("iframe").contentFrame().locator("#sun").focus();
  const keyed = await look();
  await page.keyboard.press("ArrowRight", { delay: 700 });
  await page.waitForTimeout(400);
  must((await look()).hour > keyed.hour + 0.5, "The keys do not move the sun.");
  await work.evaluate(() => document.activeElement.blur());

  // The sun over a known place: in Berlin it stands 60.9 degrees high at noon in the middle of summer.
  await set({ to: 52.5, on: 172, at: 12 });
  must(Math.abs((await look()).height - 60.95) < 0.15, `The sun of Berlin stands ${(await look()).height} degrees high.`);
  await set({ to: 48, on: 176, at: 13.6 });
  await run(3);
  await snap("summer");
  must((await look()).snow < 0.05, "Snow in June.");
  await set({ to: 48, on: 293, at: 14.6 });
  await run(3);
  await snap("autumn");
  await set({ to: 52, on: 15, at: 13.2 });
  await run(3);
  await snap("winter");
  must((await look()).snow > 0.3, "No snow in January.");
  await set({ to: 48, on: 200, at: 22.5 });
  await run(3);
  await snap("night");
  const box = await page.locator("iframe").contentFrame().locator("input").boundingBox();
  await drag({ x: box.x + box.width * 0.8, y: box.y + box.height / 2 }, { x: box.x + box.width * 0.97, y: box.y + box.height / 2 });
  await set({ on: 172, at: 23.9 });
  await run(2);
  const north = await look();
  must(north.latitude > 60 && north.height > 0, `At midnight in June in the far north the sun is down: ${north.latitude}, ${north.height}`);
  await snap("midnight-sun");

  // The evening
  await set({ to: 48, on: 60, at: 17 });
  const [evening] = await work.evaluate(() => globalThis.street.evenings());
  must(evening > 90 && evening < 135, `The evening is on day ${evening}.`);
  await set({ on: evening - 3, at: 18.4 });
  await run(1);
  await snap("before");
  await set({ on: evening, at: 19 });
  await run(4.4);
  must((await look()).isFound, "The evening is not found when one stands in it.");
  await snap("evening");
  if (size === "sharp") await still("preview");
  await run(4);
  must((await look()).out > 50, "They do not come out to look.");
  await snap("everybody");
  await run(24);
  await snap("after");
  console.log(`  ${size}: ${(await look()).pictures} pictures a second at ${(await look()).sharp}`);
}
