import { chapterAnchor, chapters } from '@/lib/chapters';
import { storyWords } from './storyWords';
import { TimelineNav } from './TimelineNav';

/** The story timeline, from Creation to the empty tomb. `current` is the story being watched, if any. */
export function Timeline({ current }: { current?: string }) {
  const list = chapters().map((c) => ({
    id: c.id,
    anchor: chapterAnchor(c.id),
    testament: c.testament,
    name: c.name!,
    stories: c.stories.map((s) => ({ id: s.id, title: storyWords(s, 'title'), ref: storyWords(s, 'ref') })),
  }));
  return <TimelineNav chapters={list} current={current} />;
}
