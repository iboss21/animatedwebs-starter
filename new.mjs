// Copies one template into a new folder: node new.mjs <template> <folder>
import { cpSync, existsSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const dir = fileURLToPath(new URL("templates/", import.meta.url));
const names = readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
const [name, target] = process.argv.slice(2);
if (!names.includes(name) || !target) {
  console.error(`Use: node new.mjs <template> <folder>\nTemplates:\n  ${names.join("\n  ")}`);
  process.exit(1);
}
const to = resolve(target);
if (existsSync(to)) {
  console.error(`${to} already exists. Pick a new folder name.`);
  process.exit(1);
}
cpSync(resolve(dir, name), to, { recursive: true });
cpSync(fileURLToPath(new URL("LICENSE", import.meta.url)), resolve(to, "LICENSE"));
console.log(`Ready: ${to}\nOpen index.html in your browser, or tell your AI tool what to change.`);
