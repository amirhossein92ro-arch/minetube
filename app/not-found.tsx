import Link from "next/link";
export default function NotFound() {
  return <main id="main-content" className="shell detail-page"><div className="panel empty-state"><span className="eyebrow">۴۰۴</span><h1>این مسیر هنوز ساخته نشده</h1><p>صفحهٔ موردنظر پیدا نشد. از فهرست مودها دوباره شروع کن.</p><Link className="button primary" href="/#mods">بازگشت به مودها</Link></div></main>;
}
