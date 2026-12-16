'use client';
import { useCallback, useEffect, useSyncExternalStore } from 'react';
import { SITE } from '@/lib/site-words';
import { THEME_KEY as KEY } from './themeScript';
import { useLanguage } from './Language';

export type Theme = 'light' | 'dark';

const listeners = new Set<() => void>();
const subscribe = (f: () => void) => {
  listeners.add(f);
  return () => listeners.delete(f);
};
const read = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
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

/** Sun and moon switch. Follows the device until the visitor chooses. */
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const { lang } = useLanguage();
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const follow = () => {
      try {
        if (localStorage.getItem(KEY)) return;
      } catch {}
      apply(mq.matches ? 'dark' : 'light');
    };
    mq.addEventListener('change', follow);
    return () => mq.removeEventListener('change', follow);
  }, []);
  return (
    <button className="theme-toggle" role="switch" aria-checked={theme === 'dark'} aria-label={SITE.dark[lang]} title={SITE.dark[lang]} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="sun"><circle cx="12" cy="12" r="5" /><path d="M12 1.500v3M12 19.500v3M1.500 12h3M19.500 12h3M4.600 4.600l2.100 2.100M17.300 17.300l2.100 2.100M4.600 19.400l2.100-2.100M17.300 6.700l2.100-2.100" /></svg>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="moon"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z" /></svg>
    </button>
  );
}
