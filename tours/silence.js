// The choir cannot solve discovery. A route must reach the remaining relay.
export default async function ({ page, work, snap, size }) {
  await work.waitForFunction(() => globalThis.film, null, { timeout: 20000 });
  // From here only the tour moves the clock: on a slow machine the film would go on while a picture is taken.
  await work.evaluate(() => (film.paused = true));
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
  const began = await ask("film.time");

  await when("film.state.her > 0.9 && film.act === 'begin' && film.time > 2.2");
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
  await when("film.act === 'fight'");
  await run(1.3, "13-windows");
  await when("film.lit().length < film.early.length * 0.6");
  await run(0.6, "14-windows-go-out");
  await when("film.act === 'one'");
  await run(1.5, "15-ten-closed");
  await when("film.tags.some((one) => one.key === 'open')");
  await run(0.54, "16-last-window");
  await when("film.act === 'search' && film.state.route");
  if (!(await ask("film.lit().length === 0 && film.near.isOpen && film.state.isMute"))) throw new Error("Ida must be missing a route, not a copy");
  await run(1.4, "16-hidden");
  await when("film.state.route.see === 1");
  await run(0.2, "16-revealed");
  await when("film.state.route.mark === 1");
  await run(0.2, "16-list");
  await when("film.state.route.receive > 0.35");
  await run(0.2, "16-delivery");
  await when("!film.state.isMute && film.state.route.receive === 1");
  await when("film.tags.some((one) => one.key === 'fresh')");
  await run(1.2, "17-a-new-one");
  await when("film.lit().length > 7");
  await run(1.4, "18-you-choose");
  await when("film.state.act === 'choir'");
  await run(1.2, "19-choir");
  await when("film.state.rows === 8");
  await run(2, "20-valley");
  await when("film.line.length > 0 && film.words.printed('take') === film.line && document.querySelector('#together-line.shown')");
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
