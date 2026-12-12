import type { AllContent } from "../types/content";
import { getCollection } from "astro:content";
import { getListings } from "./getListings";
import { buildRelations } from "./catalog";
import { getReleaseUpdates } from "./getReleaseUpdates";

export async function getRootPages() {
  const items = await getListings();
  const edges = buildRelations(items);
  const updates = await getReleaseUpdates(items);
  const entries: AllContent[] = [...items, ...await getCollection("pages")];
  return entries.map(entry => {
    const detail = entry.collection === "directory";
    const current = detail ? updates.find(u => u.update.id === entry.id) : undefined;
    return {
      params: { slug: detail ? "entry/" + entry.id : entry.id === "index" ? undefined : entry.id },
      props: { entry, related: detail ? [...edges.get(entry.id)!] : [], current,
        versions: detail ? updates.filter(u => u.project.id === (current?.project.id ?? entry.id) && u !== current) : [] }
    };
  });
}
