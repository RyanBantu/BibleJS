import React from 'react';
import { mix, rng, shade } from '@/lib/engine/colors';

export type SkyPal = { top: string; bot: string; tint: string; ta: number; sun?: [number, number, number, string]; moon?: boolean; stars?: number };

export const SKIES: Record<string, SkyPal> = {
  day: { top: '#5d8fc0', bot: '#d3e3ea', tint: '#ffffff', ta: 0, sun: [1560, 190, 60, '#fff6d8'] },
  morning: { top: '#79a6cf', bot: '#f3dcbc', tint: '#f0c090', ta: 0.06, sun: [420, 330, 70, '#fff0c8'] },
  golden: { top: '#4e4876', bot: '#f2a666', tint: '#e08a50', ta: 0.12, sun: [1420, 560, 110, '#ffd890'] },
  dusk: { top: '#2a2b55', bot: '#c0727a', tint: '#5a2c40', ta: 0.3, stars: 0.3 },
  night: { top: '#0b1230', bot: '#2b3a68', tint: '#0a1238', ta: 0.52, moon: true, stars: 1 },
  storm: { top: '#323947', bot: '#717986', tint: '#1f2633', ta: 0.38 },
  dark: { top: '#06070c', bot: '#1c1c26', tint: '#000000', ta: 0.68 },
  dawn: { top: '#4b5a8f', bot: '#f4b48a', tint: '#e08060', ta: 0.12, sun: [520, 610, 100, '#ffe0a8'] },
  heaven: { top: '#f3dc9c', bot: '#fffaf0', tint: '#fff4d0', ta: 0.08 },
  void: { top: '#000000', bot: '#05050a', tint: '#000000', ta: 0 },
};

export function blendSky(a: string, b: string, m: number): SkyPal & { m: number; A: SkyPal; B: SkyPal } {
  const A = SKIES[a] ?? SKIES.day;
  const B = SKIES[b] ?? SKIES.day;
  return {
    top: mix(A.top, B.top, m),
    bot: mix(A.bot, B.bot, m),
    tint: mix(A.tint, B.tint, m),
    ta: A.ta + (B.ta - A.ta) * m,
    m, A, B,
  };
}

function wave(y0: number, amp: number, freq: number, phase: number, step = 24, x0 = -400, x1 = 2320) {
  let d = `M${x0},1400 L${x0},${y0}`;
  for (let x = x0; x <= x1; x += step) {
    const y = y0 - amp * (0.55 * Math.sin(x * freq + phase) + 0.3 * Math.sin(x * freq * 2.3 + phase * 1.7) + 0.15 * Math.sin(x * freq * 5.1 + phase));
    d += ` L${x},${y.toFixed(1)}`;
  }
  return d + ` L${x1},1400 Z`;
}

const TERRAIN: Record<string, { far: string; mid: string; g1: string; g2: string }> = {
  desert: { far: '#d6bd8f', mid: '#c49d66', g1: '#e4cc9a', g2: '#d6b883' },
  city: { far: '#d6bd8f', mid: '#c49d66', g1: '#e4cc9a', g2: '#d6b883' },
  mountain: { far: '#d6bd8f', mid: '#c49d66', g1: '#e0c694', g2: '#d0b27e' },
  hills: { far: '#a9bb86', mid: '#86a062', g1: '#a3b970', g2: '#8fa85c' },
  garden: { far: '#8fb07a', mid: '#6f9a52', g1: '#8cb460', g2: '#78a250' },
  field: { far: '#a9bb86', mid: '#c2ad62', g1: '#d8bd70', g2: '#c9aa5c' },
  river: { far: '#b5bf8a', mid: '#94a868', g1: '#c9c08a', g2: '#b8ae76' },
  shore: { far: '#7aa6c4', mid: '#5b8fb3', g1: '#e4cf9e', g2: '#d6bd88' },
  sea: { far: '#6f9fc0', mid: '#4d86ad', g1: '#3c769f', g2: '#2b5f86' },
  hill: { far: '#b7a988', mid: '#9c8a68', g1: '#b3a27c', g2: '#a08e6a' },
};

export function Background({ bg, sky, t, uid }: { bg: string; sky: ReturnType<typeof blendSky>; t: number; uid: string }) {
  const interior = ['room', 'palace', 'temple', 'den', 'deep', 'belly', 'void', 'stableint'].includes(bg);
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky.top} />
          <stop offset="0.75" stopColor={sky.bot} />
        </linearGradient>
      </defs>
      {!interior && (
        <>
          <rect x={-1000} y={-1000} width={3920} height={2400} fill={`url(#${uid}sky)`} />
          <Celestial p={sky.A} o={1 - sky.m} t={t} />
          {sky.m > 0 && <Celestial p={sky.B} o={sky.m} t={t} />}
          <Terrain bg={bg} t={t} />
        </>
      )}
      {interior && <Interior bg={bg} t={t} uid={uid} sky={sky} />}
    </g>
  );
}

function Celestial({ p, o, t }: { p: SkyPal; o: number; t: number }) {
  if (o <= 0.001) return null;
  const r = rng(42);
  return (
    <g opacity={o}>
      {p.stars
        ? Array.from({ length: 120 }).map((_, i) => {
            const x = r() * 1920;
            const y = r() * 560;
            const tw = 0.5 + 0.5 * Math.sin(t * 2 + i * 1.7);
            return <circle key={i} cx={x} cy={y} r={1 + r() * 2} fill="#fff" opacity={(p.stars ?? 1) * (0.4 + tw * 0.6)} />;
          })
        : null}
      {p.moon && (
        <g transform="translate(1520,170)">
          <circle r={120} fill="url(#glowGrad)" opacity={0.3} />
          <circle r={46} fill="#f3eedb" />
          <circle cx={18} cy={-10} r={40} fill="#16204a" />
        </g>
      )}
      {p.sun && (
        <g transform={`translate(${p.sun[0]},${p.sun[1]})`}>
          <circle r={p.sun[2] * 3.4} fill="url(#sunGlow)" />
          <circle r={p.sun[2]} fill={p.sun[3]} />
        </g>
      )}
    </g>
  );
}

function Terrain({ bg, t }: { bg: string; t: number }) {
  const P = TERRAIN[bg] ?? TERRAIN.desert;
  const r = rng(bg.length * 97 + 3);
  if (bg === 'sea') {
    return (
      <g>
        <rect x={-1000} y={600} width={3920} height={900} fill={P.g1} />
        <rect x={-1000} y={600} width={3920} height={10} fill={shade(P.far, 0.2)} />
        <path d={wave(820, 14, 0.008, t * 0.8)} fill={P.g2} />
        <path d={wave(960, 18, 0.006, -t * 0.6 + 2)} fill={shade(P.g2, -0.1)} />
        {Array.from({ length: 22 }).map((_, i) => {
          const y = 630 + r() * 400;
          const x = ((r() * 2200 + t * (20 + (y - 600) * 0.05)) % 2200) - 140;
          return <path key={i} d={`M${x},${y} q20,-8 40,0`} stroke="#ffffff" strokeOpacity={0.35} strokeWidth={3} fill="none" />;
        })}
      </g>
    );
  }
  const farY = bg === 'shore' ? 600 : 610;
  return (
    <g>
      {bg === 'mountain' && (
        <g>
          <path d="M380,700 L860,170 Q960,130 1050,190 L1560,700 Z" fill="#9a7a5e" />
          <path d="M1050,190 L1560,700 L1100,700 Z" fill="#84664c" />
        </g>
      )}
      {bg === 'shore' ? (
        <>
          <rect x={-1000} y={600} width={3920} height={200} fill={P.mid} />
          <path d={wave(640, 4, 0.01, t)} fill={shade(P.mid, -0.08)} />
          {Array.from({ length: 10 }).map((_, i) => {
            const x = ((r() * 2200 + t * 14) % 2200) - 140;
            return <path key={i} d={`M${x},${640 + r() * 70} q20,-6 40,0`} stroke="#fff" strokeOpacity={0.35} strokeWidth={3} fill="none" />;
          })}
          <path d={wave(735, 10, 0.004, 1)} fill={P.g1} />
          <path d={wave(905, 10, 0.004, 3)} fill={P.g2} />
        </>
      ) : (
        <>
          <path d={wave(farY, 55, 0.0032, 1.2)} fill={P.far} />
          {bg === 'city' && <CitySkyline />}
          <path d={wave(665, 40, 0.0045, 3.1)} fill={P.mid} />
          <path d={wave(712, 6, 0.003, 0.4)} fill={P.g1} />
          <path d={wave(905, 8, 0.003, 2.4)} fill={P.g2} />
        </>
      )}
      {bg === 'river' && (
        <g>
          <path d={`M-100,742 Q960,${724} 2020,746 L2020,800 Q960,786 -100,806 Z`} fill="#4f8db3" />
          {Array.from({ length: 8 }).map((_, i) => {
            const x = ((i * 260 + t * 30) % 2200) - 140;
            return <path key={i} d={`M${x},${765 + (i % 3) * 10} q20,-6 40,0`} stroke="#fff" strokeOpacity={0.4} strokeWidth={3} fill="none" />;
          })}
        </g>
      )}
      {bg === 'garden' && <GardenDecor t={t} />}
      {/* pebbles / grass dots */}
      {Array.from({ length: 70 }).map((_, i) => {
        const x = r() * 1920;
        const y = 740 + r() * 330;
        const g = bg === 'hills' || bg === 'garden' || bg === 'field';
        return g ? (
          <path key={i} d={`M${x},${y} l4,-12 l4,12`} stroke={shade(P.g2, -0.18)} strokeWidth={3} fill="none" />
        ) : (
          <ellipse key={i} cx={x} cy={y} rx={4 + r() * 6} ry={2 + r() * 2} fill={shade(P.g2, -0.16)} opacity={0.7} />
        );
      })}
    </g>
  );
}

function CitySkyline() {
  const r = rng(77);
  return (
    <g>
      {Array.from({ length: 26 }).map((_, i) => {
        const w = 40 + r() * 70;
        const h = 40 + r() * 110;
        const x = 200 + i * 60 + r() * 20;
        return <rect key={i} x={x} y={650 - h} width={w} height={h + 20} fill={shade('#c8ad84', -r() * 0.14)} />;
      })}
      <circle cx={980} cy={540} r={48} fill="#d4bc94" />
      <rect x={150} y={600} width={1640} height={70} fill="#bea178" />
      {Array.from({ length: 41 }).map((_, i) => (
        <rect key={i} x={150 + i * 40} y={588} width={22} height={16} fill="#bea178" />
      ))}
    </g>
  );
}

function GardenDecor({ t }: { t: number }) {
  const r = rng(5);
  return (
    <g>
      {Array.from({ length: 9 }).map((_, i) => {
        const x = i * 230 + r() * 60;
        const s = 0.5 + r() * 0.25;
        const sway = Math.sin(t + i) * 1.2;
        return (
          <g key={i} transform={`translate(${x},${668}) scale(${s}) rotate(${sway})`}>
            <rect x={-12} y={-150} width={24} height={150} fill="#6b4a2c" />
            <circle cx={-50} cy={-180} r={70} fill="#4f8038" />
            <circle cx={40} cy={-190} r={74} fill="#578a3e" />
            <circle cx={0} cy={-240} r={80} fill="#5f9142" />
            {i % 2 === 0 && [[-40, -200], [30, -230], [10, -180]].map(([fx, fy], k) => <circle key={k} cx={fx} cy={fy} r={10} fill="#d4553a" />)}
          </g>
        );
      })}
      {Array.from({ length: 50 }).map((_, i) => (
        <circle key={i} cx={r() * 1920} cy={740 + r() * 300} r={5} fill={['#e8c547', '#e07a8a', '#f4f4f4', '#c06aa8'][i % 4]} />
      ))}
    </g>
  );
}

function Interior({ bg, t, uid, sky }: { bg: string; t: number; uid: string; sky: ReturnType<typeof blendSky> }) {
  const r = rng(9);
  if (bg === 'void') return <rect x={-1000} y={-1000} width={3920} height={3080} fill={sky.top === '#000000' ? '#020206' : sky.top} />;
  if (bg === 'deep' || bg === 'belly') {
    const top = bg === 'deep' ? '#2a6f92' : '#5a2a34';
    const bot = bg === 'deep' ? '#0a2236' : '#2a0e14';
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}deep`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={top} />
            <stop offset="1" stopColor={bot} />
          </linearGradient>
        </defs>
        <rect x={-1000} y={-1000} width={3920} height={3080} fill={`url(#${uid}deep)`} />
        {bg === 'deep' &&
          [300, 700, 1100, 1500].map((x, i) => (
            <path key={i} d={`M${x},-20 L${x + 120},-20 L${x + 300},1100 L${x + 80},1100 Z`} fill="#bfe6ff" opacity={0.06 + 0.03 * Math.sin(t + i)} />
          ))}
        {bg === 'deep' && <path d={wave(1000, 20, 0.004, 1)} fill="#1a3a3a" />}
        {bg === 'belly' &&
          Array.from({ length: 9 }).map((_, i) => (
            <path key={i} d={`M${i * 240 - 40},-20 Q${i * 240 + 80},540 ${i * 240 - 40},1100`} stroke="#7a3a44" strokeWidth={26} fill="none" opacity={0.6} />
          ))}
        {bg === 'belly' && <path d={wave(900, 20, 0.005, t)} fill="#3a5a4a" opacity={0.8} />}
      </g>
    );
  }
  if (bg === 'den') {
    return (
      <g>
        <rect x={-1000} y={-1000} width={3920} height={3080} fill="#2e2520" />
        <path d="M-100,0 L2020,0 L2020,180 Q1500,320 960,260 Q400,320 -100,180 Z" fill="#241c18" />
        <ellipse cx={960} cy={60} rx={180} ry={60} fill="#cfe0ea" opacity={0.85} />
        <path d="M800,60 L1120,60 L1400,1000 L520,1000 Z" fill="#fff3d0" opacity={0.08} />
        <path d={wave(720, 30, 0.004, 2)} fill="#4a3c30" />
        {Array.from({ length: 40 }).map((_, i) => (
          <ellipse key={i} cx={r() * 1920} cy={760 + r() * 300} rx={5 + r() * 7} ry={3} fill="#3a2e26" />
        ))}
      </g>
    );
  }
  // room / palace / temple / stableint
  const wall = bg === 'palace' ? '#c9a878' : bg === 'temple' ? '#e2d2ae' : bg === 'stableint' ? '#6b4a32' : '#d8c4a0';
  const floor = bg === 'palace' ? '#8a6440' : bg === 'temple' ? '#b8a07a' : bg === 'stableint' ? '#c9a45a' : '#9a7656';
  return (
    <g>
      <rect x={-1000} y={-1000} width={3920} height={1720} fill={wall} />
      {bg === 'room' && (
        <g>
          <rect x={1380} y={220} width={240} height={260} fill={`url(#${uid}sky)`} />
          <rect x={1380} y={220} width={240} height={260} fill="none" stroke="#7a5232" strokeWidth={16} />
          <line x1={1500} y1={220} x2={1500} y2={480} stroke="#7a5232" strokeWidth={10} />
          <rect x={-1000} y={120} width={3920} height={20} fill={shade(wall, -0.18)} />
        </g>
      )}
      {(bg === 'palace' || bg === 'temple') &&
        [180, 560, 1360, 1740].map((x) => (
          <g key={x}>
            <rect x={x - 40} y={-20} width={80} height={740} fill={shade(wall, 0.1)} />
            <rect x={x - 54} y={-20} width={108} height={40} fill={shade(wall, -0.15)} />
            <rect x={x - 54} y={690} width={108} height={30} fill={shade(wall, -0.15)} />
          </g>
        ))}
      {bg === 'palace' && (
        <g>
          <path d="M760,-20 Q790,300 740,700 L860,700 Q830,300 860,-20 Z" fill="#7a2f35" />
          <path d="M1060,-20 Q1090,300 1040,700 L1160,700 Q1130,300 1160,-20 Z" fill="#7a2f35" />
        </g>
      )}
      {bg === 'stableint' &&
        [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <rect key={i} x={i * 240} y={-20} width={16} height={740} fill="#553a26" />)}
      <rect x={-1000} y={700} width={3920} height={400} fill={floor} />
      {bg === 'palace' &&
        Array.from({ length: 24 }).map((_, i) => (
          <rect key={i} x={(i % 12) * 160 + (Math.floor(i / 12) % 2) * 80} y={700 + Math.floor(i / 12) * 120} width={80} height={120} fill={shade(floor, -0.1)} opacity={0.5} />
        ))}
      <rect x={-1000} y={700} width={3920} height={10} fill={shade(floor, -0.2)} />
    </g>
  );
}
