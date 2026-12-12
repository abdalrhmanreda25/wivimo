import localFont from 'next/font/local';

export const outfit = localFont({
  src: '../fonts/Outfit-Variable.ttf',
  weight: '100 900',
  variable: '--font-outfit',
});

export const tajawal = localFont({
  src: [
    { path: '../fonts/Tajawal-Regular.ttf', weight: '400' },
    { path: '../fonts/Tajawal-Medium.ttf', weight: '500' },
    { path: '../fonts/Tajawal-Bold.ttf', weight: '700' },
    { path: '../fonts/Tajawal-ExtraBold.ttf', weight: '800' },
  ],
  variable: '--font-tajawal',
});
