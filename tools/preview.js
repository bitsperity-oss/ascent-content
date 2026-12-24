// Turns a picture into a small webp for the preview of a work, with the browser that is here anyway.
import { readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const [from, to] = process.argv.slice(2);
if (!from || !to?.endsWith(".webp")) {
  console.log("npm run preview <picture.png> <preview.webp>");
  process.exit(2);
}
const picture = `data:image/png;base64,${(await readFile(from)).toString("base64")}`;
const browser = await chromium.launch({ channel: "chromium" });
try {
  const page = await browser.newPage();
  const webp = await page.evaluate(async (address) => {
    const image = new Image();
    image.src = address;
    await image.decode();
    const scale = Math.min(1, 1600 / image.width);
    const canvas = Object.assign(document.createElement("canvas"), { width: Math.round(image.width * scale), height: Math.round(image.height * scale) });
    canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/webp", 0.86).split(",")[1];
  }, picture);
  const bytes = Buffer.from(webp, "base64");
  await writeFile(to, bytes);
  console.log(`${to}: ${Math.round(bytes.length / 1000)} KB`);
} finally {
  await browser.close();
}
