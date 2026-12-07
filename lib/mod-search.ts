import type { Mod } from "./types";

export type ModFilters = { query: string; version: string; loader: string; category: string };
export const emptyFilters: ModFilters = { query: "", version: "", loader: "", category: "" };
export function filterMods(mods: Mod[], filters: ModFilters) {
  const query = filters.query.trim().normalize("NFKC").toLocaleLowerCase();
  return mods.filter(mod => mod.name.normalize("NFKC").toLocaleLowerCase().includes(query)
    && (!filters.version || mod.versions.includes(filters.version))
    && (!filters.loader || mod.loaders.includes(filters.loader))
    && (!filters.category || mod.category === filters.category));
}
