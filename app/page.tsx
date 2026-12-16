import Link from 'next/link';
import { STORIES } from '@/stories';
import { StoryCard } from '@/components/StoryCard';
import { CHAPTERS, SITE, type Words } from '@/lib/site-words';
import { Tr } from '@/components/site/Language';
import { SiteMenu } from '@/components/site/SiteMenu';
import { HeroScene } from '@/components/site/HeroScene';
import { Ridge } from '@/components/site/Ridge';
import { SiteFooter } from '@/components/site/SiteFooter';
import { ChristmasCount, Lights } from '@/components/site/Christmas';
import { World3D } from '@/components/three/World3D';

type Chapter = { id: string; name?: Words; stories: typeof STORIES };

function chapters(which: 'old' | 'new') {
  const out: Chapter[] = [];
  for (const s of STORIES.filter((x) => x.testament === which)) {
    if (CHAPTERS[s.id] || !out.length) out.push({ id: s.id, name: CHAPTERS[s.id], stories: [] });
    out[out.length - 1].stories.push(s);
  }
  return out;
}

const Chapters = ({ list }: { list: Chapter[] }) =>
  list.map((c) => (
    <section key={c.id} className="chapter">
      {c.name && <h3 className="chapter-name"><Tr w={c.name} /></h3>}
      <div className="grid" data-n={c.stories.length}>
        {c.stories.map((s) => <StoryCard key={s.id} story={s} />)}
      </div>
    </section>
  ));

const PlayIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>;

export default function Home() {
  const old = chapters('old');
  // the Red Sea opens right after the chapter that tells its story
  const christmas = STORIES.filter((s) => s.id === 'birth-of-jesus' || s.id === 'wise-men');
  const cut = old.findIndex((c) => c.stories.some((s) => s.id === 'red-sea')) + 1;
  return (
    <>
      <header className="hero">
        <World3D name="hero" follow="leave" fallback={<HeroScene />} />
        <div className="wrap hero-menu"><span className="wordmark">Bible JS</span><SiteMenu /></div>
        <div className="wrap hero-text">
          <h1><Tr w={SITE.headline} /></h1>
          <p><Tr w={SITE.tagline} /></p>
          <div className="hero-links">
            <Link href="/story/birth-of-jesus/" className="btn xmas-only"><PlayIcon /><Tr w={SITE.watchChristmas} /></Link>
            <Link href={`/story/${STORIES[0].id}/`} className="btn not-xmas"><PlayIcon /><Tr w={SITE.start} /></Link>
            <a href="#new-testament" className="btn quiet"><Tr w={SITE.new} /></a>
          </div>
        </div>
        <Ridge far="var(--sand-far)" near="var(--sand)" phase={0.4} />
      </header>
      <main>
        {/* shown only in Christmas mode */}
        <section className="land sand xmas-only first-christmas">
          <Lights />
          <div className="wrap">
            <h2><Tr w={SITE.firstChristmas} /></h2>
            <ChristmasCount />
            <div className="grid" data-n="2">{christmas.map((s) => <StoryCard key={s.id} story={s} />)}</div>
          </div>
        </section>
        <div className="land sand" id="old-testament">
          <div className="wrap">
            <h2><Tr w={SITE.old} /></h2>
            <Chapters list={old.slice(0, cut)} />
          </div>
        </div>
        <section className="crossing">
          <World3D name="sea" follow="cross" />
          <Ridge far="var(--sand-far)" near="var(--sand)" phase={5.2} flip />
          <div className="wrap crossing-text">
            <h2><Tr w={SITE.crossing} /></h2>
            <Link href="/story/red-sea/" className="btn"><PlayIcon /><Tr w={SITE.watch} /></Link>
          </div>
          <Ridge far="var(--sand-far)" near="var(--sand)" phase={1.7} />
        </section>
        <div className="land sand">
          <div className="wrap">
            <Chapters list={old.slice(cut)} />
          </div>
          <Ridge far="var(--green-far)" near="var(--green)" phase={2.6} />
        </div>
        <div className="land green" id="new-testament">
          <div className="wrap">
            <h2><Tr w={SITE.new} /></h2>
            <Chapters list={chapters('new')} />
          </div>
          <Ridge far="var(--night-far)" near="var(--night)" phase={4.1} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
