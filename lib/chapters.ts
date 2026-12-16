import { STORIES } from '@/stories';
import { CHAPTERS, type Words } from './site-words';

export type Chapter = { id: string; name?: Words; testament: 'old' | 'new'; stories: typeof STORIES };

/** The stories in Bible order, split into the chapters named in site-words.ts. */
export function chapters(which?: 'old' | 'new'): Chapter[] {
  const out: Chapter[] = [];
  for (const s of STORIES) {
    if (which && s.testament !== which) continue;
    if (CHAPTERS[s.id] || !out.length) out.push({ id: s.id, name: CHAPTERS[s.id], testament: s.testament, stories: [] });
    out[out.length - 1].stories.push(s);
  }
  return out;
}

/** Where a chapter sits on the home page. */
export const chapterAnchor = (id: string) => `chapter-${id}`;
