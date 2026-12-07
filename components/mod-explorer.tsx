"use client";

import { useState } from "react";
import type { Mod } from "../lib/types";
import { emptyFilters, filterMods } from "../lib/mod-search";
import { ModCard } from "./mod-card";

export function ModExplorer({ mods }: { mods: Mod[] }) {
  const [filters, setFilters] = useState(emptyFilters);
  const results = filterMods(mods, filters);
  const versions = [...new Set(mods.flatMap(mod => mod.versions))];
  const loaders = [...new Set(mods.flatMap(mod => mod.loaders))];
  const categories = [...new Set(mods.map(mod => mod.category))];
  const active = Object.values(filters).some(Boolean);
  return <section id="mods" className="section" aria-labelledby="mods-title"><div className="section-heading"><div><span className="eyebrow">جهانت را شخصی‌سازی کن</span><h2 id="mods-title">مود بعدی‌ات را پیدا کن</h2></div></div>
    <form className="panel filter-panel" role="search" aria-label="جست‌وجوی مودها" onSubmit={event => event.preventDefault()}><label className="search-label" htmlFor="mod-search">جست‌وجوی نام مود<span className="search-wrap"><span aria-hidden="true">⌕</span><input id="mod-search" type="search" placeholder="مثلاً Sodium یا Create…" value={filters.query} onChange={event => setFilters({ ...filters, query: event.target.value })} /></span></label><div className="filter-row">
      <label htmlFor="mod-version">نسخهٔ ماینکرفت<select id="mod-version" value={filters.version} onChange={event => setFilters({ ...filters, version: event.target.value })}><option value="">همهٔ نسخه‌ها</option>{versions.map(version => <option key={version} value={version}>{version}</option>)}</select></label>
      <label htmlFor="mod-loader">مودلودر<select id="mod-loader" value={filters.loader} onChange={event => setFilters({ ...filters, loader: event.target.value })}><option value="">همهٔ لودرها</option>{loaders.map(loader => <option key={loader} value={loader}>{loader}</option>)}</select></label>
      <label htmlFor="mod-category">دسته‌بندی<select id="mod-category" value={filters.category} onChange={event => setFilters({ ...filters, category: event.target.value })}><option value="">همهٔ دسته‌ها</option>{categories.map(category => <option key={category} value={category}>{category}</option>)}</select></label>
      <button className="button" type="button" disabled={!active} onClick={() => setFilters(emptyFilters)}>پاک‌کردن فیلترها</button></div></form>
    <p className="results-count" role="status" aria-live="polite">{results.length.toLocaleString("fa-IR")} مود پیدا شد</p>
    {results.length ? <div className="card-grid">{results.map(mod => <ModCard key={mod.slug} mod={mod} />)}</div> : <div className="panel empty-state"><span aria-hidden="true">⌕</span><h3>هنوز مودی با این انتخاب‌ها پیدا نکردیم</h3><p>نام مود را کوتاه‌تر بنویس یا فیلترها را تغییر بده.</p><button className="button primary" onClick={() => setFilters(emptyFilters)}>نمایش همهٔ مودها</button></div>}
  </section>;
}
