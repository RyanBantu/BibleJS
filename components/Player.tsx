'use client';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Story } from '@/lib/engine/types';
import { buildTimeline, lineAt, sceneAt } from '@/lib/engine/timeline';
import { LANGS, langInfo, localizeStory, type Lang, type StoryTranslations } from '@/lib/engine/i18n';
import Link from 'next/link';
import { Stage } from './scene/Stage';
import { SITE } from '@/lib/site-words';
import { useLanguage } from './site/Language';
import { Ridge } from './site/Ridge';

type AudioManifest = { durations: number[]; file: string };
export type NextStory = { id: string; titles: Partial<Record<Lang, string>> };

const ICONS = {
  play: <path d="M8 5.2v13.6L19.2 12z" />,
  pause: <path d="M7 5.5h3.6v13H7zM13.4 5.5H17v13h-3.6z" />,
  again: <path d="M12 5a7 7 0 1 1-6.7 9h2.5A4.7 4.7 0 1 0 12 7.3V10L7 6.2 12 2.4z" />,
  cc: <path fillRule="evenodd" d="M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm1.2 6v2h5v-2zm6.8 0v2h4.8v-2zm-6.8 3.6v2h3v-2zm4.8 0v2h6.8v-2z" />,
  sound: <path d="M4 9.300v5.400h3.500L12 18.800V5.200L7.500 9.300zM14 8.500a4.500 4.500 0 0 1 0 7v-2.300a2.500 2.500 0 0 0 0-2.400zM14 4.800a7.800 7.800 0 0 1 0 14.400v-2.200a5.700 5.700 0 0 0 0-10z" />,
  mute: <path d="M4 9.300v5.400h3.500L12 18.800V5.200L7.500 9.300zM14.400 10l1.400-1.400 2 2 2-2L21.200 10l-2 2 2 2-1.400 1.400-2-2-2 2-1.400-1.400 2-2z" />,
  full: <path d="M4 4h6v2.400H6.400V10H4zM14 4h6v6h-2.400V6.400H14zM4 14h2.400v3.600H10V20H4zM17.600 14H20v6h-6v-2.400h3.600z" />,
  small: <path d="M7.600 4H10v6H4V7.600h3.600zM14 4h2.400v3.600H20V10h-6zM4 14h6v6H7.600v-3.600H4zM14 14h6v2.400h-3.600V20H14z" />,
};
const Icon = ({ name }: { name: keyof typeof ICONS }) => <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[name]}</svg>;

function fmt(s: number) {
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return `${m}:${r.toString().padStart(2, '0')}`;
}

function pickVoice(lang: Lang): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null;
  const vs = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(lang));
  const pref = [/natural/i, /Google UK English Male/i, /Daniel/i, /Google US English/i, /Samantha/i, /Aria/i, /Guy/i];
  for (const re of pref) {
    const v = vs.find((x) => re.test(x.name));
    if (v) return v;
  }
  return vs[0] ?? null;
}

/**
 * Story player.
 * - If /audio/<lang>/<id>.json + .mp3 exist (made by `npm run audio`), the MP3 drives the clock.
 * - Otherwise the browser voice (Web Speech API) reads each line; the clock waits for it.
 */
export function Player({ story: source, translations, next }: { story: Story; translations?: StoryTranslations; next?: NextStory }) {
  const [lang, setLang] = useState<Lang>('en');
  const story = useMemo(() => localizeStory(source, lang === 'en' ? undefined : translations?.[lang]), [source, translations, lang]);
  const langs = LANGS.filter((l) => l.code === 'en' || translations?.[l.code]);
  const [manifest, setManifest] = useState<AudioManifest | null>(null);
  const tl = useMemo(() => buildTimeline(story, manifest?.durations, langInfo(lang).wps), [story, manifest, lang]);
  const [T, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [cc, setCc] = useState(true);
  const [voice, setVoice] = useState(true);
  const [fs, setFs] = useState(false);
  const [idle, setIdle] = useState(false); // full screen only: hide the controls when nobody touches them
  const idleRef = useRef(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const tRef = useRef(0);
  const spokenRef = useRef(-1);
  const speakingRef = useRef(false);
  const resumeRef = useRef(false); // keep playing after a language switch
  const tlRef = useRef(tl);
  const [ready, setReady] = useState(false); // we know whether this language has audio

  // follow the site language (the menu's dropdown or the buttons below the player)
  const { lang: siteLang, setLang: setSiteLang } = useLanguage();
  useEffect(() => {
    switchLang(siteLang === 'en' || translations?.[siteLang] ? siteLang : 'en');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [siteLang, translations]);

  const switchLang = (code: Lang) => {
    if (code === lang) return;
    resumeRef.current = resumeRef.current || playing;
    pause();
    setReady(false);
    setManifest(null);
    setLang(code);
  };

  // when the timing changes (new language or audio found), stay at the same moment of the same scene
  useEffect(() => {
    const old = tlRef.current;
    tlRef.current = tl;
    if (old === tl || tRef.current <= 0) return;
    const a = sceneAt(old, tRef.current);
    const b = tl.scenes[a.index];
    const t = b.start + (Math.min(1, (tRef.current - a.start) / (a.end - a.start))) * (b.end - b.start);
    // start from the top of the line we land in, so no words are missed
    seek(lineAt(tl, t)?.start ?? t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tl]);

  // look for generated narration
  useEffect(() => {
    let dead = false;
    const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
    fetch(`${base}/audio/${lang}/${source.id}.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        // audio made for an older script would drift, so only use it when the line count matches
        const n = source.scenes.reduce((k, sc) => k + sc.lines.length, 0);
        if (!dead && Array.isArray(j?.durations) && j.durations.length === n) setManifest({ durations: j.durations, file: `${base}/audio/${lang}/${source.id}.mp3` });
      })
      .catch(() => {})
      .finally(() => {
        if (!dead) setReady(true);
      });
    return () => {
      dead = true;
    };
  }, [source, lang]);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel();
    speakingRef.current = false;
  };

  // main clock
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (manifest && audioRef.current) {
        tRef.current = audioRef.current.currentTime;
      } else {
        const cur = lineAt(tl, tRef.current);
        let next = tRef.current + dt;
        // hold at the end of a line until the browser voice has finished it
        if (voice && speakingRef.current) {
          const l = tl.lines[spokenRef.current];
          if (l && next > l.end - 0.05) next = Math.max(tRef.current, l.end - 0.05);
        }
        tRef.current = next;
        const now2 = lineAt(tl, tRef.current);
        if (voice && now2 && now2.index !== spokenRef.current && window.speechSynthesis) {
          spokenRef.current = now2.index;
          const u = new SpeechSynthesisUtterance(now2.text.replace(/[“”"]/g, ''));
          const v = pickVoice(lang);
          u.lang = langInfo(lang).locale;
          if (v) u.voice = v;
          u.rate = 0.95;
          u.pitch = 1;
          u.onend = () => (speakingRef.current = false);
          u.onerror = () => (speakingRef.current = false);
          speakingRef.current = true;
          window.speechSynthesis.speak(u);
        }
        void cur;
      }
      if (tRef.current >= tl.duration) {
        tRef.current = tl.duration;
        setPlaying(false);
      }
      setT(tRef.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, tl, manifest, voice, lang]);

  const play = useCallback(() => {
    setStarted(true);
    if (tRef.current >= tl.duration - 0.05) seek(0);
    if (manifest && audioRef.current) {
      audioRef.current.currentTime = tRef.current;
      audioRef.current.play().catch(() => {});
    }
    setPlaying(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [manifest, tl]);

  useEffect(() => {
    if (!ready || !resumeRef.current) return;
    resumeRef.current = false;
    play();
  }, [ready, play]);

  const pause = useCallback(() => {
    setPlaying(false);
    audioRef.current?.pause();
    stopSpeech();
    spokenRef.current = -1;
  }, []);

  const seek = (t: number) => {
    tRef.current = t;
    setT(t);
    stopSpeech();
    const l = lineAt(tl, t);
    spokenRef.current = l ? l.index - 0.5 : -1; // re-speak the line we landed in
    if (audioRef.current) audioRef.current.currentTime = t;
  };

  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = !voice;
    if (!voice) stopSpeech();
  }, [voice]);

  useEffect(() => () => stopSpeech(), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as Element).closest?.('.header-tools, .timeline')) return; // the menu has its own keys
      if (e.code === 'Space') {
        e.preventDefault();
        playing ? pause() : play();
      }
      if (e.code === 'ArrowRight') seek(Math.min(tl.duration, tRef.current + 5));
      if (e.code === 'ArrowLeft') seek(Math.max(0, tRef.current - 5));
      if (e.key === 'c') setCc((x) => !x);
      if (e.key === 'Escape' && !document.fullscreenElement) setFs(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const toggleFs = () => {
    const el = boxRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    else if (fs) setFs(false);
    else if (el.requestFullscreen) {
      el.requestFullscreen()
        // phones that allow it turn the story sideways, where it fits best
        .then(() => (screen.orientation as unknown as { lock?: (o: string) => Promise<void> })?.lock?.('landscape').catch(() => {}))
        .catch(() => setFs(true));
    } else setFs(true); // iPhones cannot put a page element in full screen, so fill the window instead
  };

  // stop the page behind from scrolling while the player fills the window
  useEffect(() => {
    document.documentElement.classList.toggle('player-open', fs);
    return () => document.documentElement.classList.remove('player-open');
  }, [fs]);

  const wake = useCallback(() => {
    setIdle(false);
    window.clearTimeout(idleRef.current);
    idleRef.current = window.setTimeout(() => setIdle(true), 2500);
  }, []);

  // also catches leaving full screen with Esc
  useEffect(() => {
    const onFs = () => {
      setFs(document.fullscreenElement === boxRef.current);
      wake();
    };
    document.addEventListener('fullscreenchange', onFs);
    return () => {
      document.removeEventListener('fullscreenchange', onFs);
      window.clearTimeout(idleRef.current);
    };
  }, [wake]);

  const line = lineAt(tl, T);
  const ended = started && !playing && T >= tl.duration - 0.05;
  const toggle = () => (playing ? pause() : play());

  return (
    <>
    <div className="theatre">
      <div ref={boxRef} className={`player ${fs ? 'fs' : ''} ${fs && idle && playing ? 'idle' : ''}`} onPointerMove={fs ? wake : undefined} onPointerDown={fs ? wake : undefined} onKeyDown={fs ? wake : undefined}>
        <div className="screen">
          <div className="picture" onClick={started && !ended ? toggle : undefined}>
            <Stage story={story} tl={tl} T={ended ? tl.duration - 0.85 : started ? T : Math.max(T, 1.6)} theEnd={langInfo(lang).theEnd} />
          </div>
          {manifest && <audio ref={audioRef} src={manifest.file} preload="auto" onEnded={() => setPlaying(false)} />}
          {cc && line && started && <div className="subtitle" lang={lang}>{line.text}</div>}
          {!started && (
            <button className="bigplay" onClick={play} aria-label="Play story">
              <span><Icon name="play" /></span>
            </button>
          )}
          {ended && (
            <div className="endcard" lang={lang}>
              <button className="btn quiet" onClick={play}><Icon name="again" />{SITE.again[lang]}</button>
              {next && (
                <Link className="btn" href={`/story/${next.id}/`}>
                  <Icon name="play" />
                  <span><small>{SITE.next[lang]}</small>{next.titles[lang] ?? next.titles.en}</span>
                </Link>
              )}
            </div>
          )}
        </div>
        <div className="controls">
          <button className="playbtn" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>
            <Icon name={playing ? 'pause' : 'play'} />
          </button>
          <input type="range" min={0} max={tl.duration} step={0.1} value={T} style={{ '--p': `${(T / tl.duration) * 100}%` } as React.CSSProperties} onChange={(e) => seek(parseFloat(e.target.value))} aria-label="Seek" aria-valuetext={`${fmt(T)} of ${fmt(tl.duration)}`} />
          <span className="time">
            {fmt(T)} / {fmt(tl.duration)}
          </span>
          <button aria-pressed={cc} onClick={() => setCc(!cc)} aria-label="Subtitles" title="Subtitles"><Icon name="cc" /></button>
          <button aria-pressed={voice} onClick={() => setVoice(!voice)} aria-label="Narration" title="Narration"><Icon name={voice ? 'sound' : 'mute'} /></button>
          <button className="fsbtn" onClick={toggleFs} aria-label={fs ? 'Leave full screen' : 'Full screen'} title={fs ? 'Leave full screen' : 'Full screen'}><Icon name={fs ? 'small' : 'full'} /></button>
        </div>
      </div>
      <Ridge far="var(--sand-far)" near="var(--sand)" phase={0.4} />
    </div>
    <div className="land sand about">
      <div className="wrap">
        <div className="about-text" lang={lang}>
          <h1>{story.title}</h1>
          <p className="ref">{story.ref}</p>
          <p>{story.blurb}</p>
        </div>
        {langs.length > 1 && (
          <div className="langs" role="group" aria-labelledby="lang-label">
            <h2 id="lang-label">{SITE.language[lang]}</h2>
            <div>
              {langs.map((l) => (
                <button key={l.code} lang={l.code} aria-pressed={l.code === lang} onClick={() => setSiteLang(l.code)}>
                  {l.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
    </>
  );
}
