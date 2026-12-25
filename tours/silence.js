/**
 * Plays the film twice over: somebody who closes windows with the hand, and with MOMENT=idle one who only watches.
 * One picture for every sentence that matters. It throws when something never comes: the dark, a relay that says no, a follower who finds the song again.
 */
export default async function ({ page, work, snap, size }) {
  const isIdle = process.env.MOMENT === "idle";
  await work.waitForFunction(() => globalThis.film, null, { timeout: 20000 });
  // From here only the tour moves the clock: on a slow machine the film would go on while a picture is taken.
  await work.evaluate(() => (globalThis.requestAnimationFrame = (then) => (/classList/.test(then) ? setTimeout(then, 0) : 0)));
  await work.waitForFunction(() => film.music.ready, null, { timeout: 60000 });
  if (!(await work.evaluate(() => film.music.isComplete))) throw new Error("A voice is missing");
  const ask = (code) => work.evaluate(code);
  await ask(`film.sharpen(${size === "sharp" ? 2 : 1.2})`);
  const run = async (seconds, what) => {
    await work.evaluate((seconds) => film.run(seconds), seconds);
    await page.waitForTimeout(700);
    if (what) await snap(what);
  };
  const when = async (test, most = 30) => {
    if (!(await ask(`film.to(() => ${test}, ${most})`))) throw new Error(`This never came: ${test}. Act: ${await ask("film.act")}, line: ${await ask("film.line")}`);
  };
  const isTouch = size.startsWith("phone");
  /** Points at a window and touches it like a person. */
  const touch = async (house) => {
    const at = await ask(`(() => { const p = film.pane(${house}); return film.onScreen(p.x, p.y, p.z); })()`);
    await (isTouch ? page.touchscreen.tap(at.x, at.y) : page.mouse.click(at.x, at.y));
    await page.waitForTimeout(150);
  };
  const began = await ask("film.time");

  await when("film.state.her > 0.9 && film.eye.z < 0.5 && film.time > 3");
  await run(0.2, "01-she-sings");
  await when("film.people.filter((one) => one.is === 'watches').every((one) => one.has) && film.tags.length === 2");
  await run(1, "02-one-company");
  await when("film.state.firmTo === 0");
  await run(1.1, "03-gone");
  await when("film.eye.z < 13.6 && film.line.length > 0 && film.tags.length === 2");
  await run(1.6, "04-stored-there");
  await when("film.act === 'many' && film.lit().length > 10");
  await run(1, "05-many-places");
  await when("film.tags.length === 3");
  await run(0.8, "06-somebody-runs-it");
  await when("film.tags.length === 3 && film.tags.every((one) => one.key === 'relay')");
  await run(0.8, "07-a-relay");
  await when("film.act === 'steps' && film.tags.some((one) => one.key === 'app')");
  await run(2.4, "08-step-one");
  await when("film.tags.some((one) => one.key === 'follower')");
  await run(1.4, "09-followers");
  await when("film.tags.some((one) => one.key === 'refuses')");
  await run(0.9, "10-step-two");
  await when("film.people.some((one) => one.is === 'walks')");
  await run(0.9, "11-step-three");
  await when("!film.people.some((one) => one.is === 'walks') && film.people.filter((one) => one.is === 'listens').every((one) => one.has)");
  await run(0.3, "12-found-again");
  await when("film.act === 'fight' && film.state.isPlay");
  await run(2, "13-try");
  if (!isIdle) {
    const before = await ask("film.lit().length");
    await touch("film.lit().sort((a, b) => a.row - b.row)[1]");
    if ((await ask("film.lit().length")) !== before - 1) throw new Error("A window did not go out under the hand");
    if (!isTouch) {
      await page.keyboard.press("Tab");
      await ask("[...document.querySelectorAll('#windows button')].find((one, i) => i > 3 && !one.hidden && film.early[i - 1].isOpen).focus()");
      await page.keyboard.press("Enter");
      if ((await ask("film.lit().length")) !== before - 2) throw new Error("A window did not go out with a key");
    }
    for (let i = 0; i < 5; i++) {
      await touch("film.lit().sort((a, b) => a.row - b.row)[1]");
      await run(0.4);
    }
    await touch("film.near");
    if (await ask("film.near.isOpen")) throw new Error("The neighbour's window did not go out under the hand");
    await when("film.near.isOpen", 3);
  }
  await when("film.lit().length < film.early.length * 0.6");
  await run(0.6, "14-windows-go-out");
  await when("film.act === 'one'");
  await run(1.5, "15-ten-closed");
  await when("film.tags.some((one) => one.key === 'open')");
  await when("film.people.filter((one) => one.is === 'listens').every((one) => one.has)", 8);
  await run(0.4, "16-one-is-enough");
  await when("film.tags.some((one) => one.key === 'fresh')");
  await run(1.2, "17-a-new-one");
  await when("film.lit().length > 7");
  await run(1.4, "18-you-choose");
  await when("film.state.act === 'choir'");
  await run(1.2, "19-choir");
  await when("film.state.rows === 8");
  await run(2, "20-valley");
  await when("film.line.length > 0 && film.words.of('take') === film.line && document.querySelector('#together-line.shown')");
  await run(1.6, "21-take-home");
  if (size === "sharp") {
    await page.waitForTimeout(1500);
    return void (await snap("preview", { style: "#together-line, #together-sound { visibility: hidden }", clip: { x: 0, y: 0, width: 1280, height: 720 } }));
  }
  await when("film.act === 'leave' && film.state.nightTo > 0.9");
  await run(1.4, "22-what-if");
  await when("!film.lit().length && film.act === 'leave'");
  await run(0.8, "23-dark");
  console.log(`  the film takes ${Math.round((await ask("film.time")) - began)} seconds up to the end`);
  await when("film.words.isOver", 30);
  await page.waitForTimeout(500);
  await (await work.$("#together-ask")).click();
  await page.waitForTimeout(500);
  await snap("24-truth");
}
