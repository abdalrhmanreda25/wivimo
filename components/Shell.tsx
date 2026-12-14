import Link from 'next/link';
import type { ReactNode } from 'react';
import { copy } from '@/content/copy';
import { href, type Lang, type Page } from '@/lib/site';
import { Dock } from './Appearance';

const links = ['features', 'kids', 'support', 'contact', 'privacy'] as const;

/** `lead` sits on the coloured header, `children` on the sheet below it, as in the app. */
export function Shell({ lang, page, lead, children }: { lang: Lang; page: Page; lead?: ReactNode; children?: ReactNode }) {
  const t = copy[lang];
  const other: Lang = lang === 'en' ? 'ar' : 'en';
  const nav = links.map((l) => (
    <Link key={l} href={href(lang, l)} aria-current={l === page ? 'page' : undefined}>{t.nav[l]}</Link>
  ));
  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      <header className="top wrap">
        <Link className="brand" href={href(lang, '')} aria-label={t.home}>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <rect width="100" height="100" rx="27" />
            <path className="w" d="M24 47 37 77 50 59 63 77 76 47" />
            <path className="arc" d="M40.500 36.500a14 14 0 0 1 19 0M30.500 26.500a28 28 0 0 1 39 0" />
            <circle cx="50" cy="45" r="5.500" />
          </svg>
          <span dir="ltr">wivimo<i>.</i></span>
        </Link>
        <nav>
          {nav}
          {/* A full load, because each language has its own page direction. */}
          <a className="lang" href={href(other, page)} lang={other} hrefLang={other}>{t.otherLang}</a>
        </nav>
      </header>
      <main id="main">
        {lead}
        {children && <div className="sheet">{children}</div>}
      </main>
      <footer>
        <div className="wrap">
          <nav aria-label="Wivimo">{nav}</nav>
          <p>{t.disclaimer}</p>
        </div>
      </footer>
      <Dock lang={lang} />
    </>
  );
}
