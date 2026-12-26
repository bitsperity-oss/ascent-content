/**
 * One continuous performance, including the actual issue, swap and
 * rejection of the spent copy. Both phone and landscape run hands-free.
 * ACTS=try:2/5 focuses on one act. SPEED=home measures its frame rate.
 */
export default async function ({ page, work, snap, size }) {
  await work.waitForFunction(() => globalThis.film?.now, undefined, { timeout: 60000 });
  const ask = (code) => work.evaluate(code);
  const now = () => work.evaluate(() => film.now());
  const run = async (seconds, what) => {
    await work.evaluate((seconds) => film.run(seconds), seconds);
    await page.waitForTimeout(260);
    if (what) await snap(what);
  };
  const when = async (test, most = 60) => {
    if (!(await ask(`film.to(() => ${test}, ${most})`))) throw new Error(`This never came: ${test}. ${JSON.stringify(await now())}`);
    await page.waitForTimeout(200);
  };
  const says = (start) => `film.now().line.startsWith(film.words.of("${start}").slice(0, 20))`;
  const shown = (n = 1) => `document.querySelectorAll(".tag.shown").length >= ${n}`;

  if (process.env.SPEED) {
    await work.waitForFunction(() => film.state.act !== "opening", undefined, { timeout: 60000 });
    console.log(`  effort ${await ask("film.effort.toFixed(1)")} ms, plain ${await ask("film.isPlain")}`);
    for (const act of process.env.SPEED.split(",")) {
      const [name, wait = "2"] = act.split(":");
      console.log(`  ${await work.evaluate(async ([name, wait]) => {
        film.jump(name);
        const next = () => new Promise((done) => requestAnimationFrame(done));
        for (const began = performance.now(); performance.now() - began < wait * 1000; ) await next();
        const times = [];
        for (let i = 0, before = performance.now(); i < 90; i++) { await next(); const t = performance.now(); times.push(t - before); before = t; }
        return `${name}: ${(1000 / (times.reduce((a, b) => a + b) / times.length)).toFixed(0)} a second, ratio ${film.ratio.toFixed(2)}`;
      }, [name, Number(wait)])}`);
    }
    return;
  }
  await ask(`film.sharpen(${size === "sharp" ? 2 : 1.3})`);
  // From here on only the tour moves the clock: the film stands still while a picture is taken.
  await ask("{ const real = requestAnimationFrame, now = performance.now(); globalThis.requestAnimationFrame = draw => real(() => draw(now)); }");
  await page.waitForTimeout(300);
  if (process.env.ACTS) {
    await when("film.state.act !== 'opening'", 40);
    for (const act of process.env.ACTS.split(",")) {
      const [name, own = "2"] = act.split(":");
      await work.evaluate((a) => film.jump(a), name);
      let t = 0;
      for (const s of own.split("/").map(Number)) {
        await work.evaluate((s) => { film.isBlind = true; return film.run(s).then(() => (film.isBlind = false)); }, s - t);
        await run(0.03, `at-${name}-${s}`);
        t = s;
      }
    }
    return;
  }

  await run(0.9, "01-star");
  await when("film.state.act === 'statement' && document.querySelectorAll('.tag.shown').length > 0");
  await run(0.5, "02-doctor");
  await when(shown(3));
  await run(0.7, "03-plans");
  await when(says("cash"));
  await run(1.6, "04-cash");
  await when("film.desk.phone.visible");
  await run(0.95, "05-not-through-the-internet");
  await when(says("idea"));
  await run(2.6, "06-envelope");
  await when(`film.envelopeLayers.front >= 1 && ${shown(3)}`);
  await run(0.6, "07-carbon-paper");
  await when(says("stepOne"));
  await run(1.9, "08-secret-number");
  await when("film.envelopeLayers.isOpen === false");
  await run(0.6, "09-sealed");
  await when("film.now().act === 'number' && document.querySelectorAll('.tag.shown').length >= 2 && !film.desk.pad.visible");
  await run(0.9, "10-to-the-mint");
  await when("film.desk.pad.visible");
  await run(0.9, "11-pays");
  await when("film.near.now.at.x > 1.9 && document.querySelectorAll('.tag.shown').length >= 1");
  await run(0.4, "12-the-mint-keeps-it");
  await when("film.near.now.at.x < 0.3");
  await run(0.5, "13-her-ticket");
  await when("film.state.act === 'stamp' && film.desk.seal.visible");
  await run(0.39, "14-stamp-it");
  await when("film.state.pressed === 1", 12);
  await run(0.4, "15-stamped");
  await when("film.envelopeLayers.front >= 1");
  await run(1.0, "16-goes-through");
  if (size === "sharp") {
    // The picture for the preview: nothing over it, neither words nor labels.
    const bare = await work.addStyleTag({ content: "body > :not(canvas) { visibility: hidden !important; }" });
    await run(0.03, "preview");
    await bare.evaluate((one) => one.remove());
  }
  await when("film.state.isIn", 12);
  await run(0.7, "17-on-the-slip");
  await when("film.state.act === 'paid'");
  await run(2.4, "18-her-slip");
  await when(says("hand"));
  await when("film.paper?.duplicate === 1");
  await run(0.27, "18b-two-files");
  await when(says("stepThree"));
  await run(1.2, "19-the-baker");
  await when("document.querySelector('.tag.good.shown')");
  await run(0.6, "20-real");
  await when("film.state.exchanged && film.state.replacement && document.querySelector('.tag.good.shown')");
  await run(0.31, "21-once");
  await when(says("copy"));
  await when("film.state.copyIsReal && film.state.secondRejected && film.paper?.safe === 1");
  await run(0.3, "21b-spent-copy");
  await when("film.state.act === 'try' && document.querySelector('.tag.loud.shown')");
  await run(0.8, "22-whose");
  await when("film.state.act === 'try' && film.state.pressed >= 6");
  await run(0.05, "23-twelve-envelopes");
  await when("film.state.checked === 12");
  if (!(await ask("film.isReal()")) || (await now()).checked !== 12) throw new Error("Not every slip carries the real stamp");
  await run(0.6, "24-which");
  const distinct = await work.evaluate(() => {
    const labels = [...document.querySelectorAll(".tag.shown span")];
    const a = labels.find(el => el.textContent === film.words.of("hers"))?.getBoundingClientRect();
    const b = labels.find(el => el.textContent === film.words.of("earlier"))?.getBoundingClientRect();
    if (!a || !b) return false;
    return a.top > b.bottom || b.top > a.bottom || a.left > b.right || b.left > a.right;
  });
  if (!distinct) throw new Error("Ida’s envelope and the date of the swap must be legible separately");
  await when("film.state.picked >= 0", 9);
  await run(1.2, "25-hers");
  await when("film.state.isIn", 12);
  await run(0.6, "26-nobody-can-tell");
  if (!(await ask(`document.querySelectorAll(".tag.small.shown").length === 12`))) throw new Error("All twelve slips are possible");
  await when(says("name"));
  await run(3.9, "27-cashu");
  await when(says("drawer"));
  await when("film.paper?.known === 1");
  await run(0.4, "27b-no-accounts");
  await when(says("honest"));
  await run(1.8, "28-the-mint-keeps-it");
  await when("[...document.querySelectorAll('.tag.loud.shown')].some((one) => /everyone holding slips|alle übrigen Inhaber betroffen/.test(one.textContent))", 9);
  await run(1.3, "28b-all-of-it");
  await when(says("everybody"));
  await when("film.paper?.lost === 1");
  await run(0.64, "28c-one-swap");
  await when("document.querySelector('.tag.good.shown')");
  await run(0.5, "29-pocket-money");
  await when("film.state.act === 'home'");
  await run(1.3, "30-roof");
  await when(says("take"));
  await run(2.5, "31-take-home");
  await when("film.state.act === 'end'");
  await run(5.2, "32-next");
  await when("film.now().isOver", 40);
  await page.waitForTimeout(1300);
  await snap("33-end");
  console.log(`  hands free: ${Math.round((await now()).time)} seconds, ending included`);
  await work.click("#together-ask");
  await page.waitForTimeout(500);
  await snap("34-truth");
}
