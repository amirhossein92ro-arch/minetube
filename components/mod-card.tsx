import Link from "next/link";
import type { Mod } from "../lib/types";

export function ModCard({ mod }: { mod: Mod }) {
  return <article className="panel mod-card"><div className="card-top"><span className="mod-icon" aria-hidden="true">{mod.icon}</span><span className="tag">{mod.category}</span></div><h3><Link href={`/mods/${mod.slug}`}><bdi>{mod.name}</bdi></Link></h3><p className="mod-title">{mod.title}</p><p>{mod.description}</p><div className="tags">{mod.loaders.map(loader => <span className="tag muted" key={loader} dir="ltr">{loader}</span>)}</div><div className="card-bottom"><Link className="text-link" href={`/mods/${mod.slug}`} aria-label={`جزئیات ${mod.name}`}>بررسی مود ←</Link><a href={mod.url} target="_blank" rel="noopener noreferrer" aria-label={`دانلود ${mod.name} از منبع رسمی (در برگه جدید)`}>دانلود رسمی ↗</a></div></article>;
}
