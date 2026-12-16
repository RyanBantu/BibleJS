'use client';
import { useEffect, useState } from 'react';
import { christmasCount } from '@/lib/site-words';
import { useLanguage } from './Language';

/** "9 days until Christmas", then "Merry Christmas!" from the day itself. */
export function ChristmasCount() {
  const { lang } = useLanguage();
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const day = new Date(now.getFullYear(), 11, 25);
    setDays(now.getMonth() === 11 ? Math.max(0, Math.round((+day - +today) / 864e5)) : 0);
  }, []);
  return <p className="xmas-count">{days === null ? ' ' : christmasCount(lang, days)}</p>;
}

const BULBS = ['#f2b84b', '#d9483b', '#5fae6a', '#6fa8e0', '#f3ead0'];

/** A string of lights hung across the page. */
export function Lights() {
  const swags = 6, w = 1440 / swags;
  const y = (u: number) => 8 + 4 * 34 * u * (1 - u);
  return (
    <svg className="lights" viewBox="0 0 1440 70" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      {Array.from({ length: swags }, (_, s) => (
        <g key={s} transform={`translate(${s * w},0)`}>
          <path d={`M0,8 Q${w / 2},76 ${w},8`} fill="none" stroke="#0c1f1b" strokeWidth="2.5" />
          {[0.1, 0.3, 0.5, 0.7, 0.9].map((u, i) => {
            const c = BULBS[(s * 5 + i) % BULBS.length];
            return (
              <g key={i} transform={`translate(${u * w},${y(u).toFixed(1)})`}>
                <rect x={-3} y={-1} width={6} height={6} rx={1.5} fill="#0c1f1b" />
                <g className="bulb" style={{ animationDelay: `${-((s * 5 + i) % 7) * 0.4}s` }}>
                  <circle cy={12} r={17} fill={c} opacity={0.2} />
                  <ellipse cy={12} rx={5.5} ry={8} fill={c} />
                </g>
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}
