import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Gate } from '@/components/admin/Gate';
import { outfit, tajawal } from '@/lib/fonts';
import { themeScript } from '@/lib/theme';
import '../../themes.css';
import '../../globals.css';
import './admin.css';

export const metadata: Metadata = { title: 'لوحة تحكم Wivimo', robots: { index: false, follow: false }, icons: '/assets/icon-512.png' };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${tajawal.className} ${outfit.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className="admin"><Gate>{children}</Gate></body>
    </html>
  );
}
