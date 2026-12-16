'use client';
import { useEffect, useMemo, useState } from 'react';
import { buildTimeline } from '@/lib/engine/timeline';
import { getStory } from '@/stories';
import { Stage } from '../scene/Stage';

/** Plays one scene of a story, round and round, starting from its cover picture. */
export function LiveScene({ id, from, scene }: { id: string; from: number; scene: number }) {
  const story = getStory(id)!;
  const tl = useMemo(() => buildTimeline(story), [story]);
  const [T, setT] = useState(from);
  useEffect(() => {
    const { start, end } = tl.scenes[scene];
    let raf = 0, last = performance.now(), t = from;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      t += Math.min(0.1, (now - last) / 1000);
      last = now;
      if (t > end - 0.02) t = start;
      setT(t);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [tl, scene, from]);
  return <Stage story={story} tl={tl} T={T} chrome={false} />;
}
