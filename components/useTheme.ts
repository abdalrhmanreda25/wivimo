'use client';

import { useSyncExternalStore } from 'react';
import type { Mode, Style } from '@/lib/theme';

// <html> holds the theme, because the script in <head> sets it before React runs.
const root = () => document.documentElement;
const systemDark = () => matchMedia('(prefers-color-scheme: dark)');
const resolve = (pref: Mode) => (pref === 'system' ? (systemDark().matches ? 'dark' : 'light') : pref);

function subscribe(changed: () => void) {
  const watch = new MutationObserver(changed);
  watch.observe(root(), { attributeFilter: ['data-style', 'data-mode', 'data-pref'] });
  const system = systemDark();
  const follow = () => {
    if (root().dataset.pref === 'system') root().dataset.mode = resolve('system');
  };
  system.addEventListener('change', follow);
  return () => {
    watch.disconnect();
    system.removeEventListener('change', follow);
  };
}

const read = () => {
  const { style = 'mono', mode = 'light', pref = 'system' } = root().dataset;
  return `${style} ${mode} ${pref}`;
};

export function useTheme() {
  const [style, mode, pref] = useSyncExternalStore(subscribe, read, () => 'mono light system').split(' ');
  return { style: style as Style, mode: mode as 'light' | 'dark', pref: pref as Mode };
}

/** Load the phone screens now in view in their new colours, but never wait long. */
function screensReady(style: Style, mode: string) {
  const images = [...document.querySelectorAll<HTMLImageElement>(`img.s-${style}.m-${mode}`)].filter((img) => {
    const box = img.parentElement!.getBoundingClientRect();
    return box.bottom > 0 && box.top < innerHeight;
  });
  const loaded = images.map((img) => {
    img.loading = 'eager';
    return img.decode().catch(() => {});
  });
  return Promise.race([Promise.all(loaded), new Promise((done) => setTimeout(done, 500))]);
}

let latest = 0;

/** Changes the theme. The new colours spread out from the button, like a signal. */
export async function setTheme(next: { style?: Style; pref?: Mode }, from: Element) {
  const turn = ++latest;
  const d = root().dataset;
  const style = next.style ?? (d.style as Style);
  const pref = next.pref ?? (d.pref as Mode);
  const mode = resolve(pref);
  try {
    localStorage.setItem('style', style);
    localStorage.setItem('mode', pref);
  } catch {
    // Private browsing: the choice lasts until the page is closed.
  }
  const apply = () => Object.assign(d, { style, pref, mode });
  if (style === d.style && mode === d.mode) return void apply();

  const box = from.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  await screensReady(style, mode);
  if (turn !== latest) return;
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return void apply();
  root().style.setProperty('--x', `${x}px`);
  root().style.setProperty('--y', `${y}px`);
  root().style.setProperty('--r', `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`);
  document.startViewTransition(apply);
}
