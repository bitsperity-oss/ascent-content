// The price of graphite. Nobody sets it: it climbs while more is wanted than there is, and falls while there is more than is wanted.
const [USUAL, CALM] = [1.2, 0.6]; // the price before, and how much less is bought when it doubles
const HERS = 40; // what the mine that one can close digs in a day
const OTHERS = 35; // what all the others dig
const FAR = { digs: 36, from: 1.9 }; // a deposit far away, which is worth opening only from this price on

export function market() {
  let supply = HERS + OTHERS;
  const wanted = (price) => (HERS + OTHERS) * (USUAL / price) ** CALM;
  const shop = {
    price: USUAL,
    /** 1 when it climbs, -1 when it falls, 0 when it stands. */
    way: 0,
    /** How fast the days go by. */
    pace: 0,
    isClosed: false,
    isFarOpen: false,
    /** How much of what the makers used before they still use at this price. */
    get used() {
      return wanted(shop.price) / wanted(USUAL);
    },
    /** How much is left over or missing, as a part of what is usual: -1 to 1. */
    get plenty() {
      return (supply - wanted(shop.price)) / (HERS + OTHERS);
    },
    step(dt) {
      const days = dt * shop.pace;
      if (days === 0) return void (shop.way = 0);
      if (!shop.isFarOpen && shop.price >= FAR.from) shop.isFarOpen = true;
      // Nobody opens a mine in a day.
      const to = (shop.isClosed ? 0 : HERS) + OTHERS + (shop.isFarOpen ? FAR.digs : 0);
      supply += (to - supply) * (1 - Math.exp(-days * (to < supply ? 3 : 0.9)));
      const missing = -shop.plenty;
      shop.price *= Math.exp(missing * days);
      shop.way = Math.abs(missing) < 0.012 ? 0 : Math.sign(missing);
    },
  };
  return shop;
}
