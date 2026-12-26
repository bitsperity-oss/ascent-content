import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";

// Fingerprint the material of a performance. A new jacket or catalogue entry
// does not affect a shot. The rendering harness also sets the frame clock.
export async function captureVersion(name) {
  const folder = "works/" + name;
  const hash = createHash("sha256");
  const entries = await readdir(folder, { recursive: true, withFileTypes: true });
  const files = entries.filter(entry => entry.isFile()).map(entry => entry.parentPath + "/" + entry.name);
  for (const file of files.sort()) {
    if (file.endsWith("/preview.webp") || file.endsWith("/work.json")) continue;
    hash.update(file).update(await readFile(file));
  }
  hash.update(await readFile("tools/camera.js"));
  return hash.digest("hex");
}
