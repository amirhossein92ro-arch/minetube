import Link from "next/link";
import { mods, tutorials } from "../lib/catalog";
import { ModExplorer } from "../components/mod-explorer";
import { ModCard } from "../components/mod-card";

export default function Home() {
  return <main id="main-content" className="shell">
    <section className="hero">
      <div><span className="eyebrow">دنیای مودها و آموزش‌های ماینکرفت</span>
        <h1>دنیای تو.<br /><span>قوانین تازهٔ تو.</span></h1>
        <p>به دنیای مودهای ماینکرفت خوش اومدی! بهترین مودها رو کشف کن و تجربه بازی رو جذاب‌تر کن.</p>
        <div className="actions"><Link className="button primary" href="#mods">کشف مودها ←</Link><Link className="button" href="#tutorials">شروع یادگیری</Link></div>
        <div className="hero-stats"><span><strong>{mods.length.toLocaleString("fa-IR")}</strong> مود برای کشف</span><span><strong>{tutorials.length.toLocaleString("fa-IR")}</strong> راهنمای فارسی</span><span><strong>∞</strong> امکان ساختن</span></div>
      </div>
      <div className="hero-art" aria-hidden="true"><div className="pixel-block"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><span className="art-caption">کشف کن · بساز · تجربه کن</span></div>
    </section>
    <section className="section" aria-labelledby="featured-title"><div className="section-heading"><div><span className="eyebrow">برای شروع ماجراجویی</span><h2 id="featured-title">مودهای منتخب</h2></div><Link className="text-link" href="#mods">همهٔ مودها ←</Link></div><div className="card-grid featured">{mods.slice(0, 2).map(mod => <ModCard key={mod.slug} mod={mod} />)}</div></section>
    <ModExplorer mods={mods} />
    <section id="tutorials" className="section" aria-labelledby="tutorials-title"><div className="section-heading"><div><span className="eyebrow">هر ماجراجویی، یک شروع دارد</span><h2 id="tutorials-title">آموزش‌های ماینکرفت</h2></div><span className="muted">قدم‌به‌قدم، به زبان فارسی</span></div>
      <div className="card-grid">{tutorials.map((tutorial, index) => <article className="panel tutorial-card" key={tutorial.slug}><div className="card-top"><span className="tutorial-number" aria-hidden="true">{(index + 1).toLocaleString("fa-IR", { minimumIntegerDigits: 2 })}</span><span className="tag">{tutorial.category}</span></div><h3><Link href={`/tutorials/${tutorial.slug}`}>{tutorial.title}</Link></h3><p>{tutorial.description}</p><div className="card-bottom"><span className="muted">{tutorial.minutes.toLocaleString("fa-IR")} دقیقه مطالعه</span><Link className="text-link" href={`/tutorials/${tutorial.slug}`}>خواندن راهنما ←</Link></div></article>)}</div>
    </section>
  </main>;
}
