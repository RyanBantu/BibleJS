'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { LANGS, type Lang } from '@/lib/engine/i18n';
import { SITE } from '@/lib/site-words';
import { ThemeToggle } from './Theme';
import { useLanguage } from './Language';

/** Hamburger menu: language dropdown and the main places on the site. */
export function SiteMenu() {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  const close = () => setOpen(false);
  return (
    <div className="header-tools">
    <ThemeToggle />
    <div className="site-menu" ref={box}>
      <button ref={button} className="burger" aria-expanded={open} aria-controls="site-menu-panel" aria-label={SITE.menu[lang]} onClick={() => setOpen(!open)}>
        <i /><i /><i />
      </button>
      <div id="site-menu-panel" className="menu-panel" hidden={!open}>
        <label htmlFor="site-language">{SITE.language[lang]}</label>
        <div className="select">
          <select id="site-language" value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
            {LANGS.map((l) => <option key={l.code} value={l.code} lang={l.code}>{l.name}</option>)}
          </select>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
        </div>
        <nav>
          <Link href="/" onClick={close}>{SITE.all[lang]}</Link>
          <Link href="/#old-testament" onClick={close}>{SITE.old[lang]}</Link>
          <Link href="/#new-testament" onClick={close}>{SITE.new[lang]}</Link>
        </nav>
      </div>
    </div>
    </div>
  );
}
