// Opens a work in the locked window, on a desktop and on a phone, and takes pictures of it into .look/.
// Whatever the browser complains about fails it. `tours/<folder of the work>.js` can play the work on the way.
import { spawn } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { basename, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { chromium } from "playwright";

const SIZES = {
  desktop: { viewport: { width: 1280, height: 800 } },
  phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  "phone-side": { viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  // The desktop in double pixels, to cut a preview from.
  sharp: { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 },
};
const USUAL = ["desktop", "phone"];

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { on: { type: "string" }, language: { type: "string", default: "en" }, calm: { type: "boolean", default: false }, refuse: { type: "boolean", default: false }, spot: { type: "string" } },
});
const [folder] = positionals;
if (!folder || (values.on && !(values.on in SIZES))) {
  console.log(`npm run look works/<name> -- [--on ${Object.keys(SIZES).join("|")}] [--language de] [--calm] [--refuse] [--spot name]\n--calm    as for somebody who asked for less motion\n--refuse  says no to all the work asks for\n--spot    opens it at a spot it named with bookmark`);
  process.exit(2);
}

const name = basename(resolve(folder));
const tour = existsSync(`tours/${name}.js`) ? (await import(pathToFileURL(`tours/${name}.js`))).default : async ({ page, snap }) => {
  await page.waitForTimeout(3000);
  await snap("start");
};
/** Moves from one point to another, with a finger on a phone and with the mouse elsewhere. `midway` runs before it lets go. */
function dragger(page, isTouch) {
  let line;
  return async (from, to, midway) => {
    if (isTouch) line ??= await page.context().newCDPSession(page);
    const touch = (type, touchPoints) => line.send("Input.dispatchTouchEvent", { type, touchPoints });
    if (isTouch) await touch("touchStart", [from]);
    else {
      await page.mouse.move(from.x, from.y);
      await page.mouse.down();
    }
    for (let i = 1; i <= 8; i++) {
      const at = { x: from.x + ((to.x - from.x) * i) / 8, y: from.y + ((to.y - from.y) * i) / 8 };
      await (isTouch ? touch("touchMove", [at]) : page.mouse.move(at.x, at.y));
      await page.waitForTimeout(16);
    }
    await midway?.();
    await (isTouch ? touch("touchEnd", []) : page.mouse.up());
  };
}

mkdirSync(`.look/${name}`, { recursive: true });

const window = spawn(process.execPath, [fileURLToPath(import.meta.resolve("@bitsperity/ascent-engine/cli")), folder, "--show", "--port", "0"]);
const problems = [];
let browser;
try {
  const address = await new Promise((found, failed) => {
    let said = "";
    window.stdout.on("data", (data) => {
      said += data;
      const [, address] = /Look at it: (\S+)/.exec(said) ?? [];
      if (address) found(address);
    });
    window.on("exit", () => failed(new Error(said)));
  });
  // With emulated double pixels Chromium gives a sandboxed frame in a process of its own only half the size.
  const args = ["--disable-features=IsolateSandboxedIframes", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader", "--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream"];
  if (process.platform === "linux") args.push("--use-angle=gl-egl");
  browser = await chromium.launch({ channel: "chromium", args });
  for (const size of values.on ? [values.on] : USUAL) {
    const context = await browser.newContext({ ...SIZES[size], locale: values.language, reducedMotion: values.calm ? "reduce" : "no-preference" });
    const page = await context.newPage();
    page.on("pageerror", (error) => problems.push(`${size}: ${error.message}`));
    page.on("console", (message) => {
      if (message.type() === "error") problems.push(`${size}: ${message.text()}`);
      else if (!message.text().includes("GPU stall")) console.log(`  ${size}: ${message.text()}`);
    });
    // Yes to all the work asks for. The browser plays a microphone that beeps and a camera with a moving picture.
    page.on("dialog", (dialog) => void (values.refuse ? dialog.dismiss() : dialog.accept()));
    await page.goto(values.spot ? `${address}?spot=${encodeURIComponent(values.spot)}` : address);
    const snap = async (what, options = {}) => {
      const path = `.look/${name}/${size}-${what}.png`;
      await page.screenshot({ ...options, path });
      console.log(path);
    };
    const work = await (await page.waitForSelector("iframe")).contentFrame();
    await work.waitForLoadState();
    const [wide, high] = await work.evaluate(() => [innerWidth, innerHeight]);
    const { width, height } = SIZES[size].viewport;
    if (wide !== width || high !== height) throw new Error(`${size}: the work sees ${wide} x ${high} instead of ${width} x ${height}, so its pictures would be wrong`);
    await tour({ page, work, snap, size, drag: dragger(page, SIZES[size].hasTouch) });
    await context.close();
  }
} catch (error) {
  problems.push(error.message);
} finally {
  await browser?.close();
  window.kill();
}
if (problems.length > 0) console.log(`\nIt did not run well:\n${[...new Set(problems)].map((line) => `  - ${line}`).join("\n")}`);
process.exitCode = problems.length > 0 ? 1 : 0;
