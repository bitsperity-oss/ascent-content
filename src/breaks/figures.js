// The examples are in euros. They are separate from the monthly US data.
export function position({ cash = 20, loans = 100, deposits = 110, due = 30 } = {}) {
  const assets = cash + loans;
  return { cash, loans, assets, deposits, due, equity: assets - deposits, short: Math.max(0, due - cash) };
}

// US H.6, M2NS. December monthly averages in billions of US dollars.
// No seasonal adjustment. See vision/Rechenwege.xlsx for the calculation.
export const m2 = [15459.4, 19279.3, 21666.9, 21428.0, 20880.8, 21592.7, 22476.6];
export const change = (a, b) => 100 * (m2[b - 2019] / m2[a - 2019] - 1);

export const workshops = (first = 0, plentiful = false) => [0, 1].map((id) => {
  const budget = 100;
  const price = plentiful || id === first ? 100 : 125;
  return { id, budget, price, early: first === id, getsLathe: budget >= price, short: Math.max(0, price - budget) };
});
