import React from 'react';
import type { ActorFrame } from '@/lib/engine/compile';
import { col, shade } from '@/lib/engine/colors';

function legs(xs: number[], top: number, len: number, phase: number, walking: boolean, color: string, w = 9) {
  return xs.map((x, i) => {
    const sw = walking ? Math.sin(phase + (i % 2 ? Math.PI : 0)) * 12 : 0;
    return <line key={i} x1={x} y1={top} x2={x + sw} y2={top + len} stroke={color} strokeWidth={w} strokeLinecap="round" />;
  });
}

export function Animal({ f, t }: { f: ActorFrame; t: number }) {
  const { v, opts } = f;
  const tr = `translate(${v.x},${v.y}) scale(${v.s * f.flip},${v.s}) rotate(${v.rot})`;
  const W = f.walking;
  const ph = f.phase * 1.3;
  const bob = W ? -Math.abs(Math.sin(ph)) * 3 : 0;
  let body: React.ReactNode = null;
  switch (f.kind) {
    case 'sheep':
    case 'lamb':
    case 'goat': {
      const wool = col(opts.color, f.kind === 'goat' ? '#8a6a4a' : '#f1ece0');
      const s = f.kind === 'lamb' ? 0.7 : 1;
      body = (
        <g transform={`scale(${s})`}>
          {legs([-22, -10, 14, 26], -38, 36, ph, W, '#3a302a', 7)}
          <g transform={`translate(0,${bob})`}>
            {[[-24, -58, 20], [-6, -66, 22], [14, -62, 21], [0, -50, 24], [-18, -46, 18], [22, -48, 18]].map(([x, y, r], i) => (
              <circle key={i} cx={x} cy={y} r={r} fill={wool} />
            ))}
            <ellipse cx={42} cy={-66} rx={13} ry={17} fill="#3a302a" transform="rotate(25,42,-66)" />
            <ellipse cx={34} cy={-76} rx={9} ry={5} fill="#3a302a" transform="rotate(-20,34,-76)" />
            <circle cx={47} cy={-70} r={2.4} fill="#eee" />
          </g>
        </g>
      );
      break;
    }
    case 'donkey':
    case 'horse': {
      const c = col(opts.color, f.kind === 'horse' ? '#7a4f32' : '#8d8178');
      body = (
        <g>
          {legs([-48, -34, 40, 54], -92, 88, ph, W, shade(c, -0.3), 10)}
          <g transform={`translate(0,${bob})`}>
            <path d="M-72,-104 Q-96,-80 -92,-50" stroke={shade(c, -0.2)} strokeWidth={6} fill="none" />
            <ellipse cx={0} cy={-112} rx={78} ry={34} fill={c} />
            <path d="M52,-128 L92,-190 L118,-176 L76,-108 Z" fill={c} />
            <ellipse cx={118} cy={-182} rx={30} ry={18} fill={c} transform="rotate(30,118,-182)" />
            <circle cx={140} cy={-168} r={8} fill={shade(c, -0.45)} />
            {f.kind === 'donkey' ? (
              <>
                <ellipse cx={96} cy={-232} rx={8} ry={34} fill={c} transform="rotate(-8,96,-232)" />
                <ellipse cx={110} cy={-228} rx={8} ry={32} fill={shade(c, -0.15)} transform="rotate(14,110,-228)" />
              </>
            ) : (
              <path d="M70,-170 Q60,-140 66,-112" stroke="#3a2618" strokeWidth={14} fill="none" />
            )}
            <circle cx={112} cy={-190} r={3} fill="#222" />
            {opts.saddle && (
              <g>
                <rect x={-34} y={-150} width={62} height={42} rx={10} fill={col(opts.saddle === '1' ? 'maroon' : opts.saddle, '#7a2f35')} />
                <rect x={-34} y={-116} width={62} height={6} fill="#d0a043" />
              </g>
            )}
          </g>
        </g>
      );
      break;
    }
    case 'camel': {
      const c = col(opts.color, '#c4955c');
      body = (
        <g>
          {legs([-50, -36, 40, 54], -110, 106, ph, W, shade(c, -0.25), 11)}
          <g transform={`translate(0,${bob})`}>
            <path d="M-80,-110 Q-70,-150 -30,-150 Q-10,-210 20,-150 Q50,-150 70,-120 L70,-100 L-80,-100 Z" fill={c} />
            <path d="M62,-120 Q100,-150 104,-210 L124,-212 Q124,-140 78,-102 Z" fill={c} />
            <ellipse cx={130} cy={-212} rx={26} ry={14} fill={c} />
            <circle cx={136} cy={-218} r={3} fill="#222" />
            {opts.saddle && <rect x={-50} y={-170} width={70} height={30} rx={8} fill={col(opts.saddle === '1' ? 'red' : opts.saddle, '#a9452f')} />}
          </g>
        </g>
      );
      break;
    }
    case 'lion': {
      const c = col(opts.color, '#d09a4a');
      const mouth = v.open ?? 0;
      body = (
        <g>
          {legs([-44, -30, 34, 48], -66, 62, ph, W, shade(c, -0.15), 14)}
          <g transform={`translate(0,${bob})`}>
            <path d="M-70,-80 Q-110,-90 -112,-60" stroke={c} strokeWidth={7} fill="none" />
            <circle cx={-114} cy={-58} r={9} fill="#7a4a22" />
            <ellipse cx={0} cy={-82} rx={72} ry={30} fill={c} />
            <circle cx={64} cy={-112} r={46} fill="#9a5a24" />
            <ellipse cx={78} cy={-108} rx={28} ry={30} fill={c} />
            <circle cx={88} cy={-118} r={3.5} fill="#2a1d16" />
            <ellipse cx={104} cy={-98} rx={8} ry={6} fill="#5a3018" />
            {mouth > 0.05 && <ellipse cx={96} cy={-86} rx={10} ry={8 * mouth} fill="#5a1e18" />}
          </g>
        </g>
      );
      break;
    }
    case 'ox': {
      const c = col(opts.color, '#7a5236');
      body = (
        <g>
          {legs([-50, -34, 36, 52], -78, 74, ph, W, shade(c, -0.3), 13)}
          <rect x={-78} y={-140} width={150} height={70} rx={30} fill={c} />
          <rect x={58} y={-150} width={50} height={50} rx={16} fill={c} />
          <path d="M66,-150 Q56,-176 74,-180 M100,-150 Q112,-176 96,-180" stroke="#efe2c4" strokeWidth={7} fill="none" />
          <circle cx={92} cy={-132} r={3} fill="#222" />
        </g>
      );
      break;
    }
    case 'pig': {
      const c = col(opts.color, '#e2a6a0');
      body = (
        <g>
          {legs([-26, -12, 16, 28], -34, 32, ph, W, shade(c, -0.2), 9)}
          <ellipse cx={0} cy={-52} rx={44} ry={28} fill={c} />
          <circle cx={42} cy={-58} r={20} fill={c} />
          <ellipse cx={60} cy={-56} rx={8} ry={10} fill={shade(c, -0.15)} />
          <path d="M34,-76 L42,-92 L48,-74 Z" fill={shade(c, -0.1)} />
          <circle cx={46} cy={-64} r={2.5} fill="#222" />
          <path d="M-44,-56 q-12,-6 -8,-16" stroke={c} strokeWidth={4} fill="none" />
        </g>
      );
      break;
    }
    case 'elephant': {
      const c = col(opts.color, '#8f8f94');
      body = (
        <g>
          {legs([-60, -36, 40, 64], -110, 106, ph, W, shade(c, -0.1), 26)}
          <ellipse cx={0} cy={-150} rx={100} ry={70} fill={c} />
          <circle cx={96} cy={-170} r={48} fill={c} />
          <path d="M130,-160 Q150,-90 128,-50" stroke={c} strokeWidth={22} fill="none" strokeLinecap="round" />
          <ellipse cx={70} cy={-160} rx={34} ry={44} fill={shade(c, -0.12)} />
          <circle cx={112} cy={-180} r={4} fill="#222" />
        </g>
      );
      break;
    }
    case 'giraffe': {
      const c = col(opts.color, '#e0b45a');
      body = (
        <g>
          {legs([-36, -22, 26, 40], -130, 126, ph, W, c, 10)}
          <ellipse cx={0} cy={-150} rx={60} ry={34} fill={c} />
          <path d="M34,-166 L84,-330 L104,-322 L60,-150 Z" fill={c} />
          <ellipse cx={104} cy={-332} rx={26} ry={13} fill={c} />
          {[[-20, -156], [10, -160], [-4, -140], [60, -220], [74, -280]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={8} fill="#a0662c" />
          ))}
        </g>
      );
      break;
    }
    case 'rabbit':
      body = (
        <g>
          <ellipse cx={0} cy={-22} rx={24} ry={18} fill="#c8b8a0" />
          <circle cx={22} cy={-34} r={12} fill="#c8b8a0" />
          <ellipse cx={20} cy={-58} rx={5} ry={18} fill="#c8b8a0" />
        </g>
      );
      break;
    case 'dove':
    case 'bird':
    case 'raven': {
      const c = col(opts.color, f.kind === 'raven' ? '#2b2833' : f.kind === 'dove' ? '#fbf8f0' : '#6f8fb0');
      const flap = Math.sin(t * 14 + v.x) * 30;
      body = (
        <g>
          {v.glow > 0.01 && <circle r={80} fill="url(#glowGrad)" opacity={v.glow} />}
          <ellipse cx={0} cy={0} rx={30} ry={13} fill={c} />
          <circle cx={26} cy={-8} r={10} fill={c} />
          <path d="M34,-8 L46,-4 L34,-1 Z" fill="#e0a040" />
          <path d="M-28,0 L-46,-10 L-44,8 Z" fill={c} />
          <path d={`M-6,-4 Q-20,${-40 - flap} 10,${-46 - flap} Q14,-20 8,-4 Z`} fill={shade(c, -0.12)} />
          {opts.item === 'leaf' && <ellipse cx={44} cy={-2} rx={10} ry={5} fill="#5f9f3e" />}
        </g>
      );
      break;
    }
    case 'fish': {
      const c = col(opts.color, '#e08a3a');
      const w = Math.sin(t * 6 + v.x) * 10;
      body = (
        <g>
          <ellipse cx={0} cy={0} rx={34} ry={16} fill={c} />
          <path d={`M-28,0 L-54,${-16 + w} L-54,${16 + w} Z`} fill={shade(c, -0.15)} />
          <circle cx={20} cy={-4} r={3} fill="#222" />
        </g>
      );
      break;
    }
    case 'bigfish':
    case 'whale': {
      const c = col(opts.color, '#3d6f8e');
      const open = v.open ?? 0;
      const sw = Math.sin(t * 2) * 8;
      body = (
        <g>
          <path d={`M-260,-10 L-360,${-90 + sw} L-340,0 L-360,${80 + sw} Z`} fill={shade(c, -0.15)} />
          <path d={`M-280,0 Q-200,-160 40,-150 Q200,-140 250,${-30 - open * 40} L120,-10 L250,${10 + open * 50} Q200,120 20,120 Q-200,120 -280,0 Z`} fill={c} />
          <path d="M-200,40 Q0,110 200,60 Q60,90 -200,40 Z" fill={shade(c, 0.35)} />
          <circle cx={150} cy={-80} r={12} fill="#f2f2f2" />
          <circle cx={154} cy={-80} r={6} fill="#1a1a1a" />
          <path d="M-20,-150 Q20,-210 60,-148 Z" fill={shade(c, -0.15)} />
        </g>
      );
      break;
    }
    case 'snake': {
      const c = col(opts.color, '#5b8a3a');
      const w = (k: number) => Math.sin(t * 3 + k) * 10;
      body = (
        <g>
          <path
            d={`M-90,-10 Q-60,${-40 + w(0)} -30,-10 Q0,${20 + w(1)} 30,-10 Q50,${-40 + w(2)} 70,-40`}
            stroke={c}
            strokeWidth={16}
            fill="none"
            strokeLinecap="round"
          />
          <ellipse cx={78} cy={-46} rx={18} ry={12} fill={c} />
          <circle cx={84} cy={-50} r={3} fill="#f6d24a" />
          <path d="M94,-44 l14,2 l-6,4 l6,4 l-14,-2" stroke="#b8332c" strokeWidth={2} fill="none" />
        </g>
      );
      break;
    }
  }
  return (
    <g transform={tr} opacity={v.o}>
      {body}
    </g>
  );
}
