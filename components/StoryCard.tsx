import Link from 'next/link';
import type { Story } from '@/lib/engine/types';
import { buildTimeline } from '@/lib/engine/timeline';
import { LiveThumb } from './site/LiveThumb';
import { Tr } from './site/Language';
import { storyWords } from './site/storyWords';
import { Stage } from './scene/Stage';

export function StoryCard({ story }: { story: Story }) {
  const tl = buildTimeline(story);
  const [si, frac] = story.cover ?? [Math.min(1, story.scenes.length - 1), 0.5];
  const sc = tl.scenes[Math.min(si, tl.scenes.length - 1)];
  const T = sc.start + (sc.end - sc.start) * frac;
  return (
    <Link href={`/story/${story.id}/`} className="card">
      <LiveThumb id={story.id} from={T} scene={sc.index}>
        <Stage story={story} tl={tl} T={T} chrome={false} />
      </LiveThumb>
      <h3><Tr w={storyWords(story, 'title')} /></h3>
      <p className="ref"><Tr w={storyWords(story, 'ref')} /></p>
      <p className="blurb"><Tr w={storyWords(story, 'blurb')} /></p>
    </Link>
  );
}
