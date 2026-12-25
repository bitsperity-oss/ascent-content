// What a price does. Nobody here sees the whole: each knows only what the next ones pay, and does a very little. It is computed while you watch.
//
// Every one of them has a price of graphite in their corner. Where it is dearer at the neighbour's, some flows there. Dear graphite makes each use a
// bit less, or get a bit more. Then one mine closes: a part of the supply is gone, and only the numbers next to it notice.
export function market(nodes) {
  const n = nodes.length;
  const price = new Float64Array(n).fill(1);
  const spare = Float64Array.from(nodes, ({ seed, isPerson }) => (isPerson ? 0.012 : 0.005) * (0.5 + seed)); // how much one does when the price moves
  const links = nodes.flatMap(({ i, parent }) => (parent ? [[i, parent.i]] : []));
  const parts = nodes.filter(({ depth }) => depth === 1);
  parts.forEach(({ i }, k) => links.push([i, parts[(k + 1) % parts.length].i]));
  let missing;
  const all = spare.reduce((sum, v) => sum + v, 0);
  const news = new Uint8Array(n);
  return {
    price,
    /** How fast the news travels. */
    pace: 8,
    /** Closes the mine at i, which gave this much. */
    close: (i, much) => (missing = { i, much }),
    /** What everybody will have made up for in the end, and how much of it is made up now: 0 to 1. */
    get healed() {
      return missing ? nodes.reduce((sum, _, i) => sum + spare[i] * (price[i] - 1), 0) / missing.much : 0;
    },
    /** How much dearer it is in the end, for everybody alike. */
    get dearer() {
      return missing ? missing.much / all : 0;
    },
    step(dt, tell) {
      if (!missing) return;
      const parts = Math.ceil((dt * this.pace) / 0.006);
      const h = (dt * this.pace) / parts;
      const flow = new Float64Array(n);
      for (let round = 0; round < parts; round++) {
        flow.fill(0);
        for (const [a, b] of links) {
          const much = 7 * (price[b] - price[a]);
          flow[a] += much;
          flow[b] -= much;
        }
        for (let i = 0; i < n; i++) price[i] += h * (flow[i] - spare[i] * (price[i] - 1) + (i === missing.i ? missing.much : 0)) * 1.5;
      }
      const enough = 1 + (missing.much / all) * 0.5;
      for (let i = 0; i < n; i++) if (!news[i] && price[i] > enough) (news[i] = 1), tell(nodes[i]);
    },
    get told() {
      return news.reduce((sum, v) => sum + v, 0);
    },
  };
}
