/**
 * Plays the film: a person who passes the light on (with the mouse, a finger, or the keyboard on a phone held sideways),
 * and with MOMENT=idle one who only watches. It throws when the touch did nothing or when something never came.
 */
export default async function ({ page, work, snap, size }) {
  const isIdle = process.env.MOMENT === "idle";
  await work.waitForFunction(() => globalThis.stage, null, { timeout: 30000 });
  // On a busy machine a picture takes seconds. The film stands still for so long.
  await work.evaluate(() => {
    const next = requestAnimationFrame.bind(globalThis);
    let held = [];
    let isHeld = false;
    globalThis.requestAnimationFrame = (fn) => (isHeld ? held.push(fn) : next((time) => (isHeld ? held.push(fn) : fn(time))));
    globalThis.hold = (is) => {
      isHeld = is;
      if (!is) for (const fn of held.splice(0)) next(fn);
    };
  });
  const now = () => work.evaluate(() => ({ act: stage.state.act, clicks: stage.state.clicks, given: stage.state.given, lights: stage.valley.spread.count(), lamp: +stage.go.lamp.toFixed(2), time: +film.time.toFixed(1), line: document.getElementById("together-line").textContent }));
  /** Runs the film ahead until something is so. */
  const until = async (what, test, seconds = 30) => {
    const isSo = await work.evaluate(`(async () => { film.isBlind = true; let is = false; for (let t = 0; t < ${seconds} && !(is = Boolean(${test})); t += 0.1) await film.run(0.1, 1 / 15); film.isBlind = false; return is; })()`);
    if (!isSo) throw new Error(`${what} did not happen: ${JSON.stringify(await now())}`);
  };
  const ahead = (seconds) => work.evaluate((s) => film.run(s, 1 / 15), seconds);
  const look = async (name) => {
    // Labels and lines fade by the clock, not by the film.
    await work.waitForFunction(() => [...document.querySelectorAll(".label:not(.gone)")].every((one) => one.classList.contains("shown")));
    await work.evaluate(() => hold(true));
    await page.waitForTimeout(560);
    await snap(name);
    await work.evaluate(() => hold(false));
  };
  const act = (name) => `stage.state.act === '${name}'`;
  const label = (key) => `[...document.querySelectorAll('.label:not(.gone)')].some((one) => one.textContent.includes(stage.words.of('${key}')))`;
  if (!size.startsWith("phone")) await work.evaluate((ratio) => film.sharpen(ratio), size === "sharp" ? 0.4 : 1);

  await until("The valley", act("outage"), 6);
  if (size === "sharp") {
    // The preview: the three pictures over a valley full of lamps
    await until("The name", act("name"), 120);
    await ahead(1.6);
    await work.evaluate(() => (film.sharpen(1.3), film.run(0.05), hold(true)));
    await page.waitForTimeout(700);
    return void (await snap("preview", { style: ".label, #together-line, #together-steps, #together-sound { visibility: hidden !important }" }));
  }
  await ahead(6.5);
  await look("01-outage");
  await until("The wrong command", label("wrong"), 12);
  await ahead(1);
  await look("02-command");
  await until("The click", "stage.state.clicks === 1", 14);
  await until("The dark", "stage.state.isDark", 4);
  await ahead(0.5);
  await look("03-dark");
  await until("What hangs on it", act("hang"), 6);
  await ahead(4.2);
  await look("04-hang");
  await until("Whose cord it is", label("somebody"), 8);
  await ahead(0.8);
  await look("05-cord");
  await until("One's own lamp", label("yours"), 12);
  await ahead(0.7);
  await look("06-own");
  await until("The invitation", act("pass"), 6);
  if (!isIdle) {
    const button = work.locator("#pass");
    await until("The invitation in words", "document.getElementById('together-line').textContent === stage.words.of('pass')", 8);
    await look("07-pass");
    if ((await now()).given) throw new Error("It passed itself on before anybody could");
    if (size === "phone-side") {
      await button.focus();
      await page.keyboard.press("Enter");
    } else await (size === "phone" ? button.tap({ force: true }) : button.click({ force: true }));
    if (!(await work.evaluate(() => stage.state.isPassed))) throw new Error("The touch did nothing");
  }
  await until("The second lamp", label("neighbour"), 12);
  await ahead(0.8);
  await look("08-two");
  await until("From hand to hand", "stage.cast.row[1].wanted === 1", 12);
  await look("09-hands");
  await until("One that goes out", label("out"), 12);
  await ahead(0.7);
  await look("10-out");
  await until("The three", act("three"), 12);
  await ahead(4);
  await look("11-three");
  for (const [i, key] of ["stepOne", "stepTwo", "stepThree"].entries()) {
    await until(key, act(key), 12);
    await ahead(3.3);
    await look(`${12 + i}-${key}`);
  }
  const { lights } = await now();
  if (lights < 2000) throw new Error(`The valley stayed dark: ${lights}`);
  await until("The name", act("name"), 12);
  await ahead(1.9);
  await look("15-name");
  await until("The computer", label("computer"), 8);
  await ahead(0.8);
  await look("16-computer");
  await until("Open ground", act("net"), 10);
  await ahead(4);
  await look("17-net");
  await until("The cord again", label("again_"), 14);
  await ahead(0.7);
  await look("18-again");
  const before = (await now()).lights;
  await until("The second click", "stage.state.clicks === 2", 8);
  await ahead(1);
  await look("19-nothing");
  if ((await now()).lights < before) throw new Error("Lights went out");
  await until("The sentence to take home", act("take"), 8);
  await ahead(4);
  await look("20-take");
  await until("The question", label("account"), 14);
  await ahead(0.7);
  await look("21-next");
  await until("The lights leaving", "stage.gather.mesh.visible", 12);
  await ahead(3);
  await look("22-leaving");
  await until("The end", "Boolean(document.getElementById('together-end'))", 30);
  await ahead(1);
  console.log(JSON.stringify(await now()));
  await look("23-end");
  await work.locator("#together-end button").first().click();
  await look("24-truth");
  const text = await work.locator("#together-truth").innerText();
  if (!/\d,?\.?\d{3}/.test(text) || text.includes("=>")) throw new Error(`The last page is wrong: ${text}`);
  await work.locator("#together-truth button").click();
  // The page tells by an event that it is closed, and events come only between the steps.
  await work.evaluate(() => new Promise((done) => setTimeout(done, 600)));
  await until("The film being over", "stage.words.isOver", 14);
}
