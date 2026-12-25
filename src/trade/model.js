// The square as it really is behind the toys: people who each would rather have one thing than another, and nothing else.
// What a thing is worth stands nowhere in here. There is only the order each of them has, and the orders are never compared or added up.

/** Everything on the table, and what each thing weighs in grams. Nothing ever joins this list. */
export const GOODS = ["jug", "loaf", "fish", "bread", "boots", "honey", "lamp", "fiddle", "hen", "shell"];
export const GRAMS = { jug: 940, loaf: 1010, fish: 780, bread: 960, boots: 1450, honey: 650, lamp: 1200, fiddle: 430, hen: 1900, shell: 24 };
export const PEOPLE = ["potter", "baker", "fisher", "nora", "cobbler", "beekeeper", "ida", "amara", "farmer", "child"];
export const SHELL = GOODS.indexOf("shell");

/**
 * orders[i]: the things as i would rather have them, the best first. caution[i]: how many others i has to see taking a shell
 * before i counts on the next one taking it too.
 */
export function createSquare({ orders, caution }, holds = orders.map((_, i) => i)) {
  const all = orders.map((_, i) => i);
  const square = {
    holds: [...holds],
    /** What somebody last had to themselves. Who holds a shell gives it away only for something better than that. */
    had: [...holds],
    /** Who has been seen taking a shell. Everybody on the square sees it. */
    takers: new Set(),
    place: (i, good) => orders[i].indexOf(good),
    prefers: (i, good, other) => orders[i].indexOf(good) < orders[i].indexOf(other),
    holder: (good = SHELL) => square.holds.indexOf(good),
    /** Longs for a shell for its own sake, and anybody can see it. */
    longs: (j) => square.holds[j] !== SHELL && square.prefers(j, SHELL, square.holds[j]),
    /** Does i count on j taking a shell? Yes if j longs for one, or if i has seen enough others do it. */
    counts: (i, j) => square.longs(j) || [...square.takers].filter((k) => k !== i).length >= caution[i],
    /** The best thing i could turn a shell into, as far as i knows. */
    through(i) {
      const mine = square.holds[i] === SHELL ? square.had[i] : square.holds[i];
      return all.filter((j) => j !== i && square.holds[j] !== SHELL && square.prefers(i, square.holds[j], mine) && square.counts(i, j)).sort((a, b) => square.place(i, square.holds[a]) - square.place(i, square.holds[b]))[0] ?? -1;
    },
    /** Would i rather have what j holds? A shell is liked for itself or for what it will bring. */
    agrees(i, j) {
      if (i === j) return false;
      const [mine, theirs] = [square.holds[i], square.holds[j]];
      if (theirs === SHELL) return square.prefers(i, SHELL, mine) || square.through(i) >= 0;
      if (mine === SHELL) return square.prefers(i, theirs, square.had[i]) && (square.prefers(i, theirs, SHELL) || !square.prefers(i, SHELL, square.had[i]));
      return square.prefers(i, theirs, mine);
    },
    /** The one rule of the game: a swap happens when both would rather have it the other way round. */
    fits: (i, j) => square.agrees(i, j) && square.agrees(j, i),
    swap(i, j) {
      if (!square.fits(i, j)) return false;
      [square.holds[i], square.holds[j]] = [square.holds[j], square.holds[i]];
      for (const k of [i, j]) {
        if (square.holds[k] === SHELL) square.takers.add(k);
        else square.had[k] = square.holds[k];
      }
      return true;
    },
    /** All swaps that would happen now. */
    open: () => all.flatMap((i) => all.filter((j) => j > i && square.fits(i, j)).map((j) => [i, j])),
    /** The thing on the square i would like best. */
    wish: (i) => orders[i].find((good) => good !== SHELL || square.longs(i)),
    /** How far i has come on their own list, from what they brought (0) to the best of all (1). It says nothing about anybody else. */
    glad(i) {
      const mine = square.holds[i] === SHELL && !square.prefers(i, SHELL, square.had[i]) ? square.had[i] : square.holds[i];
      return Math.max(0, 1 - square.place(i, mine) / Math.max(1, square.place(i, i)));
    },
    grams: () => square.holds.reduce((sum, good) => sum + GRAMS[GOODS[good]], 0),
  };
  return square;
}

/** To whom the holder of the shell would like to give it next: whoever has the best thing among those who would take it. */
export function nextHand(square) {
  const from = square.holder();
  const to = square.holds.map((_, j) => j).filter((j) => square.fits(from, j)).sort((a, b) => square.place(from, square.holds[a]) - square.place(from, square.holds[b]))[0] ?? -1;
  return { from, to };
}

const people = (names) => names.split(" ").map((name) => PEOPLE.indexOf(name));
/** An order of wishes: the best first, and everything that is not named comes after, the shell last. */
const wishes = (names) => {
  const first = names.split(" ").map((name) => GOODS.indexOf(name));
  return [...first, ...GOODS.map((_, i) => i).filter((i) => !first.includes(i))];
};
/**
 * The wishes the ten people come with. Two swaps fit, and then none does. Only the singer likes shells for their own sake, and that is enough for a
 * first one to take it. From here on nobody interferes: who takes the shell from whom is up to the rules above.
 */
export const EVENING = {
  orders: ["loaf bread jug", "jug loaf", "lamp fish", "boots bread", "fiddle boots honey hen", "bread loaf honey", "fish lamp", "lamp shell honey fish jug loaf fiddle", "honey fiddle hen", "hen shell"].map(wishes),
  caution: [2, 2, 2, 2, 3, 1, 4, 2, 4, 3],
};
/** The swaps that fit without a shell, in the order in which we show them. */
export const SWAPS = [people("potter baker"), people("fisher ida")];

export function dice(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Things that keep, and that some people like for themselves. Which one a square ends up with, nobody decides. */
export const KEEPS = ["shell", "salt", "silver", "bean"];

/**
 * One of the many other squares. Ten people, each makes one thing and wishes for that of somebody else. Some also have something that keeps.
 * In every beat a few of them ask the one who has what they wish for, and it is swapped if both want to. Taking something only to pass it on
 * needs having seen others take it, and more of them than anything else.
 */
export function createMarket(seed) {
  const random = dice(seed);
  const pick = (n) => Math.floor(random() * n);
  const wishFor = (i) => (i + 1 + pick(9)) % 10;
  const people = Array.from({ length: 10 }, (_, i) => ({ purse: [0, 0, 0, 0], likes: -1, wish: wishFor(i), caution: 2 + pick(3), rest: 0, glad: 0.08, hop: 0 }));
  const seen = KEEPS.map(() => new Set());
  // Two kinds that keep lie around in every square. Of each somebody has a few, and one or two others like it for itself.
  const kinds = [pick(4)];
  kinds.push((kinds[0] + 1 + pick(3)) % 4);
  kinds.forEach((kind, k) => {
    people[pick(10)].purse[kind] += 3;
    people[pick(10)].purse[kind] += 2;
    for (let n = 0; n < 2 - k + pick(2); n++) people[pick(10)].likes = kind;
  });
  const market = {
    people, beat: 0,
    /** What most have been seen taking, and how many have. */
    best() {
      const kind = seen[kinds[1]].size > seen[kinds[0]].size ? kinds[1] : kinds[0];
      return { kind, many: seen[kind].size };
    },
    longs: (j, kind) => people[j].likes === kind && people[j].purse[kind] === 0,
    /** For its own sake, or because the one i wish something from longs for it, or because enough others have been seen taking it. */
    takes: (j, kind) => market.longs(j, kind) || (!people[j].rest && market.longs(people[j].wish, kind)) || (seen[kind].size >= people[j].caution && seen[kind].size >= market.best().many),
    /** One beat. Gives back how many swaps there were. */
    step() {
      market.beat++;
      let done = 0;
      const got = (one) => Object.assign(one, { rest: 7 + pick(8), glad: 1, hop: 1 });
      const busy = new Set();
      for (let i = 0; i < 10; i++) {
        const one = people[i];
        // Who has what they wished for enjoys it for a while. Then comes the next wish.
        if (one.rest > 0) {
          if (--one.rest === 0) one.wish = wishFor(i);
          continue;
        }
        // Nobody waits for ever.
        if (random() < 0.08) one.wish = wishFor(i);
        const j = one.wish, other = people[j];
        if (busy.has(i) || busy.has(j) || random() > 0.4) continue;
        if (!other.rest && other.wish === i) (got(one), got(other));
        else {
          const kind = kinds.find((kind) => one.purse[kind] > 0 && market.takes(j, kind));
          if (kind === undefined) continue;
          one.purse[kind]--;
          other.purse[kind]++;
          seen[kind].add(j);
          got(one);
          other.hop = 1;
        }
        busy.add(i).add(j);
        done++;
      }
      return done;
    },
    /** Between two beats: gladness fades slowly when nothing new comes. */
    fade(dt) {
      for (const one of people) {
        one.glad += ((one.rest ? 1 : 0.06) - one.glad) * Math.min(1, dt * (one.rest ? 6 : 0.6));
        one.hop = Math.max(0, one.hop - dt * 2.4);
      }
    },
  };
  return market;
}

/**
 * The days after: the same ten things, but wishes do not stand still. Who has had the best on their list for a while has had enough of it
 * and would rather have something else. Nothing new comes to the table.
 */
export function createDays(square, orders, seed = 965) {
  const random = dice(seed);
  const joy = orders.map(() => 2 + Math.floor(random() * 3));
  return {
    joy,
    step() {
      orders.forEach((order, i) => {
        if (joy[i] > 0) return void joy[i]--;
        if (order[0] !== square.holds[i]) return;
        order.splice(6 + Math.floor(random() * 3), 0, order.shift());
        if (!order.slice(0, 3).includes(SHELL)) order.push(...order.splice(order.indexOf(SHELL), 1));
      });
      const busy = new Set(), done = [];
      const isShell = ([a, b]) => square.holds[a] === SHELL || square.holds[b] === SHELL;
      for (const pair of square.open().sort((p, q) => isShell(q) - isShell(p))) {
        if (pair.some((i) => busy.has(i)) || !square.swap(...pair)) continue;
        for (const i of pair) (busy.add(i), (joy[i] = 4));
        done.push(pair);
      }
      return done;
    },
    glad: (i) => (orders[i][0] === square.holds[i] || joy[i] > 0 ? 1 : 0.3),
  };
}
