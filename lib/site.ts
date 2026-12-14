import type { Metadata } from 'next';

export type Lang = 'en' | 'ar';
export type Page = '' | 'features' | 'kids' | 'support' | 'contact' | 'privacy';

const origin = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || 'wivimo.vercel.app'}`;

/** Set to the Google Play link once Wivimo is live there. */
export const playUrl: string | null = null;

export const href = (lang: Lang, page: Page) =>
  lang === 'ar' ? `/ar${page && `/${page}`}` : `/${page}`;

const publicUrl = (lang: Lang, page: Page) => origin + href(lang, page);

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
      images: [{ url: `${origin}/assets/share-${lang}.png`, width: 1024, height: 500 }],
    },
    icons: '/assets/icon-512.png',
  };
}
