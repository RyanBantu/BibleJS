'use client';
import Link from 'next/link';
import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react';
import type { Lang } from '@/lib/engine/i18n';
import { SITE, type Words } from '@/lib/site-words';
import { useLanguage } from './Language';

type W = Partial<Record<Lang, string>>;
type Item = { id: string; anchor: string; testament: 'old' | 'new'; name: Words; stories: { id: string; title: W; ref: W }[] };

const ListIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 4v16" /><circle cx="6" cy="5" r="2.2" /><circle cx="6" cy="12" r="2.2" /><circle cx="6" cy="19" r="2.2" /><path d="M12 5h8M12 12h8M12 19h8" />
  </svg>
);

/**
 * Wide screens: a thin rail on the right with one dot for each chapter.
 * Smaller screens: one button in the corner that names the chapter you are in.
 * Both open the same scrollable timeline of every story.
 */
export function TimelineNav({ chapters, current }: { chapters: Item[]; current?: string }) {
  const { lang } = useLanguage();
  const home = !current;
  const [at, setAt] = useState(() => (current ? chapters.findIndex((c) => c.stories.some((s) => s.id === current)) : -1));
  const [fill, setFill] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const here = useRef<HTMLLIElement>(null);

  // on the home page, follow the scroll
  useEffect(() => {
    if (!home) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const line = window.innerHeight * 0.45;
      const tops = chapters.map((c) => document.getElementById(c.anchor)?.getBoundingClientRect().top ?? Infinity);
      let i = -1;
      while (i + 1 < tops.length && tops[i + 1] <= line) i++;
      setAt(i);
      // how far along the rail, sliding between one dot and the next
      const a = tops[i], b = tops[i + 1];
      const part = i >= 0 && b !== undefined ? (line - a) / (b - a) : 0;
      setFill(i < 0 ? 0 : Math.min(1, (i + part) / (chapters.length - 1)));
    };
    const ask = () => {
      raf ||= requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
    };
  }, [home, chapters]);

  const open = () => {
    dialog.current?.showModal();
    here.current?.scrollIntoView({ block: 'center' });
  };
  const close = () => dialog.current?.close();
  const chapterHref = (c: Item) => (home ? `#${c.anchor}` : `/#${c.anchor}`);
  const progress = home ? fill : at / (chapters.length - 1);

  return (
    <div className="timeline" lang={lang}>
      <nav className="rail" aria-label={SITE.timeline[lang]}>
        <button className="rail-open" onClick={open} aria-label={SITE.timeline[lang]} aria-haspopup="dialog"><ListIcon /></button>
        <ol>
          <li className="rail-line" aria-hidden="true"><i style={{ transform: `scaleY(${Math.max(0, progress).toFixed(3)})` }} /></li>
          {chapters.map((c, i) => (
            <li key={c.id}>
              <a href={chapterHref(c)} className={i <= at ? 'past' : ''} aria-current={i === at ? 'true' : undefined}>
                <span>{c.name[lang]}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <button className="timeline-pill" style={{ '--p': `${(Math.max(0, progress) * 100).toFixed(1)}%` } as CSSProperties} onClick={open} aria-haspopup="dialog" aria-label={SITE.timeline[lang]}>
        <ListIcon />
        <span>{at >= 0 ? chapters[at].name[lang] : SITE.timeline[lang]}</span>
      </button>

      <dialog ref={dialog} className="timeline-sheet" aria-label={SITE.timeline[lang]} onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="sheet">
          <header>
            <h2>{SITE.timeline[lang]}</h2>
            <button onClick={close} aria-label={SITE.close[lang]}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
          </header>
          <div className="sheet-scroll">
            <a className="sheet-top" href={home ? '#' : '/'} onClick={close}>{home ? SITE.top[lang] : SITE.all[lang]}</a>
            {chapters.map((c, i) => (
              <Fragment key={c.id}>
                {(i === 0 || chapters[i - 1].testament !== c.testament) && <h3>{SITE[c.testament][lang]}</h3>}
                <section className={i === at ? 'now' : ''}>
                  <h4><a href={chapterHref(c)} onClick={close}>{c.name[lang]}</a></h4>
                  <ol>
                    {c.stories.map((s, k) => (
                      <li key={s.id} ref={s.id === current || (home && i === at && k === 0) ? here : undefined}>
                        <Link href={`/story/${s.id}/`} onClick={close} aria-current={s.id === current ? 'page' : undefined}>
                          {s.title[lang] ?? s.title.en}
                          <small>{s.ref[lang] ?? s.ref.en}</small>
                        </Link>
                      </li>
                    ))}
                  </ol>
                </section>
              </Fragment>
            ))}
          </div>
        </div>
      </dialog>
    </div>
  );
}
