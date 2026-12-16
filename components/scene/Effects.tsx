import React from 'react';
import type { FxDef } from '@/lib/engine/compile';
import { rng } from '@/lib/engine/colors';

/** Effects drawn behind the actors. */
export const BACK_FX = new Set(['rays', 'glow', 'rainbow', 'part', 'stars', 'flood']);

const n = (o: Record<string, string>, k: string, d: number) => (o[k] !== undefined ? parseFloat(o[k]) : d);

/**
 * Draw one effect. L = intensity 0..1 (soft edges), p = progress through its window 0..1,
 * t = scene-local seconds.
 */
export function Effect({ f, L, p, t }: { f: FxDef; L: number; p: number; t: number }) {
  const o = f.opts;
  const r = rng(f.name.length * 31 + Math.round(f.t0 * 10));
  switch (f.name) {
    case 'rays': {
      const x = n(o, 'x', 960), y = n(o, 'y', 120), c = o.color ?? '#fff3c4';
      return (
        <g transform={`translate(${x},${y}) rotate(${t * 5})`} opacity={L * n(o, 'a', 0.7)}>
          <circle r={260} fill="url(#glowGrad)" />
          {Array.from({ length: 18 }).map((_, i) => (
            <path key={i} d="M0,0 L-40,-1600 L40,-1600 Z" fill={c} opacity={i % 2 ? 0.25 : 0.45} transform={`rotate(${i * 20})`} />
          ))}
        </g>
      );
    }
    case 'glow':
      return <circle cx={n(o, 'x', 960)} cy={n(o, 'y', 500)} r={n(o, 'r', 300)} fill="url(#glowGrad)" opacity={L} />;
    case 'light':
      return <rect x={-2000} y={-2000} width={6000} height={6000} fill={o.color ?? '#fff8e0'} opacity={L * n(o, 'a', 0.8)} />;
    case 'dark':
      return <rect x={-2000} y={-2000} width={6000} height={6000} fill="#000" opacity={L * n(o, 'a', 0.6)} />;
    case 'rain':
    case 'storm': {
      const heavy = f.name === 'storm' ? 1.6 : n(o, 'n', 1);
      const flash = f.name === 'storm' && Math.sin(t * 1.7) > 0.97 ? 0.5 : 0;
      return (
        <g opacity={L}>
          {f.name === 'storm' && <rect x={-2000} y={-2000} width={6000} height={6000} fill="#101522" opacity={0.35} />}
          {Array.from({ length: Math.round(140 * heavy) }).map((_, i) => {
            const x0 = r() * 2300 - 200;
            const sp = 900 + r() * 500;
            const y = ((r() * 1200 + t * sp) % 1300) - 100;
            const x = x0 - (y * 0.18);
            return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 40} stroke="#cfe0f0" strokeWidth={2} opacity={0.55} />;
          })}
          {flash > 0 && <rect x={-2000} y={-2000} width={6000} height={6000} fill="#fff" opacity={flash} />}
        </g>
      );
    }
    case 'lightning': {
      const on = Math.sin(t * 2.3) > 0.94;
      return on ? (
        <g opacity={L}>
          <rect x={-2000} y={-2000} width={6000} height={6000} fill="#fff" opacity={0.4} />
          <path d={`M${n(o, 'x', 1300)},0 l-60,180 l50,0 l-80,220 l40,0 l-70,200`} stroke="#fffbe0" strokeWidth={8} fill="none" />
        </g>
      ) : null;
    }
    case 'stars':
      return (
        <g opacity={L}>
          {Array.from({ length: n(o, 'n', 260) }).map((_, i) => {
            const tw = 0.5 + 0.5 * Math.sin(t * 3 + i * 2.1);
            return <circle key={i} cx={r() * 1920} cy={r() * 600} r={1 + r() * 2.6} fill="#fff" opacity={0.3 + tw * 0.7} />;
          })}
        </g>
      );
    case 'sparkle':
    case 'hearts': {
      const x = n(o, 'x', 960), y = n(o, 'y', 500), R = n(o, 'r', 160);
      return (
        <g opacity={L}>
          {Array.from({ length: 16 }).map((_, i) => {
            const a = r() * Math.PI * 2;
            const d = r() * R;
            const k = (t * 0.6 + r()) % 1;
            const px = x + Math.cos(a) * d;
            const py = y + Math.sin(a) * d - (f.name === 'hearts' ? k * 160 : 0);
            const s = f.name === 'hearts' ? 1 - k : 0.5 + 0.5 * Math.sin(t * 5 + i);
            return f.name === 'hearts' ? (
              <path key={i} d="M0,6 C-14,-6 -8,-16 0,-8 C8,-16 14,-6 0,6 Z" transform={`translate(${px},${py}) scale(${1.4 * s + 0.3})`} fill="#e0607a" opacity={s} />
            ) : (
              <path key={i} d="M0,-12 L3,-3 L12,0 L3,3 L0,12 L-3,3 L-12,0 L-3,-3 Z" transform={`translate(${px},${py}) scale(${s})`} fill="#fff6c8" />
            );
          })}
        </g>
      );
    }
    case 'rainbow': {
      const x = n(o, 'x', 960), y = n(o, 'y', 760), R = n(o, 'r', 700);
      const cs = ['#e0504a', '#ef9a3a', '#f2d24a', '#6fb04a', '#4a8ad0', '#6a5ab0'];
      return (
        <g opacity={L * 0.75}>
          {cs.map((c, i) => (
            <path key={i} d={`M${x - R + i * 22},${y} A${R - i * 22},${R - i * 22} 0 0 1 ${x + R - i * 22},${y}`} stroke={c} strokeWidth={22} fill="none" />
          ))}
        </g>
      );
    }
    case 'flood': {
      const to = n(o, 'to', 560);
      const k = o.down ? 1 - p : p;
      const lvl = 1100 - (1100 - to) * k;
      let d = `M-400,1400 L-400,${lvl}`;
      for (let x = -400; x <= 2320; x += 30) d += ` L${x},${lvl + Math.sin(x * 0.01 + t * 1.5) * 10}`;
      d += ' L2320,1400 Z';
      return <path d={d} fill="#3c769f" opacity={0.95} />;
    }
    case 'waves': {
      const y0 = n(o, 'y', 820);
      const amp = n(o, 'amp', 40);
      const mk = (yy: number, a: number, ph: number, c: string) => {
        let d = `M-400,1400 L-400,${yy}`;
        for (let x = -400; x <= 2320; x += 30) d += ` L${x},${yy + Math.sin(x * 0.006 + t * 2 + ph) * a}`;
        return <path d={d + ' L2320,1400 Z'} fill={c} />;
      };
      return <g opacity={L}>{mk(y0, amp, 0, '#2f6a92')}{mk(y0 + 90, amp * 0.8, 2, '#24577c')}</g>;
    }
    case 'part': {
      // Red Sea: walls of water open (and close with close=1)
      const k = o.close ? 1 - p : p;
      const gap = 40 + k * n(o, 'w', 420);
      const wall = (x0: number, x1: number, edge: number) => (
        <g>
          <rect x={x0} y={260} width={x1 - x0} height={900} fill="#3c769f" />
          <rect x={edge - 18} y={260} width={36} height={900} fill="#8fc4e0" opacity={0.7} />
        </g>
      );
      return (
        <g>
          {wall(-400, 960 - gap, 960 - gap)}
          {wall(960 + gap, 2320, 960 + gap)}
        </g>
      );
    }
    case 'wind':
      return (
        <g opacity={L * 0.6}>
          {Array.from({ length: 24 }).map((_, i) => {
            const y = r() * 900;
            const x = ((r() * 2400 + t * 900) % 2600) - 300;
            return <path key={i} d={`M${x},${y} q60,-14 120,0 t120,0`} stroke="#fff" strokeWidth={3} fill="none" />;
          })}
        </g>
      );
    case 'dust': {
      const x = n(o, 'x', 960), y = n(o, 'y', 780), w = n(o, 'w', 600);
      return (
        <g opacity={L * 0.85}>
          {Array.from({ length: 14 }).map((_, i) => (
            <circle key={i} cx={x - w / 2 + r() * w} cy={y - r() * 120 - p * 60} r={50 + r() * 70 + p * 40} fill="#d9c49a" />
          ))}
        </g>
      );
    }
    case 'bubbles':
      return (
        <g opacity={L}>
          {Array.from({ length: 30 }).map((_, i) => {
            const x = r() * 1920;
            const y = 1100 - ((r() * 1100 + t * (60 + r() * 60)) % 1200);
            return <circle key={i} cx={x + Math.sin(t + i) * 10} cy={y} r={4 + r() * 10} fill="none" stroke="#cfeaff" strokeWidth={2} opacity={0.6} />;
          })}
        </g>
      );
    case 'fire':
    case 'firefall': {
      const x = n(o, 'x', 960), y = n(o, 'y', 780), w = n(o, 'w', 160);
      const fl = (k: number) => Math.sin(t * 11 + k) * w * 0.1;
      return (
        <g opacity={L}>
          {f.name === 'firefall' && <path d={`M${x - w * 0.4},-100 L${x + w * 0.4},-100 L${x + w * 0.5},${y} L${x - w * 0.5},${y} Z`} fill="#ffb347" opacity={0.85} />}
          <circle cx={x} cy={y - w * 0.5} r={w * 1.8} fill="url(#fireGlow)" />
          <path d={`M${x - w / 2},${y} Q${x - w / 2},${y - w * 0.8 + fl(1)} ${x - w * 0.15},${y - w * 1.2 + fl(2)} Q${x},${y - w * 0.7} ${x + w * 0.1},${y - w * 1.7 + fl(3)} Q${x + w / 2},${y - w + fl(4)} ${x + w / 2},${y} Z`} fill="#ff8c2a" />
          <path d={`M${x - w / 4},${y} Q${x - w / 4},${y - w * 0.5 + fl(5)} ${x},${y - w * 0.95 + fl(6)} Q${x + w / 4},${y - w * 0.5} ${x + w / 4},${y} Z`} fill="#ffd25a" />
        </g>
      );
    }
    case 'frogs': {
      // Frogs hopping across the ground. n = how many, y = top of the ground band, dir = 1 (right) | -1 (left).
      const count = Math.round(n(o, 'n', 22)), y0 = n(o, 'y', 790), dir = n(o, 'dir', 1) < 0 ? -1 : 1;
      return (
        <g opacity={L}>
          {Array.from({ length: count }).map((_, i) => {
            const depth = r(); // 0 = far, 1 = near
            const yy = y0 + depth * 250;
            const s = 0.6 + depth * 0.7;
            const period = 0.9 + r() * 0.7;
            const off = r() * period;
            const hop = ((t + off) % period) / period; // 0..1 through one hop
            const air = hop < 0.45 ? Math.sin((hop / 0.45) * Math.PI) : 0;
            const travel = (Math.floor((t + off) / period) + Math.min(1, hop / 0.45)) * 70 * s;
            const x = ((((r() * 2200 + dir * travel) % 2300) + 2300) % 2300) - 190;
            const green = i % 3 === 0 ? '#5f8f3e' : i % 3 === 1 ? '#6f9f45' : '#4f7f36';
            return (
              <g key={i} transform={`translate(${x},${yy - air * 45 * s}) scale(${s * dir},${s})`}>
                <ellipse cx={0} cy={4 + air * 40} rx={18} ry={4} fill="#000" opacity={0.12 * (1 - air)} />
                {air > 0.05 ? (
                  <path d="M-14,-6 L-30,6 M-10,-4 L-24,10" stroke={green} strokeWidth={5} strokeLinecap="round" />
                ) : (
                  <path d="M-16,0 Q-22,-12 -6,-8 M10,-2 L14,2" stroke={green} strokeWidth={5} strokeLinecap="round" fill="none" />
                )}
                <ellipse cx={0} cy={-8} rx={17} ry={11} fill={green} />
                <circle cx={11} cy={-17} r={6} fill={green} />
                <circle cx={12} cy={-18} r={2.4} fill="#2a1d16" />
                <ellipse cx={2} cy={-4} rx={10} ry={5} fill="#c9d98a" opacity={0.55} />
              </g>
            );
          })}
        </g>
      );
    }
    case 'torches': {
      // A row of flickering torches held up (night marches, Gideon). n, x0..x1, y = flame height, s = size.
      const count = Math.round(n(o, 'n', 7)), x0 = n(o, 'x0', 300), x1 = n(o, 'x1', 1620), y = n(o, 'y', 560), s = n(o, 's', 1);
      return (
        <g opacity={L}>
          {Array.from({ length: count }).map((_, i) => {
            const x = count > 1 ? x0 + ((x1 - x0) * i) / (count - 1) : (x0 + x1) / 2;
            const yy = y + (r() - 0.5) * 50;
            const k = r() * 10;
            const fl = (q: number) => Math.sin(t * 12 + k + q) * 4;
            return (
              <g key={i} transform={`translate(${x},${yy}) scale(${s}) rotate(${Math.sin(t * 1.3 + k) * 4})`}>
                <circle cx={0} cy={-30} r={110} fill="url(#fireGlow)" opacity={0.8} />
                <line x1={0} y1={0} x2={0} y2={130} stroke="#6b4527" strokeWidth={9} strokeLinecap="round" />
                <rect x={-9} y={-4} width={18} height={16} rx={3} fill="#4a3426" />
                <path d={`M-16,0 Q-18,${-30 + fl(1)} -4,${-52 + fl(2)} Q0,-36 6,${-66 + fl(3)} Q18,${-34 + fl(4)} 16,0 Z`} fill="#ff8c2a" />
                <path d={`M-8,0 Q-8,${-20 + fl(5)} 1,${-38 + fl(6)} Q9,-20 8,0 Z`} fill="#ffd25a" />
              </g>
            );
          })}
        </g>
      );
    }
    default:
      return null;
  }
}
