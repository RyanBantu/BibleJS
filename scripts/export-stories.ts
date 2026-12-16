// Writes data/stories.json (narration lines per story and language) for the Python audio generator.
import fs from 'node:fs';
import { STORIES } from '../stories';
import { TRANSLATIONS } from '../stories/i18n';
import { LANGS, checkTranslation, localizeStory } from '../lib/engine/i18n';
import { RULES } from '../lib/engine/timeline';

fs.mkdirSync('data', { recursive: true });
const stories = STORIES.flatMap((s) =>
  LANGS.flatMap(({ code }) => {
    const tr = code === 'en' ? undefined : TRANSLATIONS[s.id]?.[code];
    if (code !== 'en' && (!tr || checkTranslation(s, tr).length)) return [];
    const loc = localizeStory(s, tr);
    return [{ id: s.id, lang: code, title: loc.title, scenes: loc.scenes.map((sc) => sc.lines) }];
  }),
);
fs.writeFileSync('data/stories.json', JSON.stringify({ rules: RULES, stories }, null, 2));
console.log(`Exported ${stories.length} narrations (${STORIES.length} stories) to data/stories.json`);
