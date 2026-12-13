'use client';

import { useEffect, useLayoutEffect } from 'react';
import type { Lang } from '@/lib/site';
import { modes, styles, themeCopy, themeScript } from '@/lib/theme';
import { setTheme, useTheme } from './useTheme';

/** The floating switcher, shaped like the app's navigation bar. */
export function Dock({ lang }: { lang: Lang }) {
  const t = themeCopy[lang];
  const { style, mode } = useTheme();
  // In development React clears the attributes the <head> script set.
  useLayoutEffect(() => {
    if (!document.documentElement.dataset.pref) new Function(themeScript)();
  }, []);
  // Phone browsers colour their own bar to match the page.
  useEffect(() => {
    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.append(meta);
    }
    meta.content = getComputedStyle(document.documentElement).getPropertyValue('--header').trim();
  }, [style, mode]);

  return (
    <div className="dock" role="group" aria-label={t.label}>
      {styles.map((s) => (
        <button key={s} type="button" className={`pick p-${s}`} aria-pressed={s === style} aria-label={t.styles[s]} title={t.styles[s]} onClick={(e) => setTheme({ style: s }, e.currentTarget)}>
          <i className={`disc d-${s}`} />
          <span>{t.styles[s]}</span>
        </button>
      ))}
      <button type="button" className="sun" aria-label={mode === 'dark' ? t.toLight : t.toDark} title={mode === 'dark' ? t.toLight : t.toDark} onClick={(e) => setTheme({ pref: mode === 'dark' ? 'light' : 'dark' }, e.currentTarget)}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path className="if-light" d="M20.5 14.2A8.600 8.600 0 0 1 9.800 3.500a8.600 8.600 0 1 0 10.700 10.700Z" />
          <path className="if-dark" d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2.500v1.800M12 19.700v1.800M2.500 12h1.800M19.700 12h1.800M5.300 5.300l1.200 1.200M17.500 17.500l1.200 1.200M5.300 18.700l1.200-1.200M17.500 6.500l1.200-1.200" />
        </svg>
      </button>
    </div>
  );
}

/** The app's own Appearance setting: a style with its home-screen icon, and a mode. */
export function Picker({ lang }: { lang: Lang }) {
  const t = themeCopy[lang];
  const { style, pref } = useTheme();
  return (
    <div className="picker">
      <div className="icons" role="group" aria-label={t.label}>
        {styles.map((s) => (
          <button key={s} type="button" aria-pressed={s === style} onClick={(e) => setTheme({ style: s }, e.currentTarget)}>
            <img src={`/assets/icons/${s}.webp`} alt="" width={256} height={256} loading="lazy" />
            <span>{t.styles[s]}</span>
          </button>
        ))}
      </div>
      <div className="modes" role="group" aria-label={`${t.modes.light} / ${t.modes.dark}`}>
        {modes.map((m) => (
          <button key={m} type="button" aria-pressed={m === pref} onClick={(e) => setTheme({ pref: m }, e.currentTarget)}>{t.modes[m]}</button>
        ))}
      </div>
    </div>
  );
}
