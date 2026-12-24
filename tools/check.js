// Checks every work the way Ascent does before it publishes one.
import { spawnSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";

const folders = readdirSync("works", { withFileTypes: true }).filter((entry) => entry.isDirectory()).map(({ name }) => `works/${name}`);
const names = new Map();
let isGood = true;
if (folders.length === 0) console.log("There is no work in works/ yet.");

for (const folder of folders) {
  console.log(`\n${folder}`);
  if (spawnSync("npx", ["--no-install", "ascent-work", folder], { stdio: "inherit" }).status !== 0) isGood = false;
  const name = nameOf(folder);
  if (name && names.has(name)) {
    console.log(`No, ${names.get(name)} has the same name in its work.json. Every work needs its own.`);
    isGood = false;
  }
  names.set(name, folder);
}
process.exitCode = isGood ? 0 : 1;

function nameOf(folder) {
  try {
    return JSON.parse(readFileSync(`${folder}/work.json`, "utf8")).name;
  } catch {
    return undefined;
  }
}
