import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { mods } from "../../../lib/catalog";
import { CatalogImage } from "../../../components/catalog-image";

export function generateStaticParams() { return mods.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const mod = mods.find(item => item.slug === slug);
  return { title: mod?.name ?? "مود پیدا نشد", description: mod?.description };
}
export default async function ModPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const mod = mods.find(item => item.slug === slug);
  if (!mod) notFound();
  return <main id="main-content" className="shell detail-page"><Link className="text-link" href="/#mods">→ بازگشت به مودها</Link><header className="detail-heading"><span className="eyebrow">{mod.category}</span><h1><bdi>{mod.name}</bdi></h1><p>{mod.title}</p></header><div className="detail-grid"><article className="panel prose"><CatalogImage src={mod.image} alt={`تصویر ${mod.name}`} icon={mod.icon} /><h2>دربارهٔ مود</h2><p>{mod.description}</p><p>{mod.details}</p><h2>ویژگی‌های مهم</h2><ul>{mod.features.map(feature => <li key={feature}>{feature}</li>)}</ul></article><aside className="panel download-panel"><span className="mod-icon" aria-hidden="true">{mod.icon}</span><h2>آمادهٔ تجربه‌ای تازه‌ای؟</h2><h3>نسخه‌های ماینکرفت</h3><div className="tags">{mod.versions.map(version => <span className="tag" dir="ltr" key={version}>{version}</span>)}</div><h3>مودلودرهای پشتیبانی‌شده</h3><div className="tags">{mod.loaders.map(loader => <span className="tag" dir="ltr" key={loader}>{loader}</span>)}</div><a className="button primary" href={mod.url} target="_blank" rel="noopener noreferrer">دانلود از منبع رسمی ↗<span className="sr-only"> (در برگه جدید)</span></a><Link className="text-link" href="/#mods">مشاهدهٔ همهٔ مودها ←</Link></aside></div></main>;
}
