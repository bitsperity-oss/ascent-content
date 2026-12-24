// Opens a work in the locked window, on a desktop and on a phone, and takes pictures of it into .look/.
// Whatever the browser complains about fails it. `tours/<folder of the work>.js` can play the work on the way.
import { spawn } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { basename, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { chromium } from "playwright";

const SIZES = {
  desktop: { viewport: { width: 1280, height: 800 } },
  phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { on: { type: "string" }, language: { type: "string", default: "en" }, calm: { type: "boolean", default: false } },
});
const [folder] = positionals;
if (!folder || (values.on && !(values.on in SIZES))) {
  console.log("npm run look works/<name> -- [--on phone|desktop] [--language de] [--calm]\n--calm  as for somebody who asked for less motion");
  process.exit(2);
}

const name = basename(resolve(folder));
const tour = existsSync(`tours/${name}.js`) ? (await import(pathToFileURL(`tours/${name}.js`))).default : async ({ page, snap }) => {
  await page.waitForTimeout(3000);
  await snap("start");
};
mkdirSync(`.look/${name}`, { recursive: true });

const window = spawn(process.execPath, ["node_modules/@bitsperity/ascent-work/dist/cli.js", folder, "--show", "--port", "0"]);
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
  const args = ["--disable-features=IsolateSandboxedIframes", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"];
  if (process.platform === "linux") args.push("--use-angle=gl-egl");
  browser = await chromium.launch({ channel: "chromium", args });
  for (const size of values.on ? [values.on] : Object.keys(SIZES)) {
    const context = await browser.newContext({ ...SIZES[size], locale: values.language, reducedMotion: values.calm ? "reduce" : "no-preference" });
    const page = await context.newPage();
    page.on("pageerror", (error) => problems.push(`${size}: ${error.message}`));
    page.on("console", (message) => {
      if (message.type() === "error") problems.push(`${size}: ${message.text()}`);
      else if (!message.text().includes("GPU stall")) console.log(`  ${size}: ${message.text()}`);
    });
    // The page of the preview command has no width for phones of its own, which Ascent has.
    await page.route(address, async (route) => {
      const response = await route.fetch();
      await route.fulfill({ response, body: (await response.text()).replace("<title>", '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>') });
    });
    await page.route("**/favicon.ico", (route) => route.fulfill({ status: 204 }));
    await page.goto(address);
    const snap = async (what) => {
      const path = `.look/${name}/${size}-${what}.png`;
      await page.screenshot({ path });
      console.log(path);
    };
    const work = await (await page.waitForSelector("iframe")).contentFrame();
    await work.waitForLoadState();
    const [wide, high] = await work.evaluate(() => [innerWidth, innerHeight]);
    const { width, height } = SIZES[size].viewport;
    if (wide !== width || high !== height) throw new Error(`${size}: the work sees ${wide} x ${high} instead of ${width} x ${height}, so its pictures would be wrong`);
    await tour({ page, work, snap, size });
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
