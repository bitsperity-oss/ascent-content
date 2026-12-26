// Domestic standard letter, up to 20 g. Deutsche Post, 2021 and 2025.
// Prices here are in cents. No rounding of the number of letters.
export const postage = { cents: 1520, first: 80, later: 95 };
export const letters = (rate) => Math.floor(postage.cents / rate);

// Destatis, GENESIS 61111-0001, Germany, annual averages 2002–2025,
// 2020 = 100. Show each actual year. No extrapolation or smoothing.
export const prices = [
  78.1, 78.9, 80.2, 81.5, 82.8, 84.7, 86.9, 87.2,
  88.1, 90.0, 91.7, 93.1, 94.0, 94.5, 95.0, 96.4,
  98.1, 99.5, 100, 103.1, 110.2, 116.7, 119.3, 121.9,
];
export const foods = [103.1, 136.2];
export const until = prices.length - 1;
export const buys = (years) => 100 * prices[0] / prices[Math.floor(years)];

// A separate, closed example. All loaves sell for one price. A larger
// batch needs more flour. Labour productivity and total costs differ.
export const oven = { spent: 1000, initial: 100, improved: 125, purse: 40 };
export const perLoaf = (n) => oven.spent / n;
export const inBasket = (n) => Math.floor(oven.purse / perLoaf(n));
