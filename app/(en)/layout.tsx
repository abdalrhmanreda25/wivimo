import type { ReactNode } from 'react';
import { outfit as font } from '@/lib/fonts';
import { themeScript } from '@/lib/theme';
import '../themes.css';
import '../globals.css';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${font.className} ${font.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
