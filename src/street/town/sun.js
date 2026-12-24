// Where the sun stands. Days count from the first of January, hours are those of a sundial: at twelve it is due south
// or due north and as high as it gets.
export const RAD = Math.PI / 180;

/** How far north of the equator the sun stands on a day, in degrees (Spencer 1971, good to a few hundredths). */
export function declination(day) {
  const g = ((2 * Math.PI) / 365) * (day - 1 + 0.5);
  return (0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g)) / RAD;
}

/** Height over the horizon and direction from north over east, in degrees. */
export function sunAt(latitude, day, hour) {
  const [p, d, h] = [latitude * RAD, declination(day) * RAD, (hour - 12) * 15 * RAD];
  const up = Math.sin(p) * Math.sin(d) + Math.cos(p) * Math.cos(d) * Math.cos(h);
  const east = -Math.cos(d) * Math.sin(h);
  const north = Math.cos(p) * Math.sin(d) - Math.sin(p) * Math.cos(d) * Math.cos(h);
  return { height: Math.asin(up) / RAD, way: (Math.atan2(east, north) / RAD + 360) % 360, up, east, north };
}

/** The hour of sunset, or undefined where the sun does not set or does not rise on that day. Air lifts the sun a little. */
export function sunset(latitude, day, height = -0.83) {
  const [p, d] = [latitude * RAD, declination(day) * RAD];
  const x = (Math.sin(height * RAD) - Math.sin(p) * Math.sin(d)) / (Math.cos(p) * Math.cos(d));
  return Math.abs(x) > 1 ? undefined : 12 + Math.acos(x) / RAD / 15;
}

/** The evenings of a year on which the sun goes down in a direction. */
export function evenings(latitude, way) {
  const found = [];
  const off = (day) => {
    const hour = sunset(latitude, day, 0.6);
    return hour === undefined ? undefined : sunAt(latitude, day, hour).way - way;
  };
  for (let day = 1; day <= 365; day++) {
    const [a, b] = [off(day), off(day + 1)];
    if (a !== undefined && b !== undefined && a * b <= 0 && Math.abs(a - b) < 3) found.push(day + Math.abs(a) / Math.max(1e-6, Math.abs(a) + Math.abs(b)));
  }
  return found;
}
