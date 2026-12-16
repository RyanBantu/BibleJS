'use client';
import { useCallback, useEffect, useSyncExternalStore, type ReactNode } from 'react';
import { SITE } from '@/lib/site-words';
import { THEME_KEY as KEY } from './themeScript';
import { useLanguage } from './Language';

export type Theme = 'light' | 'dark' | 'christmas';
const MODES: Theme[] = ['light', 'dark', 'christmas'];

const listeners = new Set<() => void>();
const subscribe = (f: () => void) => {
  listeners.add(f);
  return () => listeners.delete(f);
};
const read = (): Theme => {
  const t = document.documentElement.dataset.theme as Theme;
  return MODES.includes(t) ? t : 'light';
};
const apply = (t: Theme) => {
  document.documentElement.dataset.theme = t;
  listeners.forEach((f) => f());
};

export function useTheme() {
  const theme = useSyncExternalStore<Theme>(subscribe, read, () => 'light');
  const setTheme = useCallback((t: Theme) => {
    apply(t);
    try {
      localStorage.setItem(KEY, t);
    } catch {}
  }, []);
  return { theme, setTheme };
}

const ICONS: Record<Theme, ReactNode> = {
  light: <><circle cx="12" cy="12" r="4.600" /><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M4.900 19.100l1.800-1.800M17.300 6.700l1.800-1.800" /></>,
  dark: <path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z" />,
  christmas: <path d="M12 1.500l1.900 7 4.300-2.700-2.700 4.300 7 1.900-7 1.900 2.700 4.300-4.300-2.700-1.900 7-1.900-7-4.300 2.700 2.700-4.300-7-1.900 7-1.900-2.700-4.300 4.300 2.700z" />,
};

/** Light, dark and (in season) Christmas. Follows the device and the calendar until the visitor chooses. */
export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  const { lang } = useLanguage();
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const follow = () => {
      try {
        if (localStorage.getItem(KEY)) return;
      } catch {}
      if (document.documentElement.dataset.season !== 'christmas') apply(mq.matches ? 'dark' : 'light');
    };
    mq.addEventListener('change', follow);
    return () => mq.removeEventListener('change', follow);
  }, []);
  return (
    <div className="modes" role="group" aria-label={SITE.mode[lang]}>
      {MODES.map((m) => (
        <button key={m} data-mode={m} aria-pressed={theme === m} aria-label={SITE[m][lang]} title={SITE[m][lang]} onClick={() => setTheme(m)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[m]}</svg>
        </button>
      ))}
    </div>
  );
}
