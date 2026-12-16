'use client';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { LANGS, type Lang } from '@/lib/engine/i18n';

const LANG_KEY = 'cartoon-bible-lang';
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'en', setLang: () => {} });

/** The viewer's language for the whole site. Remembered between visits. */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, set] = useState<Lang>('en');
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (LANGS.some((l) => l.code === saved)) set(saved as Lang);
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const setLang = useCallback((l: Lang) => {
    set(l);
    try {
      localStorage.setItem(LANG_KEY, l);
    } catch {}
  }, []);
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export const useLanguage = () => useContext(Ctx);

/** Text that follows the chosen language, falling back to English. */
export function Tr({ w }: { w: Partial<Record<Lang, string>> }) {
  const { lang } = useLanguage();
  return <>{w[lang] ?? w.en}</>;
}
