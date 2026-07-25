import { cp, mkdir, readFile, rm } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const output = resolve(root, "dist");
const files = ["index.html", "styles.css", "script.js"];

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const file of files) {
  const source = resolve(root, file);
  const contents = await readFile(source, "utf8");
  if (/href=["']#(?:["'])/.test(contents) || /TODO|PLACEHOLDER/.test(contents)) {
    throw new Error(`${file} still contains an unfinished link or placeholder.`);
  }
  await cp(source, resolve(output, file));
}

try {
  await cp(resolve(root, "assets"), resolve(output, "assets"), { recursive: true });
} catch (error) {
  if (error?.code !== "ENOENT") throw error;
}

console.log("Official website built successfully.");
