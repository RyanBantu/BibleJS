// Render harness used by scripts/render-stills.mjs (headless Chrome screenshots).
import React from 'react';
import { createRoot } from 'react-dom/client';
import { Stage } from '@/components/scene/Stage';
import { buildTimeline } from '@/lib/engine/timeline';
import { STORIES } from '@/stories';
import { SHEETS } from './sheets';

const root = createRoot(document.getElementById('root')!);
(window as any).show = (id: string, T: number) => {
  const story = STORIES.find((s) => s.id === id) ?? SHEETS.find((s) => s.id === id)!;
  const tl = buildTimeline(story);
  root.render(<Stage story={story} tl={tl} T={T} chrome={true} />);
  return tl;
};
(window as any).timeline = (id: string) => {
  const story = STORIES.find((s) => s.id === id) ?? SHEETS.find((s) => s.id === id)!;
  return buildTimeline(story);
};
(window as any).ids = () => STORIES.map((s) => s.id);
