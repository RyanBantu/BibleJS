'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useTheme } from '../site/Theme';

/**
 * Draws a Three.js scene to fill its parent. Three.js is only downloaded when the scene is near the screen,
 * and drawing stops when it is off screen. `fallback` shows if the device has no WebGL.
 * follow="leave": scroll goes 0..1 as the section scrolls away. follow="cross": 0..1 as it crosses the screen.
 */
export function World3D({ name, follow, fallback }: { name: 'hero' | 'sea'; follow: 'leave' | 'cross'; fallback?: ReactNode }) {
  const { theme } = useTheme();
  const box = useRef<HTMLDivElement>(null);
  const mode = useRef(theme);
  const redraw = useRef<() => void>(() => {});
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');

  useEffect(() => {
    mode.current = theme;
    redraw.current();
  }, [theme]);

  useEffect(() => {
    const el = box.current!;
    let dead = false;
    let stop = () => {};
    const start = async () => {
      const [THREE, kit, world] = await Promise.all([
        import('three'),
        import('./kit'),
        name === 'hero' ? import('./heroWorld').then((m) => m.heroWorld) : import('./seaWorld').then((m) => m.seaWorld),
      ]);
      if (dead) return;
      const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      const w = world();
      renderer.shadowMap.enabled = name === 'hero';
      renderer.shadowMap.type = THREE.PCFShadowMap;
      el.appendChild(renderer.domElement);
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let raf = 0, seen = true, last = 0, t = 8, px = 0, py = 0, m = document.documentElement.dataset.theme === 'light' ? 0 : 1, x = document.documentElement.dataset.theme === 'christmas' ? 1 : 0;
      const size = () => {
        const { clientWidth: W, clientHeight: H } = el;
        if (!W || !H) return;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, W < 700 ? 2 : 1.75));
        renderer.setSize(W, H, false);
        w.camera.aspect = W / H;
        w.resize(W / H);
        w.camera.updateProjectionMatrix();
      };
      const scroll = () => {
        const b = el.getBoundingClientRect();
        const v = follow === 'leave' ? -b.top / b.height : (window.innerHeight - b.top) / (window.innerHeight + b.height);
        return Math.min(1, Math.max(0, v));
      };
      const draw = (dt: number) => {
        const goal = mode.current === 'light' ? 0 : 1;
        const goalX = mode.current === 'christmas' ? 1 : 0;
        const near = (a: number, b: number) => (still ? b : a + Math.sign(b - a) * Math.min(Math.abs(b - a), dt / 1.6));
        // about a second and a half from morning to night
        m = near(m, goal);
        x = near(x, goalX);
        w.update({ t, dt, night: m * m * (3 - 2 * m), xmas: x * x * (3 - 2 * x), scroll: still && follow === 'cross' ? 0.72 : still ? 0 : scroll(), px, py });
        renderer.render(w.scene, w.camera);
      };
      const tick = (now: number) => {
        raf = requestAnimationFrame(tick);
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        t += dt;
        draw(dt);
      };
      const run = () => {
        cancelAnimationFrame(raf);
        if (!seen || document.hidden || still) return;
        last = performance.now();
        raf = requestAnimationFrame(tick);
      };
      const move = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        px = (e.clientX / window.innerWidth) * 2 - 1;
        py = (e.clientY / window.innerHeight) * 2 - 1;
      };
      const ro = new ResizeObserver(() => {
        size();
        draw(0);
      });
      const io = new IntersectionObserver(([e]) => {
        seen = e.isIntersecting;
        run();
      });
      redraw.current = () => still && draw(0);
      size();
      draw(0);
      ro.observe(el);
      io.observe(el);
      window.addEventListener('pointermove', move, { passive: true });
      document.addEventListener('visibilitychange', run);
      run();
      setState('ready');
      stop = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener('pointermove', move);
        document.removeEventListener('visibilitychange', run);
        kit.disposeScene(w.scene);
        renderer.dispose();
        renderer.domElement.remove();
        redraw.current = () => {};
      };
    };
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        start().catch((err) => {
          console.warn('3D scene unavailable', err);
          if (!dead) setState('failed');
        });
      },
      { rootMargin: '600px' },
    );
    near.observe(el);
    return () => {
      dead = true;
      near.disconnect();
      stop();
    };
  }, [name, follow]);

  return (
    <div className={`world ${state}`} aria-hidden="true">
      <div ref={box} className="world-canvas" />
      {state === 'failed' && fallback}
    </div>
  );
}
