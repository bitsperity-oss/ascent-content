import { calendar } from "./calendar.js";

// Price index. Last transaction at 100, one unit offered at each price.
export const books = [[100, 99, 98], [100, 94, 81]];
// vision/Schwankungen.csv. Bitstamp BTC/USD, 2012 to 2025, UTC.
// Sample standard deviation of daily log changes times sqrt(365), in percent.
export const annual = [85.71, 149.83, 75.64, 71.12, 48.34, 92.94, 84.62, 70.1, 80.96, 81.13, 64.63, 43.57, 53.06, 41.94];

// The second view uses ordinary absolute changes, not log returns.
// Keep each date attached to its rank so the same light can travel
// from that date in the calendar to its position in the ordered row.
export function daysBySize(start) {
  const values = calendar.slice(start, start + 7);
  const days = values.flatMap((row, year) => row.map((size, date) => ({ year, date, size })));
  const ordered = [...days].sort((a, b) => a.size - b.size);
  ordered.forEach((point, rank) => { point.rank = rank; });
  const centre = Math.floor(days.length / 2);
  return {
    year: 2012 + start, days, centre,
    median: ordered[centre].size / 100,
    jumps: days.filter(d => d.size > 1000).length,
  };
}

export const periods = [daysBySize(0), daysBySize(7)];
