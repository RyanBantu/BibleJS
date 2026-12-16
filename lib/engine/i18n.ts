import type { Story } from './types';

/** Languages offered in the player. Audio lives in public/audio/<code>/. `wps` paces the story when there is no audio. */
export const LANGS = [
  { code: 'en', name: 'English', locale: 'en-GB', theEnd: 'The End', wps: 2.55 },
  { code: 'te', name: 'తెలుగు', locale: 'te-IN', theEnd: 'సమాప్తం', wps: 1.7 },
  { code: 'ta', name: 'தமிழ்', locale: 'ta-IN', theEnd: 'முற்றும்', wps: 1.6 },
  { code: 'es', name: 'Español', locale: 'es-MX', theEnd: 'Fin', wps: 2.6 },
  { code: 'id', name: 'Bahasa Indonesia', locale: 'id-ID', theEnd: 'Tamat', wps: 2.2 },
] as const;

export type Lang = (typeof LANGS)[number]['code'];

export type Translation = {
  title: string;
  ref: string;
  blurb: string;
  /** One array per scene, one string per narration line: same shape as the story's `scenes[].lines`. */
  lines: string[][];
  /** On-screen words (`label` commands and `sign text=`): English -> translated. */
  labels?: Record<string, string>;
};
export type StoryTranslations = Partial<Record<Exclude<Lang, 'en'>, Translation>>;

export const langInfo = (code: Lang) => LANGS.find((l) => l.code === code)!;

const under = (s: string) => s.replace(/ /g, '_');

/** English on-screen words used by a story. */
export function storyLabels(story: Story): string[] {
  const out = new Set<string>();
  for (const sc of story.scenes) {
    for (const m of (sc.do ?? '').matchAll(/^\s*\S+ label \S+ \S+ (.+?)\s*$/gm)) out.add(m[1].replace(/_/g, ' '));
    for (const c of Object.values(sc.cast ?? {})) for (const m of c.matchAll(/(?:^|\s)text=(\S+)/g)) out.add(m[1].replace(/_/g, ' '));
  }
  return [...out];
}

/** The same story with its words swapped. Art and stage directions stay as they are. */
export function localizeStory(story: Story, tr?: Translation): Story {
  if (!tr) return story;
  const word = (w: string) => under(tr.labels?.[w.replace(/_/g, ' ')] ?? w);
  return {
    ...story,
    title: tr.title,
    ref: tr.ref,
    blurb: tr.blurb,
    scenes: story.scenes.map((sc, i) => ({
      ...sc,
      lines: tr.lines[i],
      do: sc.do?.replace(/^(\s*\S+ label \S+ \S+ )(.+?)\s*$/gm, (_, a: string, w: string) => a + word(w)),
      cast: sc.cast && Object.fromEntries(Object.entries(sc.cast).map(([k, v]) => [k, v.replace(/((?:^|\s)text=)(\S+)/g, (_, a: string, w: string) => a + word(w))])),
    })),
  };
}

/** Problems with a translation, for `npm run check`. */
export function checkTranslation(story: Story, tr: Translation): string[] {
  const p: string[] = [];
  if (tr.lines.length !== story.scenes.length) p.push(`${tr.lines.length} scenes, expected ${story.scenes.length}`);
  story.scenes.forEach((sc, i) => {
    const n = tr.lines[i]?.length ?? 0;
    if (n !== sc.lines.length) p.push(`scene ${i} has ${n} lines, expected ${sc.lines.length}`);
  });
  for (const w of storyLabels(story)) if (!tr.labels?.[w]) p.push(`label "${w}" is not translated`);
  return p;
}
