import { readdir, readFile, access } from "node:fs/promises";
import { parse } from "yaml";
import { join, dirname, resolve, sep } from "node:path";

const root = resolve("dist");
const base = "/ai-atlas/";
let checked = 0;
let failures = [];
async function exists(file) { try { await access(file); return true; } catch { return false; } }
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) { await walk(file); continue; }
    if (!entry.name.endsWith(".html")) continue;
    const html = await readFile(file, "utf8");
    if (html.includes('http-equiv="refresh"')) {
      const redirect = html.match(/content="0;url=([^"]+)"/)?.[1];
      const path = redirect && new URL(redirect, "https://wdsdsasdzx.github.io").pathname;
      if (!path?.startsWith(base) || !await exists(join(root, path.slice(base.length), "index.html")))
        failures.push(file + ": invalid redirect " + redirect);
    }
    if (html.includes("草稿示例：待补充")) failures.push("Draft leaked into " + file);
    for (const match of html.matchAll(/(?:href|src)=["']([^"']+)["']/g)) {
      const url = match[1].replaceAll("&amp;", "&");
      if (/^(?:https?:|mailto:|data:|#|javascript:)/.test(url)) continue;
      const target = decodeURIComponent(url.split(/[?#]/)[0]);
      if (!target) continue;
      if (target.startsWith("/") && !target.startsWith(base)) { failures.push(file + ": missing base path " + target); continue; }
      const local = target.startsWith(base) ? join(root, target.slice(base.length)) : resolve(dirname(file), target);
      if (local !== root && !local.startsWith(root + sep)) { failures.push("Path outside output: " + url); continue; }
      checked++;
      if (!await exists(local) && !await exists(join(local, "index.html"))) failures.push(file + ": missing target " + url);
    }
  }
}
await walk(root);
for (const path of ["", "guide", "learn", "updates", "library", "topics/rag", "compare",
  "timeline", "notes", "projects", "models", "labs", "papers", "news", "tools"]) {
  if (!await exists(join(root, path, "index.html"))) failures.push("Missing channel " + path);
}
if (!await exists(join(root,"pagefind/pagefind.js"))) failures.push("Pagefind index is missing");
const directory = "src/data/directory";
const ids = new Set();
let publicCount = 0;
for (const name of await readdir(directory)) {
  if (!name.endsWith(".md") || name.startsWith("_")) continue;
  const item = parse((await readFile(join(directory,name),"utf8")).split(/^---\s*$/m)[1]);
  const id = name.slice(0,-3);
  if (ids.has(id.toLowerCase())) failures.push("Duplicate ID " + id);
  ids.add(id.toLowerCase());
  const target = join(root,"entry",id,"index.html");
  if (item.draft) {
    if (await exists(target)) failures.push("Draft was published " + id);
    continue;
  }
  publicCount++;
  if (!await exists(target) || !(await readFile(target,"utf8")).includes("data-pagefind-body"))
    failures.push("Missing public detail or search body " + id);
}
console.log("Verified " + publicCount + " public entries and the search index.");
if (failures.length) throw new Error(failures.join("\n"));
console.log("Verified " + checked + " local links/assets; draft exclusion and required pages passed.");
