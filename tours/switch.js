/**
 * Plays the film to its end. On a desktop with the mouse: pulls the cord, passes the light on, helps the boat, pulls again.
 * On a phone held sideways with the keyboard, and on a phone held upright nobody does anything, so the film has to lead itself.
 */
export default async function ({ page, work, snap, drag, size }) {
  await work.waitForFunction(() => globalThis.stage);
  const { width, height } = page.viewportSize();
  const byHand = size === "desktop";
  const byKey = size === "phone-side";
  const now = () => work.evaluate(() => ({ act: stage.state.act, clicks: stage.state.clicks, strokes: stage.state.strokes, painted: stage.state.painted ?? 0, given: stage.state.given, lights: stage.valley.spread.count(), lamp: +stage.go.lamp.toFixed(2), time: +film.time.toFixed(1), line: document.getElementById("together-line").textContent }));
  /** Runs the film ahead until something is so. */
  const until = async (what, test, seconds, arg) => {
    const isSo = await work.evaluate(`(async () => { const arg = ${JSON.stringify(arg)}; for (let t = 0; t < ${seconds}; t += 0.25) { if ((${test})()) return true; await film.run(0.25, 1 / 24); } return (${test})(); })()`);
    if (!isSo) throw new Error(`${what} did not happen: ${JSON.stringify(await now())}`);
  };
  const ahead = (seconds) => work.evaluate((s) => film.run(s, 1 / 24), seconds);
  const must = async (what, test) => {
    const state = await now();
    if (!test(state)) throw new Error(`${what}: ${JSON.stringify(state)}`);
  };
  const look = async (name) => {
    await page.waitForTimeout(180);
    await snap(name);
  };
  const press = async (id) => {
    await work.locator(`#${id}`).focus();
    await page.keyboard.press("Enter");
  };
  const pull = async (midway) => {
    if (byKey) return press("cord");
    const bead = await work.evaluate(() => stage.bead());
    await drag(bead, { x: bead.x + 6, y: Math.min(height - 8, bead.y + height * 0.36) }, async () => {
      await page.waitForTimeout(700);
      await midway?.();
    });
  };
  if (size !== "phone" && size !== "phone-side") await work.evaluate((ratio) => film.sharpen(ratio), size === "sharp" ? 0.4 : 1);

  if (size === "sharp") await until("The beginning", "() => film.time > 4", 6);
  await until("The star", "() => film.time > 1.7", 3);
  await look("01-star");
  await until("The valley", "() => stage.state.act === 'evening'", 5);
  await look("02-evening");
  await ahead(3);
  await look("03-evening");
  if (size === "sharp") {
    // The preview: everything burns, everybody sings
    await until("The song", "() => stage.state.act === 'song'", 220);
    await ahead(9.5);
    await work.evaluate(() => stage.words.hush());
    await ahead(1.2);
    await work.evaluate(() => film.sharpen(1.6));
    await page.waitForTimeout(900);
    return void (await snap("preview", { style: "p, button { visibility: hidden }" }));
  }

  if (byHand || byKey) await pull();
  await until("The click", "() => stage.state.clicks === 1", 14);
  await work.evaluate(() => film.run(0.35, 1 / 60));
  await snap("04-going");
  await until("The dark", "() => stage.state.isDark", 4);
  await must("The lamp still burns", ({ lamp }) => lamp === 0);
  await ahead(2.2);
  await look("05-hand");
  await until("The sky", "() => stage.go.stars > 0.94", 20);
  await ahead(2);
  await look("06-sky");

  await until("The two of them", "() => stage.state.act === 'light'", 30);
  await look("07-meadow");
  if (byHand) await page.mouse.click(...Object.values(await work.evaluate(() => stage.lantern("nora"))).slice(0, 2));
  if (byKey) await press("lantern");
  await until("The first lantern", "() => stage.state.isLit", 12);
  await until("The offer", "() => stage.state.act === 'give'", 5);
  await look("08-one");
  if (byHand) {
    const [from, to] = await work.evaluate(() => [stage.lantern("nora"), stage.lantern("amara")]);
    await drag(from, to, () => snap("09-carried"));
    await must("The light was not passed on", ({ given }) => given >= 1);
  }
  if (byKey) await press("lantern");
  await until("The second lantern", "() => stage.cast.amara.wanted === 1", 12);
  await ahead(3);
  await look("10-two");
  await until("The row along the wall", "() => stage.state.act === 'hands'", 12);
  await until("The first of the row", "() => stage.cast.row[0].wanted === 1", 8);
  await ahead(0.3);
  await look("10-hands");
  await until("The small one on the wall", "() => stage.cast.row[2].wanted === 1", 8);
  await ahead(0.3);
  await look("10-hands-on");
  await until("The path", "() => stage.valley.now > 5", 30);
  await look("11-path");
  if (byHand) {
    // Ahead of the river of light, with the bare hand over the dark village
    await until("The view of the village", "() => stage.valley.now > 10", 30);
    for (let i = 0; i < 9 && (await now()).painted === 0; i++) {
      // Somebody in the dark, close to the edge of the light
      const at = await work.evaluate(() => {
        const { spread, now } = stage.valley;
        const all = spread.people.map((one, i) => ({ ...one, at: spread.at[i], ...stage.valley.project(one.x, one.y + 1, one.z) }));
        const lit = all.filter((one) => one.at <= now);
        return all.filter((one) => one.at > now + 0.6 && one.x > 40 && one.x < innerWidth - 40 && one.y > 40 && one.y < innerHeight - 40 && lit.some((other) => Math.hypot(other.x - one.x, other.y - one.y) < 60))[0];
      });
      if (at) await page.mouse.move(at.x, at.y, { steps: 3 });
      await page.waitForTimeout(200);
      if (!at) await ahead(0.5);
    }
    await must("The hand lit nobody", ({ painted }) => painted > 0);
    await look("12-painted");
  }
  await until("The first village", "() => stage.valley.now > 14.5", 30);
  await look("12-village");
  await until("The boat", "() => stage.cast.boat.visible", 40);
  await ahead(2.5);
  await look("13-bridge");
  await until("The rowing", "() => stage.state.act === 'row'", 10);
  await ahead(1.5);
  await look("14-boat");
  if (byHand) for (let i = 0; i < 3; i++) await page.mouse.click(width * 0.5, height * 0.7), await page.waitForTimeout(250);
  if (byKey) await press("lantern");
  if (byHand || byKey) await must("Nobody rowed", ({ strokes }) => strokes >= 1);
  await until("The other shore", "() => stage.state.act === 'landing'", 40);
  await ahead(3);
  await look("15-shore");
  await until("The other village", "() => stage.state.act === 'spread' && stage.valley.spread.count() > 3000", 40);
  await look("16-both");

  await until("The cord", "() => stage.state.act === 'again'", 40);
  await ahead(1);
  await look("17-cord");
  const before = await now();
  if (byHand || byKey) await pull();
  await until("The second pull", "() => stage.state.clicks === 2", 14);
  await ahead(1.4);
  await look("18-nothing");
  await until("Harder", "() => document.getElementById('together-line').textContent.length > 0 && document.getElementById('together-line').classList.contains('shown')", 8);
  if (byHand || byKey) await pull();
  await until("The third pull", "() => stage.state.clicks === 3", 12);
  const after = await now();
  if (after.lights < before.lights || after.lights < 3000) throw new Error(`Lights went out: ${before.lights}, then ${after.lights}`);
  await work.evaluate(() => film.run(0.8, 1 / 60));
  await look("19-off");
  await until("The song", "() => stage.state.act === 'song'", 12);
  await ahead(6.5);
  await look("20-song");
  await until("The last line", "() => document.getElementById('together-line').textContent === 'bitsperity.' && document.getElementById('together-line').classList.contains('shown')", 30);
  await ahead(1.4);
  await look("21-name");
  await until("The lights leaving", "() => stage.gather.mesh.visible", 40);
  await ahead(1.9);
  await look("22-leaving");
  await ahead(2.6);
  await look("22-leaving-on");
  await until("The end", "() => Boolean(document.getElementById('together-end'))", 40);
  await ahead(1);
  console.log(JSON.stringify(await now()));
  await look("23-end");
  await work.locator("#together-end button").first().click();
  await page.waitForTimeout(300);
  await look("24-truth");
  const text = await work.locator("#together-truth").innerText();
  if (!/\d,?\.?\d{3}/.test(text) || text.includes("=>")) throw new Error(`The last page is wrong: ${text}`);
  await work.locator("#together-truth button").click();
  await page.waitForTimeout(400);
  await until("The film being over", "() => stage.words.isOver", 12);
}
