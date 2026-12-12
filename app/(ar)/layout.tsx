import type { ReactNode } from 'react';
import { outfit, tajawal as font } from '@/lib/fonts';
import { themeScript } from '@/lib/theme';
import '../themes.css';
import '../globals.css';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${font.className} ${outfit.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
