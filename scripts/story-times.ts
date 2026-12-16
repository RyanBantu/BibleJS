// Prints "id:T" shots at 35% and 80% of every scene, for scripts/render-stills.mjs.
// Usage: npx tsx scripts/story-times.ts creation noahs-ark
import { STORIES } from '../stories';
import { buildTimeline } from '../lib/engine/timeline';

const ids = process.argv.slice(2);
const out: string[] = [];
for (const s of STORIES.filter((s) => !ids.length || ids.includes(s.id))) {
  const tl = buildTimeline(s);
  for (const sc of tl.scenes) {
    for (const f of [0.35, 0.8]) out.push(`${s.id}:${(sc.start + (sc.end - sc.start) * f).toFixed(1)}`);
  }
}
console.log(out.join(' '));
