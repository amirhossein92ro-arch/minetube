import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "مود ماینکرفت", template: "%s | مود ماینکرفت" },
  description: "کشف مودهای ماینکرفت، بررسی نسخه‌ها و مودلودرها و آموزش‌های قدم‌به‌قدم فارسی.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="fa" dir="rtl"><body>
    <a className="skip-link" href="#main-content">رفتن به محتوای اصلی</a>
    <header className="site-header"><nav className="shell nav" aria-label="ناوبری اصلی"><Link href="/" className="brand"><span className="brand-icon" aria-hidden="true">▧</span>مود ماینکرفت</Link><div className="nav-links"><Link href="/#mods">مودها</Link><Link href="/#tutorials">آموزش‌ها</Link><Link className="nav-cta" href="/#mods">شروع ماجراجویی ↙</Link></div></nav></header>
    {children}
    <footer className="site-footer"><div className="shell footer-inner"><div><Link className="brand" href="/">مود ماینکرفت</Link><p>دنیای مودها و آموزش‌های ماینکرفت، به زبان فارسی.</p></div><nav aria-label="پیوندهای پایین صفحه"><Link href="/">خانه</Link><Link href="/#mods">کشف مودها</Link><Link href="/#tutorials">آموزش‌ها</Link></nav></div></footer>
  </body></html>;
}
