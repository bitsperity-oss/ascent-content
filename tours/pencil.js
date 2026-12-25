// Plays the film like a hand would, and throws when something did not come of it. With --spot act-seconds-times-step it only takes a series
// of pictures: --spot fall-2.6-15-0.25
export default async function ({ page, work, snap, size, drag }) {
  const spot = new URL(page.url()).searchParams.get("spot");
  const run = async (seconds) => {
    await work.evaluate((s) => film.run(s), seconds);
    await page.waitForTimeout(60);
  };
  await work.waitForFunction(() => globalThis.film?.isReady(), undefined, { timeout: 60_000 });
  if (spot === "speed") {
    // How long a picture takes on this machine, act by act.
    console.log(await work.evaluate(() => film.graphics));
    await run(5);
    for (const act of ["pencil", "grow", "chair", "fall"]) {
      if (act !== "pencil") await work.evaluate((to) => film.jump(to), act);
      if (act === "fall") await run(5);
      for (const tier of [0, 1, 2, 3]) console.log(act, tier, await work.evaluate(async (tier) => {
        film.tier(tier);
        const gl = document.querySelector("#stage").getContext("webgl2");
        const now = [];
        for (let i = 0; i < 6; i++) { const from = performance.now(); await film.run(0.01); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); now.push(performance.now() - from); }
        return Math.min(...now).toFixed(1);
      }, tier));
    }
    return;
  }
  await work.evaluate(() => film.tier(0));
  await work.evaluate(() => film.sharpen(devicePixelRatio));
  const now = () => work.evaluate(() => ({ act: film.act, pulls: film.pulls, told: film.trade?.told ?? 0, healed: film.trade?.healed ?? 0, drawn: film.lead.drawn, isOver: film.isOver ?? false, gather: film.world.gather.value }));
  const must = (is, what) => {
    if (!is) throw new Error(`${size}: ${what}`);
  };
  // While the hand still holds: runs the film until it has happened.
  const soon = async (test, about, what) => {
    for (let i = 0; i < 20; i++) {
      await work.evaluate(() => film.run(0.2));
      if (await work.evaluate(test, about)) return;
    }
    must(false, `${what} ${await work.evaluate(() => JSON.stringify(film.state))}`);
  };
  const find = (id) => work.evaluate((id) => film.find(id), id);
  const jump = (to) => work.evaluate((to) => film.jump(to), to);
  const isTouch = size.startsWith("phone");
  const tap = (x, y) => (isTouch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));

  const [wide, high] = await work.evaluate(() => [innerWidth, innerHeight]);

  if (spot) {
    const [act, before, times, step] = spot.split("-");
    if (act !== "begin") {
      await run(1);
      await jump(act);
    }
    for (let i = 0; i <= Number(times); i++) {
      await run(Number(i === 0 ? before : step));
      const name = String(i + 1).padStart(2, "0");
      console.log(name, await work.evaluate(() => [film.act, film.time.toFixed(1), film.pulls, film.view.far.toFixed(0), film.world.gather.value.toFixed(2)].join(" ")));
      await snap(name);
    }
    return;
  }

  if (size === "sharp") {
    // For the preview.
    await run(1);
    await jump("fall");
    await run(5.0);
    for (const name of ["a", "b", "c", "d", "e"]) {
      await run(0.12);
      await snap(`preview-${name}`, { style: "p, button { visibility: hidden }" });
    }
    return;
  }
  // The pencil comes apart in the hand.
  await run(4.6);
  await snap("1-pencil");
  const from = await work.evaluate(() => film.along(-2));
  const to = await work.evaluate(() => film.along(5));
  const way = Math.hypot(to.x - from.x, to.y - from.y);
  await drag(from, { x: from.x + ((to.x - from.x) / way) * 230, y: from.y + ((to.y - from.y) / way) * 230 }, () => soon(() => film.pencil.pull > 0.9, undefined, "the pencil did not slide apart"));
  await run(1.6);
  must((await now()).act === "world", "the pencil did not come apart");
  await snap("2-parts");
  // Everything that comes out comes apart too.
  for (const id of ["wood", "lorry", "driver", "coffee"]) {
    await work.evaluate(() => film.touched());
    await run(2.2);
    await work.evaluate(() => film.touched());
    const at = await find(id);
    must(at?.isRipe, `${id} is not there to be pulled`);
    must(at.x > 0 && at.y > 0 && at.x < wide && at.y < high, `${id} is outside the picture`);
    const side = at.x > wide / 2 ? -1 : 1;
    await drag(at, { x: at.x + side * 125, y: at.y + (at.y > high / 2 ? -30 : 30) }, () => soon((id) => film.find(id).isOpen, id, `${id} did not come apart`));
  }
  await run(1.4);
  must((await now()).pulls === 4, "the pulls were not counted");
  await snap("3-coffee");
  // The chair turns, the mine closes, and those around it make up for it.
  await jump("chair");
  await run(10);
  await snap("4-chair");
  await jump("mine");
  await run(4.5);
  const mine = await find("graphite");
  await tap(mine.x, mine.y);
  await run(4.6);
  must((await now()).told > 20, "nobody heard of the mine");
  await snap("5-mine");
  await run(9);
  must((await now()).healed > 0.8, "the others did not make up for the mine");
  await jump("globe");
  await run(15);
  await snap("6-globe");
  // One hand closes, and the world is a pencil again.
  const { x, y } = await work.evaluate(() => ({ x: innerWidth / 2, y: innerHeight / 2 }));
  await drag({ x, y }, { x: x + 60, y: y + 90 }, () => soon(() => film.act !== "globe", undefined, "the hand did not bring it back"));
  await run(6.6);
  await snap("7-fall");
  await run(6);
  must(["whole", "sketch", "draw"].includes((await now()).act), "it did not become one pencil");
  await run(9);
  await snap("8-whole");
  await jump("draw");
  await run(4);
  await drag({ x: x - 90, y: y - 20 }, { x: x + 90, y: y + 40 });
  await drag({ x: x + 90, y: y - 20 }, { x: x - 60, y: y + 70 });
  must((await now()).drawn > 1, "the pencil does not write");
  await snap("9-draw");
  await run(26);
  await snap("a-bridge");
  await run(20);
  must((await now()).isOver, "the film does not end");
  await snap("b-end");
}
