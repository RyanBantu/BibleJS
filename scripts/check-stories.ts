// npm run check — validates every story: length 2.5–3 min, known actors/verbs, no empty scenes.
import { STORIES } from '../stories';
import { buildTimeline, wordCount } from '../lib/engine/timeline';
import { TRANSLATIONS } from '../stories/i18n';
import { LANGS, checkTranslation } from '../lib/engine/i18n';
import { compileScene } from '../lib/engine/compile';

let bad = 0;
const warn = console.warn;
for (const s of STORIES) {
  const tl = buildTimeline(s);
  const words = s.scenes.flatMap((sc) => sc.lines).reduce((a, l) => a + wordCount(l), 0);
  const problems: string[] = [];
  if (tl.duration < 150) problems.push(`too short (${tl.duration.toFixed(0)}s < 150s) — add narration`);
  if (tl.duration > 185) problems.push(`too long (${tl.duration.toFixed(0)}s > 185s) — trim narration`);
  s.scenes.forEach((sc, i) => {
    if (!sc.lines.length) problems.push(`scene ${i} has no lines`);
    const msgs: string[] = [];
    console.warn = (...a: unknown[]) => msgs.push(a.join(' '));
    compileScene(sc, tl.scenes[i].end - tl.scenes[i].start);
    console.warn = warn;
    msgs.forEach((m) => problems.push(`scene ${i}: ${m}`));
  });
  const langs: string[] = ['en'];
  for (const { code } of LANGS) {
    const tr = code === 'en' ? undefined : TRANSLATIONS[s.id]?.[code];
    if (!tr) continue;
    langs.push(code);
    checkTranslation(s, tr).forEach((m) => problems.push(`${code}: ${m}`));
  }
  const ok = problems.length === 0;
  if (!ok) bad++;
  console.log(`${ok ? '✓' : '✗'} ${s.id.padEnd(24)} ${tl.duration.toFixed(0).padStart(4)}s  ${String(words).padStart(4)} words  ${s.scenes.length} scenes  ${langs.join(' ')}`);
  problems.forEach((p) => console.log('    - ' + p));
}
console.log(`\n${STORIES.length} stories, ${bad} with problems`);
process.exit(bad ? 1 : 0);
