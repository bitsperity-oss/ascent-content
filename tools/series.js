// Local, read-only screening of Pass It On. Only the files on this list leave the server.
import { readdir, readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { isWorkFile, pack } from "@bitsperity/ascent-work";
import { encodeParcel, SHELL, SHELL_HEADERS } from "@bitsperity/ascent-work/window";
import { fieldnotes } from "../shared/together/fieldnotes.js";

const root = new URL("../", import.meta.url);
const sdk = import.meta.resolve("@bitsperity/ascent-work/window");
const assets = new Map([
  ["/", ["text/html", "tools/series/index.html"]],
  ["/main.js", ["text/javascript", "tools/series/main.js"]],
  ["/catalogue.js", ["text/javascript", "tools/series/catalogue.js"]],
  ["/style.css", ["text/css", "tools/series/style.css"]],
  ["/dusk.js", ["text/javascript", "shared/together/dusk.js"]],
  ["/star.webp", ["image/webp", "shared/together/public/star.webp"]],
  ["/window.js", ["text/javascript", sdk]],
  ["/parcel.js", ["text/javascript", new URL("parcel.js", sdk)]],
]);
for (const font of ["fraunces", "plex-sans"]) assets.set(`/${font}.woff2`, ["font/woff2", `shared/together/public/fonts/${font}.woff2`]);
const films = [];
for (const [name, note] of Object.entries(fieldnotes)) {
  const { title, minutes } = JSON.parse(await readFile(new URL(`works/${name}/work.json`, root), "utf8"));
  films.push({ name, title, minutes, question: { en: note.en.question, de: note.de.question } });
  assets.set(`/${name}.webp`, ["image/webp", `works/${name}/preview.webp`]);
}

async function parcel(name) {
  const folder = fileURLToPath(new URL(`works/${name}/`, root));
  const files = new Map();
  for (const entry of await readdir(folder, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const path = join(entry.parentPath, entry.name);
    const key = relative(folder, path).split(sep).join("/");
    if (isWorkFile(key)) files.set(key, await readFile(path));
  }
  return encodeParcel(await pack(files));
}

// Only pack a film when requested. Replaying a film or stepping back is usually instant.
let queue = Promise.resolve();
const recent = new Map();
function open(name) {
  if (!recent.has(name)) {
    const next = queue.then(() => parcel(name));
    recent.set(name, next);
    queue = next.then(() => {}, () => recent.delete(name));
    if (recent.size > 3) recent.delete(recent.keys().next().value);
  }
  return recent.get(name);
}

const server = createServer(async (request, response) => {
  const host = `127.0.0.1:${server.address().port}`;
  if (request.headers.host !== host || request.method !== "GET") return response.writeHead(403).end();
  const send = (type, body) => response.writeHead(200, { "content-type": type }).end(body);
  response.setHeader("x-content-type-options", "nosniff");
  response.setHeader("referrer-policy", "no-referrer");
  response.setHeader("cross-origin-resource-policy", "same-origin");
  try {
    const path = new URL(request.url, `http://${host}`).pathname;
    if (path === "/shell") return response.writeHead(200, SHELL_HEADERS).end(SHELL);
    if (path === "/films") return send("application/json", JSON.stringify(films));
    const film = films.find(({ name }) => path === `/film/${name}`);
    if (film) return send("application/octet-stream", await open(film.name));
    if (!assets.has(path)) return response.writeHead(404).end();
    if (path === "/") {
      response.setHeader("content-security-policy", `default-src 'self'; frame-src http://${host}/shell; frame-ancestors 'none'; base-uri 'none'; object-src 'none'; form-action 'none'`);
    }
    const [type, source] = assets.get(path);
    send(type, await readFile(new URL(source, root)));
  } catch (error) {
    console.error(error);
    response.writeHead(500).end();
  }
});

server.listen(Number(process.env.PORT ?? 0), "127.0.0.1", () => {
  console.log(`Pass It On · http://127.0.0.1:${server.address().port}/`);
});
