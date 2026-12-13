import type { Lang } from './site';

/** The app's four styles, in the order its Settings screen shows them. */
export const styles = ['mono', 'coral', 'emerald', 'midnight'] as const;
export const modes = ['light', 'dark', 'system'] as const;
export type Style = (typeof styles)[number];
export type Mode = (typeof modes)[number];

/** Names as the app writes them. */
export const themeCopy: Record<Lang, { label: string; styles: Record<Style, string>; modes: Record<Mode, string>; toDark: string; toLight: string }> = {
  en: {
    label: 'Appearance',
    styles: { mono: 'Clean Mono', coral: 'Warm Coral', emerald: 'Emerald', midnight: 'Midnight' },
    modes: { light: 'Light', dark: 'Dark', system: 'System' },
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
  },
  ar: {
    label: 'المظهر',
    styles: { mono: 'أحادي أنيق', coral: 'مرجاني دافئ', emerald: 'زمردي', midnight: 'منتصف الليل' },
    modes: { light: 'فاتح', dark: 'داكن', system: 'النظام' },
    toDark: 'التبديل إلى الوضع الداكن',
    toLight: 'التبديل إلى الوضع الفاتح',
  },
};

/**
 * Light is the default, as in the app. Runs in <head>, before anything is drawn, so a saved style never flashes.
 * data-style and data-mode pick the colours; data-pref keeps "system" apart
 * from the light or dark it currently means.
 */
export const themeScript = `(function(){var d=document.documentElement.dataset,s,p;try{s=localStorage.getItem('style');p=localStorage.getItem('theme')}catch(e){}
d.style=${JSON.stringify(styles)}.indexOf(s)<0?'mono':s;d.pref=p==='dark'||p==='system'?p:'light';
d.mode=d.pref==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):d.pref})()`;
