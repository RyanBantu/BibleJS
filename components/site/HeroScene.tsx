'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Story } from '@/lib/engine/types';
import { buildTimeline } from '@/lib/engine/timeline';
import { Stage } from '../scene/Stage';

// A family on the road at sunset, drawn by the same engine as the stories.
// Everyone starts and ends off-screen, so the loop has no visible jump.
const SECONDS = 70;
const SHIFT = 3200;
const road: [id: string, spec: string, offset: number, y: number][] = [
  ['dad', 'man robe=blue sash=gold head=cloth:cream staff=1', 0, 806],
  ['donkey', 'donkey saddle=1', -190, 800],
  ['mum', 'woman robe=rust head=veil:cream', -370, 812],
  ['child', 'child robe=gold', -470, 826],
  ['camel', 'camel saddle=1', -690, 796],
  ['shepherd', 'shepherd robe=olive head=cloth:white', -900, 808],
  ['sheep1', 'sheep s=0.95', -1020, 830],
  ['sheep2', 'sheep s=0.85', -1120, 800],
  ['lamb', 'lamb', -1200, 828],
];
const HERO: Story = {
  id: 'hero', title: '', ref: '', testament: 'old', blurb: '',
  scenes: [{
    bg: 'desert', sky: 'golden', lines: ['.'],
    cast: {
      palm1: 'palm x=1700 y=725 s=0.95', palm2: 'palm x=1810 y=742 s=0.75',
      tent: 'tent x=1560 y=715 s=0.7', bush: 'bush x=130 y=745 s=0.8', bush2: 'bush x=1880 y=765 s=0.6', rock: 'rock x=300 y=735 s=0.45',
      ...Object.fromEntries(road.map(([id, spec, dx, y]) => [id, `${spec} x=${-120 + dx} y=${y} z=5`])),
    },
    do: road.map(([id, , dx]) => `${id} walk 0 1 ${-120 + dx + SHIFT}`).join('\n'),
  }],
};
const START = 35; // the whole family is in view

export function HeroScene() {
  const tl = useMemo(() => buildTimeline(HERO, [SECONDS]), []);
  const [T, setT] = useState(START);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0, last = 0, seen = true, t = START;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last < 32) return; // 30 fps is plenty for a walk
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!seen) return;
      t += dt;
      if (t > tl.duration - 1) t = 1.2; // skip the engine's fade in and out
      setT(t);
    };
    raf = requestAnimationFrame(tick);
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
    if (box.current) io.observe(box.current);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [tl]);

  return (
    <div ref={box} className="hero-scene" aria-hidden="true">
      <Stage story={HERO} tl={tl} T={T} chrome={false} />
    </div>
  );
}
