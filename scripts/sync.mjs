import { readdir, readFile, writeFile, rename } from "node:fs/promises";
import { parse } from "yaml";
import { z } from "zod";

const day = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Shanghai" });
const directory = "src/data/directory";
const data = "src/data/generated";
async function save(name, value) {
  const path = data + "/" + name + ".json";
  await writeFile(path + ".tmp", JSON.stringify(value, null, 2) + "\n");
  await rename(path + ".tmp", path);
}
async function request(url, headers = {}) {
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(url.startsWith("https://models.dev/") ? 90000 : 12000) });
  if (!response.ok) throw new Error(url + " HTTP " + response.status);
  return response.json();
}
const positive = z.number().int().positive();
const price = z.number().nonnegative();
const model = z.object({
  id: z.string().min(1), name: z.string().min(1), release_date: z.string().regex(/^\d{4}-\d\d-\d\d$/),
  limit: z.object({ context: positive, output: positive.optional() }),
  cost: z.object({ input: price, output: price }),
  modalities: z.object({ input: z.array(z.string()) }), tool_call: z.boolean().optional()
});
async function syncModels() {
  const providers = process.env.MODELS_FILE ? JSON.parse(await readFile(process.env.MODELS_FILE,"utf8")) : await request("https://models.dev/api.json");
  const items = [];
  for (const key of ["deepseek", "alibaba", "anthropic", "openai", "google", "mistral", "zai", "minimax"]) {
    const provider = providers[key];
    const rows = Object.values(provider.models)
      .filter(m => (!m.status || m.status === "active") && m.modalities?.output?.includes("text"))
      .map(m => model.safeParse(m)).filter(row => row.success)
      .map(row => row.data).filter(m => m.release_date <= day)
      .sort((a,b) => b.release_date.localeCompare(a.release_date) || a.id.localeCompare(b.id))
      .slice(0, 5);
    if (!rows.length) throw new Error("没有可用的模型数据 " + key);
    items.push(...rows.map(m => ({ ...m, provider: key })));
  }
  await save("models", { date: day, items });
  console.log("同步模型", items.length);
}
const repo = z.object({
  stargazers_count: z.number().int().nonnegative(), forks_count: z.number().int().nonnegative(),
  language: z.string().nullable(), license: z.object({spdx_id: z.string().nullable()}).nullable(),
  archived: z.boolean(), pushed_at: z.string()
});
async function syncRepos() {
  const previous = JSON.parse(await readFile(data + "/repos.json", "utf8"));
  const names = new Set();
  for (const file of (await readdir(directory)).filter(f => f.endsWith(".md"))) {
    const entry = parse((await readFile(directory + "/" + file, "utf8")).split(/^---\s*$/m)[1]);
    if (entry.draft || !["project", "tool"].includes(entry.category)) continue;
    const name = entry.link?.match(/^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/?$/)?.[1];
    if (name) names.add(name);
  }
  const headers = process.env.GITHUB_TOKEN ? { authorization: "Bearer " + process.env.GITHUB_TOKEN } : {};
  const records = {};
  // Start with missing or oldest records so that small API quotas rotate fairly.
  const ordered = [...names].sort((a,b) => (previous[a]?.date ?? "").localeCompare(previous[b]?.date ?? ""));
  let done = 0, failures = 0;
  for (const name of ordered) {
    if (previous[name]) records[name] = previous[name];
    if (failures >= 4 || previous[name]?.date === day) continue;
    try {
      const r = repo.parse(await request("https://api.github.com/repos/" + name, headers));
      const old = previous[name];
      records[name] = { date: day, stars: r.stargazers_count, forks: r.forks_count,
        language: r.language, license: r.license?.spdx_id ?? null, archived: r.archived,
        pushed: r.pushed_at.slice(0,10),
        ...(old && { since: old.date, change: r.stargazers_count - old.stars }) };
      done++;
      failures = 0;
    } catch (error) {
      console.warn(name, error.message);
      failures++;
      if (/HTTP (403|429)$/.test(error.message)) failures = 4;
    }
  }
  if (done || Object.keys(records).length !== Object.keys(previous).length) await save("repos", records);
  console.log("仓库快照", Object.keys(records).length, "/", names.size, "本次更新", done);
}
// A failed feed never discards a good snapshot. Run independently of the offline build.
async function syncReleases() {
  const previous = JSON.parse(await readFile(data + "/releases.json","utf8"));
  const repos = JSON.parse(await readFile(data + "/repos.json","utf8"));
  const records = {};
  let failures = 0;
  const headers = { authorization: "Bearer " + process.env.GITHUB_TOKEN };
  const release = z.object({
    tag_name: z.string().min(1), published_at: z.string().datetime(),
    draft: z.literal(false), prerelease: z.literal(false),
    html_url: z.string().url().startsWith("https://github.com/")
  });
  for (const [name, info] of Object.entries(repos)) {
    if (previous[name]) records[name] = previous[name];
    if (failures >= 4 || info.archived) continue;
    try {
      const r = release.parse(await request("https://api.github.com/repos/" + name + "/releases/latest", headers));
      records[name] = { tag: r.tag_name, link: r.html_url,
        date: new Date(r.published_at).toLocaleDateString("sv-SE",{timeZone:"Asia/Shanghai"}), checked:day };
      failures = 0;
    } catch (error) {
      if (error.message.endsWith("HTTP 404")) continue;
      console.warn(name, error.message);
      failures++;
      if (/HTTP (403|429)$/.test(error.message)) break;
    }
  }
  await save("releases", { ...Object.fromEntries(Object.entries(previous).filter(([key])=>repos[key])), ...records });
}
const jobs = [syncModels];
if (!process.argv.includes("--models-only")) {
  jobs.push(syncRepos);
  if (process.env.GITHUB_TOKEN) jobs.push(syncReleases);
}
for (const sync of jobs) {
  try { await sync(); } catch (error) { console.warn("保留已有快照", error.message); }
}
