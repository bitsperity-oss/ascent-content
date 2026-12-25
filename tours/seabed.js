/** Plays every act with a real hand and fails when the village, the sea or the world did not do what it says. TOUR=lie plays one act only. */
import { readFileSync } from "node:fs";

export default async function ({ page, work, snap, size }) {
  await work.waitForFunction(() => globalThis.film?.state);
  if (process.env.LAB) {
    for (const [name, code] of Object.entries(JSON.parse(readFileSync(process.env.LAB, "utf8")))) {
      const said = await work.evaluate(`(async()=>{const F=globalThis.film;${code}})()`);
      if (said !== undefined) console.log(name, JSON.stringify(said));
      if (!name.startsWith("_")) await snap(name);
    }
    return;
  }
  const run = (seconds) => work.evaluate((seconds) => film.run(seconds), seconds);
  const go = (name) => work.evaluate((name) => film.go(name), name);
  const now = () => work.evaluate(() => ({ ...film.state, step: undefined }));
  const fail = async (what) => {
    throw new Error(`${what}: ${JSON.stringify(await now())}`);
  };
  const until = async (test, seconds, what) => {
    for (let t = 0; t < seconds; t += 0.5) {
      const state = await now();
      if (test(state)) return state;
      await run(0.5);
    }
    return fail(`${what} did not happen`);
  };
  const tap = async (at) => {
    at ??= await work.evaluate(() => film.at());
    if (!at) return fail("There is nothing to touch");
    if (size.startsWith("phone")) await page.touchscreen.tap(at.x, at.y);
    else await page.mouse.click(at.x, at.y);
  };
  const share = () => work.evaluate(() => film.shore.memory.share(film.shore.truth.owner));

  if (size === "sharp") {
    // Pictures to cut the preview from: nothing but the sea
    await work.evaluate(() => {
      document.head.append(Object.assign(document.createElement("style"), { textContent: "#together-line, #together-sound, #hint { visibility: hidden !important }" }));
      film.sharpen(2);
    });
    await go("sink");
    await run(9.3);
    for (let i = 1; i <= 4; i++) {
      // The stone shows its face
      await work.evaluate((i) => Object.assign(film.spin, { a: -0.75 - i * 0.08, b: 0.3 - i * 0.05, c: i, wa: 0, wb: 0, wc: 0 }), i);
      await run(0.35);
      await snap(`preview-${i}`);
    }
    return;
  }

  const acts = {
    async hook() {
      await run(7);
      await tap();
      await run(0.2);
      const isHit = await work.evaluate(() => film.reef.stone.material.uniforms.tell.value > 0.3);
      if (!isHit) await fail("The stone did not answer");
      await run(3);
      await snap("1-lagoon");
    },
    async quarry() {
      await go("quarry");
      await run(1.6);
      for (let i = 0; i < 7; i++) {
        await tap();
        await run(0.25);
      }
      const { blows } = await now();
      if (blows !== 7) await fail("Seven blows were not enough");
      await run(1.9);
      await snap("2-stone");
    },
    async sail() {
      await go("sail");
      await run(4);
      await snap("3-sail");
      await until(({ act }) => act === "rope", 14, "The storm");
      await run(1.5);
      await snap("4-storm");
      for (let i = 0; i < 3; i++) {
        await tap();
        await run(0.6);
      }
      const { strands } = await now();
      if (strands !== 3) await fail("The rope did not part");
    },
    async sink() {
      await go("sink");
      await run(5);
      await snap("5-sinking");
      await until(({ hasLanded }) => hasLanded, 36, "The landing");
      await run(1.4);
      await snap("6-landed");
    },
    async tell() {
      await go("tell");
      await run(1.7);
      await tap();
      await run(0.8);
      if ((await share()) <= 0) await fail("Nobody heard it");
      await run(6);
      if ((await share()) < 1) await fail("Not everybody heard it");
      await snap("7-told");
    },
    async pay() {
      await go("pay");
      await run(1);
      const before = await work.evaluate(() => film.shore.truth.owner);
      await tap();
      await run(1.5);
      const { given } = await now();
      if (!given || before === (await work.evaluate(() => film.shore.truth.owner))) await fail("The stone did not change hands");
      await snap("8-paid");
      await run(4);
      if ((await share()) < 1) await fail("The village does not agree who has it");
    },
    async lie() {
      await go("lie");
      await run(1);
      await tap();
      await run(0.4);
      if (!(await now()).lies) await fail("Nobody heard the lie");
      await snap("9-lie");
      await until(({ isHealed }) => isHealed, 75, "The truth");
      const { lies, peak } = await now();
      if (!lies || peak >= 0.5) await fail("Among many the lie got too far");
    },
    async ships() {
      await go("ships");
      await run(7);
      await tap();
      await run(1);
      if (!(await now()).knocks) await fail("The later stone did not sound");
      await snap("10-ships");
    },
    async world() {
      await go("world");
      await run(4);
      await snap("11-word");
      await run(14);
      const { reached, steps } = await now();
      const all = await work.evaluate(() => film.NODES);
      if (reached !== all) await fail(`The word reached ${reached} of ${all}`);
      console.log(`The word reached ${reached} in ${steps} steps`);
      await snap("12-world");
    },
    async end() {
      await go("end");
      await until(({ isOver }) => isOver, 16, "The end");
      await run(5);
      await snap("13-end");
    },
  };
  const only = process.env.TOUR;
  for (const name of only ? only.split(",") : Object.keys(acts)) await acts[name]();
}
