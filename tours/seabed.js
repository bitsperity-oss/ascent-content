// Check all independent books and the spending example as a spectator.
import { colours } from "./colours.js";

export default async function ({ page, work, snap, size }) {
  await work.waitForFunction(() => globalThis.film?.state, null, { timeout: 80000 });
  const ask = (code) => work.evaluate(code);
  const only = process.env.ONLY?.split(",");
  const isOn = (act) => !only || only.includes(act);
  const run = async (seconds, what) => {
    await work.evaluate((seconds) => film.run(seconds), seconds);
    await page.waitForTimeout(460);
    if (what) await work.waitForFunction(() => film.labels.every(({ isGone, box }) => isGone || getComputedStyle(box).opacity > 0.95), null, { polling: 60, timeout: 15000 });
    if (what && size === "phone" && /^(11|12|13|15|16|17)-/.test(what)) {
      const collisions = await work.evaluate(() => {
        const labels = film.labels.filter(one => !one.isGone);
        const issues = [];
        for (const [i, a] of labels.entries()) {
          const r = a.box.getBoundingClientRect();
          if (r.x < 8 || r.right > film.W - 8) issues.push("outside " + a.key);
          for (const b of labels.slice(i + 1)) {
            const s = b.box.getBoundingClientRect();
            const x = Math.max(s.x - r.right, r.x - s.right);
            const y = Math.max(s.y - r.bottom, r.y - s.bottom);
            if (Math.max(x, y) < 8) issues.push(a.key + " / " + b.key);
          }
        }
        return issues;
      });
      if (collisions.length) throw Error(what + " has crowded labels " + collisions);
    }
    if (what) await snap(what);
  };
  const when = async (test, most = 60) => {
    if (!(await ask(`film.to(() => ${test}, ${most})`))) throw new Error(`This never came: ${test}. ${await ask("JSON.stringify({ ...film.state, step: 0, marks: 0, idaIs: 0 })")}, line: ${await ask("document.querySelector('#together-line').textContent")}`);
    await page.waitForTimeout(200);
  };
  const act = (name) => `film.state.act === '${name}'`;
  const says = (key) => `film.labels.some((one) => one.key === '${key}' && !one.isGone)`;
  // Only film.run moves the film from here on: a picture takes longer than many a label stays
  await ask("{ const real = requestAnimationFrame, now = performance.now(); globalThis.requestAnimationFrame = (fn) => real(() => fn(now)); }");
  await ask(`film.sharpen(${size === "desktop" ? 1.2 : 1.5})`);
  if (isOn("bank")) {
    await when(says("bank"));
    await run(1.2, "01-account");
    await when(says("empty"));
    await run(0.1, "02-empty");
    await when("film.bank.state.open === 1");
    await run(1.2, "03-one-line");
    await when("film.bank.state.written > 0.5");
    await run(0.2, "04-the-pen");
    await when("film.bank.state.open < 0.01 && film.state.act === 'trust'");
    await run(0.1, "05-closed");
  }
  if (isOn("stone")) {
    await when(says("worth"));
    await run(1.5, "06-worth");
    await when(act("storm"));
    await run(0.95, "07-storm");
    await when(act("sink"));
    await run(1.3, "08-sinking");
    await when(act("split"));
    await run(2.2, "09-still-counts");
    if (size === "sharp") {
      // The picture for the preview: without any words
      await ask("for (const one of document.body.querySelectorAll(':scope > :not(#sea)')) one.style.visibility = 'hidden'");
      return run(0.4, "preview");
    }
  }
  if (isOn("books")) {
    await when(says("idaIs"));
    await run(1.2, "10-who-owns-it");
    await when(says("ownBook"));
    await run(2, "11-books");
  }
  if (isOn("news")) {
    await when(says("idaPays"));
    await run(0.9, "12-somebody-pays");
    await when("film.state.isTold", 9);
    await when(says("check"));
    await run(0.05, "13-everybody-checks");
    await when("film.state.agreed === 1", 14);
    await when(says("allHave"));
    await run(0.1, "14-all-agree");
  }
  if (isOn("lie")) {
    await when(says("liar"));
    await run(0.9, "15-a-lie");
    await when(says("ownSays"));
    await run(0.6, "16-own-books");
    await when("film.state.isRefused", 14);
    await run(0.3, "17-refused");
  }
  if (isOn("world")) {
    // Even in an isolated tour, give the step indicator a paint before it leaves.
    if (!isOn("lie")) await when(act("lie"), 90);
    await when(says("oneBook"), 90);
    await run(1.2, "18-one-book");
    if (await ask("document.querySelector('#together-steps').classList.contains('shown')")) {
      throw new Error("The island steps are obscuring the world");
    }
    // A point whose start time is far in the future once covered the
    // island in black and white. Test the composite the viewer sees.
    const { colour } = await colours(page);
    if (colour < 0.25) throw new Error("Island or book obscured, colour fraction " + colour);
    await when(says("copies"));
    await run(1.2, "19-copies");
    await when("film.state.reached === film.NODES", 20);
    await run(1.6, "20-they-agree");
    await when(act("small"));
    await run(2.6, "20-sat");
    await when(act("piece"));
    await run(4.6, "20-previous");
    if (!await ask("film.ledgerExample.balance === 10000 && film.ledgerExample.history.length === 1")) throw new Error("Missing initial payment");
    await when(act("whole"));
    await run(2.55, "20-used");
    await when(act("change"));
    await run(3.1, "20-split");
    await when(act("fee"));
    await run(1.48, "20-difference");
    if (!await ask("film.ledgerExample.balance === 6800 && film.ledgerExample.fee === 200 && film.ledgerExample.available.size === 2 && film.ledgerExample.available.get('B:0') === 3000 && film.ledgerExample.history.length === 3 && !film.ledgerExample.available.has('A:0') && !film.ledgerExample.spend()")) throw new Error("Spent output, change or implicit fee is incorrect");
    await when(act("take"));
    await run(5.4, "21-take-home");
  }
  if (isOn("old")) {
    await when("film.state.act === 'old' && film.bank.state.written > 0.45", 30);
    await run(0.1, "22-last-page");
    await when("film.state.hasTwo");
    await run(1.6, "23-two-books");
    await when("film.words.isOver", 40);
    await run(0.3, "24-end");
    console.log(`The film takes ${Math.round(await ask("film.time"))} seconds`);
  }
}
