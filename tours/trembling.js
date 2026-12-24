/** Holds the globe through a day, lets the years fall on it and waits until the sea is back. */
export default async function ({ page, work, snap, drag, size }) {
  await work.waitForFunction(() => globalThis.day?.now.all > 0);
  const now = () => work.evaluate(() => day.now);
  const run = async (seconds, name) => {
    await work.evaluate((seconds) => day.run(seconds), seconds);
    await page.waitForTimeout(700);
    if (name) await snap(name);
  };
  await page.waitForTimeout(3000);
  await snap("1-begin");

  const { x, y, r } = await work.evaluate(() => day.middle);
  const finger = { x: x + r * 0.25, y: y + r * 0.1 };
  // The first touch asks for today, and the finger is lost to the question. Then it takes hold again.
  await drag(finger, { x: finger.x + 1, y: finger.y });
  for (let i = 0; i < 80 && (await now()).act !== "day"; i++) await page.waitForTimeout(250);
  const { act, isLive, all, date } = await now();
  if (act !== "day") throw new Error("The day did not begin");
  console.log(`  ${size}: ${all} earthquakes, ${isLive ? "live" : "recorded"}, until ${date}`);
  await page.waitForTimeout(1500);
  await snap("2-which-day");
  await run(10);
  await drag({ x: x - r * 0.5, y }, { x: x + r * 0.45, y: y + r * 0.2 }, async () => {
    const { felt } = await now();
    let near = -1;
    for (let i = 0; i < 24; i++) {
      await page.waitForTimeout(250);
      const { under } = await now();
      near = Math.max(near, under ?? -1);
      if (i === 14) await snap("3-held");
    }
    if ((await now()).felt <= felt) throw new Error("Nothing trembled in the hand");
    if (near < 0.9) throw new Error(`No earthquake came to the finger: ${near}`);
  });
  await work.focus("canvas");
  await page.keyboard.down("ArrowRight");
  await page.waitForTimeout(700);
  await page.keyboard.up("ArrowRight");
  await page.keyboard.down(" ");
  await page.waitForTimeout(1500);
  await page.keyboard.up(" ");
  await run(18, "4-day");
  for (let i = 0; i < 60 && (await now()).act === "day"; i++) await run(1);
  await run(1.2, "5-count");
  const { felt } = await now();
  if (felt !== all) throw new Error(`Only ${felt} of ${all} were felt`);
  await run(7, "6-since");
  await run(9, "7-years");
  for (let i = 0; i < 40 && (await now()).act !== "whole"; i++) await run(1);
  if ((await now()).laid < 100000) throw new Error("The years did not fall");
  await work.evaluate(() => day.face(150, 12));
  await page.waitForTimeout(1500);
  await snap("8-whole");
  await run(12);
  await work.evaluate(() => day.face(-40, 18));
  if (size === "sharp") {
    await work.evaluate(() => (day.sharpen(), day.face(158, 16)));
    await page.waitForTimeout(1500);
    return void (await snap("preview", { style: "p, time, button { visibility: hidden }", clip: { x: 80, y: 0, width: 1120, height: 700 } }));
  }
  await page.waitForTimeout(1200);
  await snap("9-sea");
  await run(8);
  if (!(await now()).isFinished) throw new Error("It did not end");
}
