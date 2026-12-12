import type { Metadata } from 'next';

export type Lang = 'en' | 'ar';
export type Page = '' | 'features' | 'support' | 'contact' | 'privacy';

// Vercel serves the site from the root of its domain and without .html in page
// addresses. GitHub Pages serves it from /wivimo-site, with .html.
// Read `base` only in server components: the browser can't see process.env.VERCEL.
const onVercel = Boolean(process.env.VERCEL);
export const base = onVercel ? '' : '/wivimo-site';
const origin = onVercel
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || 'wivimo.vercel.app'}`
  : 'https://abdalrhmanreda.github.io';

/** Set to the Google Play link once Wivimo is live there. */
export const playUrl: string | null = null;

/** In-app link, for next/link (which adds the base path itself). */
export const href = (lang: Lang, page: Page) =>
  lang === 'ar' ? `/ar${page && `/${page}`}` : `/${page}`;

const publicUrl = (lang: Lang, page: Page) => {
  if (onVercel) return `${origin}${href(lang, page)}`;
  return `${origin}${base}/${lang === 'ar' ? 'ar/' : ''}${page && `${page}.html`}`;
};

export function meta(lang: Lang, page: Page, title: string, description: string): Metadata {
  const fullTitle = page ? `${title} | Wivimo` : title;
  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: publicUrl(lang, page),
      languages: { en: publicUrl('en', page), ar: publicUrl('ar', page) },
    },
    openGraph: {
      title: fullTitle,
      description,
      url: publicUrl(lang, page),
      siteName: 'Wivimo',
      locale: lang,
      images: [{ url: `${origin}${base}/assets/share-${lang}.png`, width: 1024, height: 500 }],
    },
    icons: `${base}/assets/icon-512.png`,
  };
}
