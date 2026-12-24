// Builds every work that has sources. A repository without any is fine, which npm's own way over workspaces is not.
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";

const sources = existsSync("src") ? readdirSync("src").filter((name) => existsSync(`src/${name}/package.json`)) : [];
if (sources.length === 0) console.log("No work here needs a build.");
for (const name of sources) {
  console.log(`\nsrc/${name}`);
  if (spawnSync("npm", ["run", "--silent", "build", "--workspace", `src/${name}`], { stdio: "inherit" }).status !== 0) process.exitCode = 1;
}
