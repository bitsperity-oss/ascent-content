/** Leads the boat through the rocks with the lamp, rings the bell when the lamp is out and waits for the morning. */
export default async function ({ page, work, snap, drag, size }) {
  await work.waitForFunction(() => globalThis.night);
  const now = () => work.evaluate(() => night.now);
  const until = async (test, seconds, what) => {
    for (let i = 0; i < seconds * 5; i++) {
      const state = await now();
      if (test(state)) return state;
      await page.waitForTimeout(200);
    }
    throw new Error(`${what} did not happen: ${JSON.stringify(await now())}`);
  };
  await page.waitForTimeout(700);
  await snap("0-lamp");
  await page.waitForTimeout(6000);
  await snap("1-begin");
  const lift = size.startsWith("phone") ? 34 : 0; // the light lies above the finger
  const boat = await work.evaluate(() => night.boat());
  const from = { x: boat.x - 60, y: boat.y + 90 };
  await drag(from, { x: boat.x, y: boat.y + lift });
  await page.waitForTimeout(1600);
  await snap("2-found");
  const { height } = page.viewportSize();
  let gate = -1;
  for (let i = 0; i < 260 && (await now()).act === "seek"; i++) {
    const { gate: next } = await now();
    if (next !== gate) await snap(`3-gate-${(gate = next)}`);
    if (size === "sharp" && next === 1) {
      await work.evaluate(() => night.sharpen());
      await page.waitForTimeout(1500);
      return void (await snap("preview", { style: "p, button { visibility: hidden }", clip: { x: 60, y: 8, width: 880, height: 550 } }));
    }
    // The light goes ahead of the boat, a hand at a time.
    const [b, g] = await work.evaluate((i) => [night.boat(), night.gate(i)], Math.max(0, next));
    const long = Math.hypot(g.x - b.x, g.y - b.y) || 1;
    const lead = Math.min(long, size === "phone" ? 46 : height * 0.085);
    const to = { x: b.x + ((g.x - b.x) / long) * lead, y: b.y + ((g.y - b.y) / long) * lead + lift };
    await drag({ x: to.x - 4, y: to.y - 3 }, to);
    await page.waitForTimeout(160);
  }
  await until(({ act }) => act === "dark", 12, "The lamp going out");
  await page.waitForTimeout(3000);
  await snap("4-dark");
  for (let i = 1; i <= 4; i++) {
    const at = await work.evaluate(() => night.bell());
    await drag(at, { x: at.x, y: at.y + 45 });
    await page.waitForTimeout(1700);
    await snap(`5-bell-${i}`);
  }
  const { rings, lit } = await now();
  if (rings < 4 || lit < 12) throw new Error(`The bell woke nobody: ${rings} rings, ${lit} houses`);
  await until(({ act }) => act === "lane", 10, "The boats putting out");
  await page.waitForTimeout(7000);
  await snap("6-lane");
  await page.waitForTimeout(8000);
  await snap("7-between");
  await until(({ act }) => act === "home", 50, "The way home");
  await snap("8-harbour");
  await until(({ dawn }) => dawn >= 1, 25, "The morning");
  await page.waitForTimeout(5000);
  await snap("9-home");
  await until(({ isFinished }) => isFinished, 25, "The end");
}
