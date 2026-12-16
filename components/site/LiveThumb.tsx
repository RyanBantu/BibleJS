'use client';
import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';

type Live = ComponentType<{ id: string; from: number; scene: number }>;

/** A story picture that starts moving when you point at it. The still picture comes from the server; the rest loads on first use. */
export function LiveThumb({ id, from, scene, children }: { id: string; from: number; scene: number; children: ReactNode }) {
  const [Scene, setScene] = useState<Live | null>(null);
  const on = useRef(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = box.current?.closest('a');
    if (!card) return;
    const start = () => {
      if (on.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      on.current = true;
      import('./LiveScene').then((m) => on.current && setScene(() => m.LiveScene)).catch(() => {});
    };
    const stop = () => {
      on.current = false;
      setScene(null);
    };
    const enter = (e: PointerEvent) => e.pointerType === 'mouse' && start();
    card.addEventListener('pointerenter', enter);
    card.addEventListener('pointerleave', stop);
    card.addEventListener('focus', start);
    card.addEventListener('blur', stop);
    return () => {
      card.removeEventListener('pointerenter', enter);
      card.removeEventListener('pointerleave', stop);
      card.removeEventListener('focus', start);
      card.removeEventListener('blur', stop);
    };
  }, []);

  return (
    <div ref={box} className="thumb" aria-hidden="true">
      {children}
      {Scene && <div className="thumb-live"><Scene id={id} from={from} scene={scene} /></div>}
    </div>
  );
}
