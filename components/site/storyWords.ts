import type { Story } from '@/lib/engine/types';
import { TRANSLATIONS } from '@/stories/i18n';
import type { Words } from '@/lib/site-words';

/** A story's title, reference or blurb in every language. */
export function storyWords(story: Story, key: 'title' | 'ref' | 'blurb'): Partial<Words> & { en: string } {
  const tr = TRANSLATIONS[story.id];
  return { en: story[key], te: tr?.te?.[key], ta: tr?.ta?.[key], es: tr?.es?.[key], id: tr?.id?.[key] };
}
