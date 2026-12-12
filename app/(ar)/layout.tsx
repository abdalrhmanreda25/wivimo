import type { ReactNode } from 'react';
import { tajawal as font } from '@/lib/fonts';
import '../globals.css';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={font.className}>
      <body>{children}</body>
    </html>
  );
}
