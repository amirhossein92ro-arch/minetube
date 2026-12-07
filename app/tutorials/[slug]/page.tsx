import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { tutorials } from "../../../lib/catalog";

export function generateStaticParams() { return tutorials.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tutorial = tutorials.find(item => item.slug === slug);
  return { title: tutorial?.title ?? "آموزش پیدا نشد", description: tutorial?.description };
}
export default async function TutorialPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tutorial = tutorials.find(item => item.slug === slug);
  if (!tutorial) notFound();
  return <main id="main-content" className="shell detail-page"><Link className="text-link" href="/#tutorials">→ بازگشت به آموزش‌ها</Link><header className="detail-heading"><span className="eyebrow">{tutorial.category} · {tutorial.level}</span><h1>{tutorial.title}</h1><p>{tutorial.description}</p><span className="tag">{tutorial.minutes.toLocaleString("fa-IR")} دقیقه مطالعه</span></header><div className="detail-grid"><article className="panel prose">{tutorial.sections.map((section, index) => <section id={`step-${index + 1}`} key={section.heading}><span className="eyebrow">بخش {(index + 1).toLocaleString("fa-IR")}</span><h2>{section.heading}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}{section.steps && <ol>{section.steps.map(step => <li key={step}>{step}</li>)}</ol>}</section>)}{tutorial.sources.length > 0 && <section><h2>منابع و پیوندهای مرتبط</h2><ul>{tutorial.sources.map(source => <li key={source.url}><a className="text-link" href={source.url} target="_blank" rel="noopener noreferrer">{source.label} ↗<span className="sr-only"> (در برگه جدید)</span></a></li>)}</ul></section>}</article><aside className="panel contents-panel"><h2>در این راهنما</h2><nav aria-label="فهرست آموزش"><ol>{tutorial.sections.map((section, index) => <li key={section.heading}><a href={`#step-${index + 1}`}>{section.heading}</a></li>)}</ol></nav><Link className="button" href="/#mods">کشف مودها ←</Link></aside></div></main>;
}
