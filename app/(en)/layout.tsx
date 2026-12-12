import type { ReactNode } from 'react';
import { outfit as font } from '@/lib/fonts';
import '../globals.css';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={font.className}>
      <body>{children}</body>
    </html>
  );
}
