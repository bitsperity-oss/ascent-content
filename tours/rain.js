/** Puts one thing after the other under the rain and waits for the moon. */
export default async function ({ page, work, snap }) {
  await page.waitForTimeout(2500);
  await snap("1-begin");
  const { width, height } = page.viewportSize();
  const half = Math.min(width / 2, height * 0.92);
  const things = await work.$$("#things button");
  for (const [i, at] of [0.09, 0.26, 0.43, 0.6, 0.76, 0.92].entries()) {
    const box = await things[i].boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(width / 2 - half * 0.9 + at * half * 1.8, height * 0.76, { steps: 6 });
    if (i === 1) await snap("2-carried");
    await page.mouse.up();
    if (i === 2) {
      await page.waitForTimeout(2500);
      await snap("3-three");
    }
  }
  await page.waitForTimeout(9000);
  await snap("4-moon");
  const places = () => work.evaluate(() => (localStorage.getItem("band") ?? "").replace("band-", "").match(/.{4}/g)?.map((one) => one.slice(0, 3)).join(" "));
  const before = await places();
  if (before?.split(" ").filter((one) => one.endsWith("f")).length !== 6) throw new Error(`Not all six stand under the rain: ${before}`);
  await page.reload();
  work = await (await page.waitForSelector("iframe")).contentFrame();
  await page.waitForTimeout(3000);
  if ((await places()) !== before) throw new Error("The band is not where it was left");
  await snap("5-back-again");
}
