import Link from 'next/link';
import type { ReactNode } from 'react';
import { copy } from '@/content/copy';
import { base, href, type Lang, type Page } from '@/lib/site';

const links = ['features', 'support', 'contact', 'privacy'] as const;

export function Shell({ lang, page, children }: { lang: Lang; page: Page; children: ReactNode }) {
  const t = copy[lang];
  const other: Lang = lang === 'en' ? 'ar' : 'en';
  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      <header className="top wrap">
        <Link className="brand" href={href(lang, '')} aria-label={t.home}>
          <img src={`${base}/assets/icon-512.png`} alt="" width={44} height={44} />
          <span>Wivimo</span>
        </Link>
        <nav>
          {links.map((l) => (
            <Link key={l} href={href(lang, l)} aria-current={l === page ? 'page' : undefined}>{t.nav[l]}</Link>
          ))}
          {/* A full load, because each language has its own page direction. */}
          <a className="lang" href={`${base}${href(other, page)}`} lang={other} hrefLang={other}>{t.otherLang}</a>
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer className="wrap"><p>{t.disclaimer}</p></footer>
    </>
  );
}
