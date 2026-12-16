import type { Story, Timeline, LineTiming, SceneTiming } from './types';

/**
 * Timing rules. scripts/generate_audio.py lays out the narration MP3 with exactly
 * these numbers, so the animation and the audio always line up.
 */
export const RULES = {
  intro: 2.5, // title card over the first scene, before the first line
  lead: 0.5, // silence at the start of each scene
  gap: 0.35, // silence between lines
  tail: 0.6, // silence at the end of each scene
  outro: 3.5, // "The End" card
  wps: 2.55, // words per second used to estimate line length (browser voice)
  minLine: 1.6,
};

export function wordCount(text: string) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function estimateLine(text: string, wps: number = RULES.wps) {
  return Math.max(RULES.minLine, wordCount(text) / wps + 0.25);
}

/** Build the story timeline. `durations` (one per line, in order) comes from generated audio if present. */
export function buildTimeline(story: Story, durations?: number[] | null, wps?: number): Timeline {
  const scenes: SceneTiming[] = [];
  const lines: LineTiming[] = [];
  let t = 0;
  let li = 0;
  story.scenes.forEach((sc, si) => {
    const start = t;
    if (si === 0) t += RULES.intro;
    t += RULES.lead;
    sc.lines.forEach((text) => {
      const d = durations && durations[li] != null ? durations[li] : estimateLine(text, wps);
      lines.push({ start: t, end: t + d, text, scene: si, index: li });
      t += d + RULES.gap;
      li++;
    });
    t += RULES.tail - RULES.gap;
    if (si === story.scenes.length - 1) t += RULES.outro;
    scenes.push({ start, end: t, index: si });
  });
  return { duration: t, scenes, lines };
}

export function sceneAt(tl: Timeline, T: number) {
  for (const s of tl.scenes) if (T < s.end) return s;
  return tl.scenes[tl.scenes.length - 1];
}

export function lineAt(tl: Timeline, T: number) {
  for (const l of tl.lines) if (T >= l.start && T < l.end) return l;
  return null;
}
