import Link from 'next/link';
import { notFound } from 'next/navigation';
import { STORIES, getStory } from '@/stories';
import { TRANSLATIONS } from '@/stories/i18n';
import { Player, type NextStory } from '@/components/Player';
import { StoryCard } from '@/components/StoryCard';
import { SITE } from '@/lib/site-words';
import { Tr } from '@/components/site/Language';
import { SiteMenu } from '@/components/site/SiteMenu';
import { storyWords } from '@/components/site/storyWords';
import { Ridge } from '@/components/site/Ridge';
import { Timeline } from '@/components/site/Timeline';
import { SiteFooter } from '@/components/site/SiteFooter';

export function generateStaticParams() {
  return STORIES.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = getStory(id);
  return { title: s ? `${s.title} — Bible JS` : 'Bible JS' };
}

export default async function StoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const story = getStory(id);
  if (!story) notFound();
  const i = STORIES.indexOf(story);
  const prev = STORIES[i - 1];
  // the next three stories, going round to the start after the last one
  const upNext = [1, 2, 3].map((k) => STORIES[(i + k) % STORIES.length]);
  const next: NextStory = { id: upNext[0].id, titles: storyWords(upNext[0], 'title') };
  return (
    <div className="story-page">
      <header className="topbar wrap">
        <Link href="/" className="wordmark">Bible JS</Link>
        <Link href={`/#${story.testament}-testament`} className="all"><Tr w={SITE.all} /></Link>
        <SiteMenu />
      </header>
      <main>
        <Player key={story.id} story={story} translations={TRANSLATIONS[story.id]} next={next} />
        <div className="land sand">
          <div className="wrap">
            <div className="more-head">
              <h2><Tr w={SITE.more} /></h2>
              {prev && <Link href={`/story/${prev.id}/`}><Tr w={SITE.previous} />: <Tr w={storyWords(prev, 'title')} /></Link>}
            </div>
            <div className="grid" data-n="3">{upNext.map((s) => <StoryCard key={s.id} story={s} />)}</div>
          </div>
          <Ridge far="var(--night-far)" near="var(--night)" phase={4.1} />
        </div>
      </main>
      <SiteFooter />
      <Timeline key={story.id} current={story.id} />
    </div>
  );
}
