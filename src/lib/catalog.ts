import type { CollectionEntry } from "astro:content";
import releases from "../data/generated/releases.json";
import snapshots from "../data/generated/repos.json";
import { withBase } from "@util/paths";
export type Entry = CollectionEntry<"directory">;
export const categories = {
  knowledge: "知识", project: "开源项目", model: "模型", tool: "工具",
  paper: "论文", lab: "实验", thought: "想法", note: "实践笔记", news: "资讯", release: "版本动态"
};
export type Kind = keyof typeof categories;
export const channels: Record<Kind,string> = {
  knowledge: "learn", project: "projects", model: "models", tool: "tools",
  paper: "papers", lab: "labs", thought: "thoughts", note: "notes", news: "news", release: "updates"
};
export const kind = (item: Entry) => item.data.projectId ? "release" : item.data.category;
export const url = (id: string) => withBase("entry/" + id + "/");
export const library = (params: Record<string,string>) => withBase("library/") + "?" + new URLSearchParams(params);
export const featuredFirst = (a: Entry,b: Entry) =>
  Number(b.data.featured)-Number(a.data.featured) || b.data.recordedAt.localeCompare(a.data.recordedAt) ||
  a.data.title.localeCompare(b.data.title, "zh-CN");

type Repo = {
  stars: number; forks: number; language: string | null; license: string | null;
  archived: boolean; pushed: string; date: string; change?: number; since?: string;
};
function githubPath(item: Entry) {
  return item.data.link?.match(/^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/?$/)?.[1];
}
type Release = {tag:string; date:string; link:string; checked:string};
export function latestFor(item: Entry) {
  const key = githubPath(item);
  return key ? (releases as Record<string, Release>)[key] : undefined;
}
export function repoFor(item: Entry) {
  const key = githubPath(item);
  return key ? (snapshots as Record<string, Repo>)[key] : undefined;
}

export function buildRelations(items: Entry[]) {
  const byId = new Map(items.map(entry => [entry.id, entry]));
  const edges = new Map(items.map(entry => [entry.id, new Set<Entry>()]));
  for (const item of items) {
    const links = Array.from((item.body ?? "").matchAll(/\]\(\.\.\/([\w-]+)\/?\)/g), m => m[1]);
    for (const ref of [...item.data.related, ...links]) {
      const id = ref.replace(/^\/?src\/data\/directory\//,"").replace(/\.md$/,"");
      const other = byId.get(id);
      if (!other || id === item.id) throw new Error(item.id + " 引用了自己、草稿或不存在的条目 " + id);
      edges.get(id)!.add(item);
      edges.get(item.id)!.add(other);
    }
  }
  return edges;
}
