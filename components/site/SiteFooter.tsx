import { rng } from '@/lib/engine/colors';
import { SITE } from '@/lib/site-words';
import { Tr } from './Language';
import { Ridge } from './Ridge';

/** Nightfall at the end of the page. */
export function SiteFooter() {
  const r = rng(7);
  const stars = Array.from({ length: 70 }, () => ({ x: r() * 100, y: r(), s: 1 + r() * 2, o: 0.35 + r() * 0.6 }));
  return (
    <footer className="site-footer">
      <div className="stars" aria-hidden="true">
        {stars.map((s, i) => (
          <i key={i} style={{ left: `${s.x.toFixed(2)}%`, top: `${(s.y < 0.4 ? s.y * 45 : 66 + (s.y - 0.4) * 30).toFixed(2)}%`, width: `${s.s.toFixed(1)}px`, height: `${s.s.toFixed(1)}px`, opacity: +s.o.toFixed(2) }} />
        ))}
      </div>
      <p><Tr w={SITE.footer} /></p>
      <Ridge far="#3b3f5e" near="#2c2f4b" phase={1.2} />
    </footer>
  );
}
