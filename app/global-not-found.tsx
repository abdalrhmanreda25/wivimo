import type { Metadata } from 'next';
import Link from 'next/link';
import { Shell } from '@/components/Shell';
import { outfit, tajawal } from '@/lib/fonts';
import { themeScript } from '@/lib/theme';
import './themes.css';
import './globals.css';

export const metadata: Metadata = { title: 'Page not found | Wivimo' };

/** One page for every wrong address, so it speaks both languages. */
export default function NotFound() {
  return (
    <html lang="en" dir="ltr" className={`${outfit.className} ${outfit.variable} ${tajawal.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <Shell
          lang="en"
          page=""
          lead={
            <section className="hero lost wrap">
              <div>
                <h1>Page not found</h1>
                <p className="lead">The address may be wrong, or the page has moved.</p>
                <p className="go"><Link className="btn" href="/">Go to the home page</Link></p>
              </div>
              <div lang="ar" dir="rtl">
                <h2>الصفحة غير موجودة</h2>
                <p className="lead">قد يكون العنوان غير صحيح، أو نُقلت الصفحة.</p>
                <p className="go"><Link className="btn" href="/ar" prefetch={false}>انتقل إلى الصفحة الرئيسية</Link></p>
              </div>
            </section>
          }
        />
      </body>
    </html>
  );
}
