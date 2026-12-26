// The fictional values on Ida’s workbench. A wage is what she can keep,
// so that price / wage measures hours of her own paid work.
export function hours(price, wage, savings = 0) {
  const net = savings - price;
  return { price, wage, net, minutes: Math.round(Math.max(0, -net) * 60 / wage) };
}

export const tools = {
  first: hours(100, 20),
  dearer: hours(125, 20),
  raise: hours(125, 25),
  high: hours(125, 20, 150),
  low: hours(125, 20, 75),
};

// Same request and fee on both paths. In this example both wallets have
// already been funded. The recipient can use the amount at the end.
// The callback is a feature of this incident, not a feature of Lightning.
export function payment(active, waiting, start = 100000, amount = 84000, fees = 10) {
  return { active, elapsed: active + waiting, start, amount, fees, left: start - amount - fees };
}
export const self = payment(3, 1);
export const provider = payment(15, 45);
export const smoothPath = payment(1, 0);
export const saved = provider.active - self.active;

export function crossing(trips) {
  const before = 40, after = 1;
  return { before, after, trips, saved: trips * (before - after) };
}

export function asTime(minutes, de) {
  const whole = Math.floor(minutes / 60), part = minutes % 60;
  const h = de ? " Std." : " h";
  const m = de ? " Min." : " min";
  return [whole ? whole + h : "", part || !whole ? part + m : ""].filter(Boolean).join(" ");
}
