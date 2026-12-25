// The one sentence of the visitor. What comes in, from a hand, from the memory of the browser or from somebody else, goes through the same sieve.
const MOST = 120;
const KEY = "morning-light";
/** One line of plain text, without anything that cannot be seen or that turns the writing round. */
export const clean = (text) => [...String(text ?? "").normalize("NFC").replace(/[\p{C}\p{Zl}\p{Zp}]/gu, " ").replace(/(\p{M}{2})\p{M}+/gu, "$1").replace(/\s+/gu, " ").trim()].slice(0, MOST).join("").trim();
/** As it goes to Ascent: light:<x>,<z>:<sentence>, at most 200 characters. */
export const write = ({ x, z, line }) => `light:${Math.round(x)},${Math.round(z)}:${line}`.slice(0, 200);
export function parse(spot) {
  const found = /^light:(-?\d{1,4}),(-?\d{1,4}):(.{1,240})$/su.exec(String(spot).slice(0, 260));
  const line = found && clean(found[3]);
  return line ? { x: Number(found[1]), z: Number(found[2]), line } : undefined;
}
export function recall() {
  try {
    return parse(localStorage.getItem(KEY) ?? "");
  } catch {
    return undefined;
  }
}
export function keep(one) {
  try {
    localStorage.setItem(KEY, write(one));
  } catch {
    // It burns until the window is closed.
  }
}
export function forget() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // There was nothing to forget.
  }
}
