// The short side of a screening copy is 720, 1080 or 1440 pixels.
// Recompose the actual work for upright phones. Nothing is enlarged or
// cut out of the landscape film, and the two sets of rolls never mingle.
export const portrait = process.env.PORTRAIT === "1";
export const shelf = language => (portrait ? "portrait-" : "") + language;
export function framing(short) {
  const long = short * 16 / 9;
  const viewport = portrait ? { width: +short, height: long } : { width: long, height: +short };
  const page = portrait ? { width: 432, height: 768 } : { width: 1280, height: 720 };
  return { viewport, page, zoom: short / (portrait ? 432 : 720) };
}
