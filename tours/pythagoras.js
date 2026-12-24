/** Plays the film faster than the clock, with the hands of somebody who does nothing. */
export default async function ({ work, snap }) {
  await work.waitForFunction(() => globalThis.film);
  const at = async (spot, seconds, name) => {
    await work.evaluate(async ({ spot, seconds }) => {
      globalThis.film.go(spot);
      await globalThis.film.run(seconds);
    }, { spot, seconds });
    await work.waitForTimeout(700);
    await snap(name);
  };
  const on = async (seconds, name) => {
    await work.evaluate((seconds) => globalThis.film.run(seconds), seconds);
    await work.waitForTimeout(700);
    await snap(name);
  };
  await at("star", 3, "1-star");
  await at("rope", 2.5, "2-rope");
  await on(6.5, "2-rope-lift");
  await on(9.3, "2-rope-bus");
  await on(12, "2-rope-triangle");
  await at("sand", 6, "3-sand-full");
  await on(11, "3-sand-pour");
  await on(3, "3-sand-gold");
  await at("cut", 4, "4-cut");
  await on(14, "4-cut-pieces");
  await on(3, "4-cut-fit");
  await on(12, "4-cut-formula");
  await at("tree", 5, "5-tree");
  await on(5, "5-tree-whole");
  await at("earth", 6, "6-earth");
  await on(6, "6-earth-angles");
  await at("time", 8, "7-flight");
  await on(16, "7-flight-fast");
  await at("finale", 5, "8-finale");
  await on(40, "8-end");
}
