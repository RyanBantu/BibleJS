import React from 'react';
import type { ActorFrame } from '@/lib/engine/compile';
import { col, shade, rng } from '@/lib/engine/colors';

const WOOD = '#8a5d38';
const WOOD_D = '#6b4527';
const STONE = '#b9a58a';
const BRICK = '#c9a87a';

/** Small items carried in a person's front hand (opts.item). */
export function HeldItem({ item, x, y, t }: { item: string; x: number; y: number; t: number }) {
  const g = (c: React.ReactNode) => <g transform={`translate(${x},${y})`}>{c}</g>;
  switch (item) {
    case 'staff':
      return g(<g stroke="#6e4e30" strokeWidth={7} strokeLinecap="round" fill="none"><line x1={0} y1={-120} x2={0} y2={90} /><path d="M0,-120 q0,-24 16,-24 q14,0 12,16" /></g>);
    case 'rod':
      return g(<line x1={0} y1={-130} x2={0} y2={80} stroke="#6e4e30" strokeWidth={8} strokeLinecap="round" />);
    case 'basket':
      return g(<g><path d="M-26,-6 L26,-6 L20,22 L-20,22 Z" fill="#b0834a" /><ellipse cx={0} cy={-8} rx={24} ry={8} fill="#d9b070" /></g>);
    case 'bread':
      return g(<ellipse cx={4} cy={-4} rx={18} ry={11} fill="#d59a52" />);
    case 'fish':
      return g(<g><ellipse cx={6} cy={0} rx={18} ry={8} fill="#a9b8c0" /><path d="M-10,0 l-12,-8 l0,16 Z" fill="#8a9aa4" /></g>);
    case 'cup':
      return g(<path d="M-10,-22 L10,-22 L6,-4 L2,-2 L2,8 L8,12 L-8,12 L-2,8 L-2,-2 L-6,-4 Z" fill="#c9a043" />);
    case 'scroll':
      return g(<g><rect x={-6} y={-24} width={30} height={40} fill="#efe2c4" /><rect x={-10} y={-28} width={8} height={48} rx={4} fill="#8a5d38" /><rect x={22} y={-28} width={8} height={48} rx={4} fill="#8a5d38" /></g>);
    case 'stone':
      return g(<circle cx={4} cy={0} r={8} fill="#8b8a86" />);
    case 'sling':
      return g(<g><path d={`M0,0 Q${-20 + Math.sin(t * 14) * 20},${-40} ${-6 + Math.cos(t * 14) * 30},${-60 + Math.sin(t * 14) * 20}`} stroke="#6e4e30" strokeWidth={3} fill="none" /></g>);
    case 'jar':
      return g(<path d="M-12,-30 L12,-30 L10,-24 Q24,-10 16,14 L-16,14 Q-24,-10 -10,-24 Z" fill="#b5653a" />);
    case 'lamp':
      return g(<g><ellipse cx={4} cy={-2} rx={18} ry={8} fill="#b5653a" /><path d={`M18,-6 q6,-${12 + Math.sin(t * 20) * 3} 2,-18 q-4,8 -2,18`} fill="#ffcc55" /></g>);
    case 'tablets':
      return g(<Tablets s={0.6} dy={20} />);
    case 'coin':
    case 'coins':
      return g(<g><circle cx={4} cy={-6} r={8} fill="#e0b440" /><circle cx={10} cy={2} r={8} fill="#d0a033" /></g>);
    case 'lamb':
      return g(<g transform="translate(-10,30) scale(0.55)"><circle cx={-10} cy={-60} r={26} fill="#f1ece0" /><circle cx={14} cy={-62} r={24} fill="#f1ece0" /><ellipse cx={42} cy={-66} rx={12} ry={15} fill="#3a302a" /></g>);
    case 'baby':
      return g(<g transform="translate(-6,8)"><ellipse cx={0} cy={0} rx={30} ry={14} fill="#f3ead6" /><circle cx={26} cy={-6} r={12} fill="#d8a57c" /></g>);
    case 'coat':
      return g(<path d="M-20,-30 L20,-30 L30,40 L-30,40 Z" fill="url(#coatStripes)" />);
    case 'palm':
      return g(<g><line x1={0} y1={10} x2={18} y2={-90} stroke="#5f8f3e" strokeWidth={4} />{[-70, -50, -30].map((yy, i) => (<g key={i}><path d={`M${14 - i * 2},${yy} q-26,6 -34,24`} stroke="#5f8f3e" strokeWidth={5} fill="none" /><path d={`M${14 - i * 2},${yy} q26,0 30,22`} stroke="#6f9f4e" strokeWidth={5} fill="none" /></g>))}</g>);
    case 'trumpet':
      return g(<path d="M-6,4 Q20,-10 40,-34 L50,-24 Q30,-4 0,12 Z" fill="#e8d8b0" stroke="#b0986a" strokeWidth={2} />);
    case 'sword':
      return g(<g><rect x={-3} y={-100} width={6} height={90} fill="#c9c9c9" /><rect x={-14} y={-12} width={28} height={6} fill="#8a5d38" /></g>);
    case 'net':
      return g(<path d="M0,0 L-40,60 L40,60 Z" fill="none" stroke="#c9b48a" strokeWidth={3} strokeDasharray="6 4" />);
    case 'leaf':
      return g(<ellipse cx={6} cy={-4} rx={12} ry={6} fill="#5f9f3e" />);
    case 'apple':
    case 'fruit':
      return g(<circle cx={6} cy={-4} r={10} fill="#c0392b" />);
    case 'oil':
      return g(<path d="M-8,-20 L8,-20 L12,10 L-12,10 Z" fill="#c9a043" />);
    case 'pot':
      return g(<ellipse cx={4} cy={0} rx={18} ry={14} fill="#b5653a" />);
    case 'torch': {
      const fl = (q: number) => Math.sin(t * 12 + q) * 3;
      return g(
        <g>
          <circle cx={0} cy={-70} r={70} fill="url(#fireGlow)" opacity={0.8} />
          <line x1={0} y1={40} x2={0} y2={-48} stroke="#6b4527" strokeWidth={8} strokeLinecap="round" />
          <rect x={-8} y={-56} width={16} height={14} rx={3} fill="#4a3426" />
          <path d={`M-13,-54 Q-15,${-78 + fl(1)} -3,${-94 + fl(2)} Q0,-82 5,${-104 + fl(3)} Q15,${-80 + fl(4)} 13,-54 Z`} fill="#ff8c2a" />
          <path d={`M-6,-54 Q-6,${-70 + fl(5)} 1,${-84 + fl(6)} Q7,-70 6,-54 Z`} fill="#ffd25a" />
        </g>,
      );
    }
    case 'tambourine': {
      const sh = Math.sin(t * 18) * 6;
      return g(
        <g transform={`rotate(${sh},0,0)`}>
          <ellipse cx={8} cy={-10} rx={24} ry={24} fill="#d9b070" />
          <ellipse cx={8} cy={-10} rx={17} ry={17} fill="#efe2c4" />
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx={8 + Math.cos((a * Math.PI) / 180) * 21} cy={-10 + Math.sin((a * Math.PI) / 180) * 21} r={4} fill="#e0b440" />
          ))}
          <path d="M-14,-4 Q-20,10 -12,20" stroke="#c9452f" strokeWidth={4} fill="none" />
        </g>,
      );
    }
    case 'sceptre':
    case 'scepter':
      return g(
        <g>
          <line x1={0} y1={40} x2={4} y2={-70} stroke="#d0a043" strokeWidth={7} strokeLinecap="round" />
          <circle cx={4} cy={-78} r={11} fill="#e0b440" />
          <circle cx={4} cy={-78} r={5} fill="#b8332c" />
          <rect x={-6} y={-62} width={20} height={6} rx={3} fill="#b88a2c" />
        </g>,
      );
    case 'harp':
    case 'lyre':
      return g(<Harp s={0.5} dx={16} dy={-30} t={t} />);
    default:
      return null;
  }
}

/** David's harp (a lyre): wooden frame, crossbar and strings. Strings shimmer slightly with t. */
function Harp({ s = 1, dx = 0, dy = 0, t = 0 }: { s?: number; dx?: number; dy?: number; t?: number }) {
  return (
    <g transform={`translate(${dx},${dy}) scale(${s})`}>
      <path d="M-60,60 Q-90,-40 -60,-120 Q-50,-140 -36,-126 Q-56,-40 -30,50 Z" fill="#8a5d38" />
      <path d="M60,60 Q90,-40 60,-120 Q50,-140 36,-126 Q56,-40 30,50 Z" fill="#8a5d38" />
      <rect x={-72} y={-112} width={144} height={14} rx={7} fill="#6b4527" />
      <path d="M-56,46 L56,46 L48,86 L-48,86 Z" fill="#b0834a" />
      {[-30, -15, 0, 15, 30].map((x, i) => (
        <line key={i} x1={x} y1={-98} x2={x + Math.sin(t * 20 + i) * 0.8} y2={50} stroke="#f1e5c8" strokeWidth={2.5} />
      ))}
    </g>
  );
}

function Tablets({ s = 1, dy = 0 }: { s?: number; dy?: number }) {
  const one = (x: number) => (
    <g transform={`translate(${x},0)`}>
      <path d="M-34,0 L-34,-90 Q-34,-124 0,-124 Q34,-124 34,-90 L34,0 Z" fill="#aaa49a" stroke="#7d776d" strokeWidth={4} />
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={-20} x2={20} y1={-90 + i * 17} y2={-90 + i * 17} stroke="#6d675d" strokeWidth={4} strokeLinecap="round" />
      ))}
    </g>
  );
  return <g transform={`translate(0,${dy}) scale(${s})`}>{one(-37)}{one(37)}</g>;
}

function Tree({ type, fruit, t, glow }: { type: string; fruit?: string; t: number; glow?: number }) {
  const sway = Math.sin(t * 0.9) * 1.5;
  if (type === 'palm') {
    return (
      <g>
        <path d="M-10,0 Q-4,-140 18,-280 L30,-280 Q8,-140 10,0 Z" fill="#8a6a42" />
        <g transform={`rotate(${sway},24,-280)`}>
          {[-150, -110, -60, -20, 25, 70, 120].map((a, i) => (
            <path key={i} d="M24,-280 q60,-24 120,20 q-60,-10 -120,-10 Z" fill={i % 2 ? '#4f7f36' : '#5f9142'} transform={`rotate(${a},24,-280)`} />
          ))}
        </g>
      </g>
    );
  }
  if (type === 'cedar') {
    return (
      <g>
        <rect x={-10} y={-80} width={20} height={80} fill="#6b4527" />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${-110 + i * 18},${-60 - i * 70} L${110 - i * 18},${-60 - i * 70} L0,${-150 - i * 70} Z`} fill={i % 2 ? '#3f6b3a' : '#4a7a42'} />
        ))}
      </g>
    );
  }
  const crown = type === 'olive' ? '#7f9a6a' : type === 'wide' ? '#5c8a3e' : '#5f9142';
  const wide = type === 'wide' ? 1.4 : 1;
  return (
    <g>
      {glow ? <circle cx={0} cy={-200} r={220} fill="url(#glowGrad)" opacity={glow} /> : null}
      <path d={`M-16,0 Q-10,-80 -12,-150 L12,-150 Q10,-80 16,0 Z`} fill="#7a5232" />
      {type === 'wide' && <path d="M0,-140 L-90,-210 M0,-150 L90,-220" stroke="#7a5232" strokeWidth={16} strokeLinecap="round" />}
      <g transform={`rotate(${sway},0,-150) scale(${wide},1)`}>
        <circle cx={-60} cy={-190} r={70} fill={shade(crown, -0.1)} />
        <circle cx={55} cy={-195} r={72} fill={shade(crown, -0.05)} />
        <circle cx={0} cy={-250} r={84} fill={crown} />
        <circle cx={-20} cy={-180} r={60} fill={crown} />
        {fruit &&
          [[-60, -200], [30, -260], [70, -190], [-10, -170], [-40, -260], [50, -230], [0, -210]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={11} fill={col(fruit, '#c0392b')} />
          ))}
      </g>
    </g>
  );
}

export function Prop({ f, t }: { f: ActorFrame; t: number }) {
  const { v, opts } = f;
  const k = f.kind;
  const tr = `translate(${v.x},${v.y}) scale(${v.s * f.flip},${v.s}) rotate(${v.rot})`;
  const c = (d: string) => col(opts.color, d);
  let el: React.ReactNode = null;
  switch (k) {
    case 'tree':
      el = <Tree type={opts.type ?? 'round'} fruit={opts.fruit} t={t} glow={v.glow} />;
      break;
    case 'palm':
      el = <Tree type="palm" t={t} />;
      break;
    case 'cedar':
      el = <Tree type="cedar" t={t} />;
      break;
    case 'bush':
      el = (
        <g>
          {[[-60, -40, 50], [0, -60, 64], [60, -42, 50], [-28, -30, 44], [30, -28, 44]].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? '#4f7f36' : '#5f9142'} />
          ))}
        </g>
      );
      break;
    case 'flowers': {
      const r = rng(Math.round(v.x));
      const w = v.w ?? 300;
      el = (
        <g>
          {Array.from({ length: Math.round(w / 22) }).map((_, i) => {
            const x = -w / 2 + r() * w;
            const h = 16 + r() * 22;
            const fc = ['#e8c547', '#e07a8a', '#f2f2f2', '#c06aa8'][Math.floor(r() * 4)];
            return (
              <g key={i}>
                <line x1={x} y1={0} x2={x} y2={-h} stroke="#4f7f36" strokeWidth={3} />
                <circle cx={x} cy={-h} r={6} fill={fc} />
              </g>
            );
          })}
        </g>
      );
      break;
    }
    case 'wheat': {
      const w = v.w ?? 600;
      const r = rng(7 + Math.round(v.x));
      const cut = v.cut ?? 0;
      el = (
        <g>
          {Array.from({ length: Math.round(w / 14) }).map((_, i) => {
            const x = -w / 2 + i * 14 + r() * 6;
            const h = (70 + r() * 40) * (x / w + 0.5 < cut ? 0.25 : 1);
            const sw = Math.sin(t * 1.4 + x * 0.02) * 4;
            return (
              <g key={i}>
                <line x1={x} y1={0} x2={x + sw} y2={-h} stroke="#c9a043" strokeWidth={3} />
                {h > 40 && <ellipse cx={x + sw} cy={-h - 8} rx={4} ry={11} fill="#e0b84a" />}
              </g>
            );
          })}
        </g>
      );
      break;
    }
    case 'sheaf':
      el = (
        <g>
          {[-14, -7, 0, 7, 14].map((x, i) => (
            <g key={i}>
              <line x1={x * 0.4} y1={0} x2={x} y2={-90} stroke="#c9a043" strokeWidth={4} />
              <ellipse cx={x} cy={-98} rx={5} ry={12} fill="#e0b84a" />
            </g>
          ))}
          <rect x={-12} y={-48} width={24} height={7} fill="#8a5d38" />
        </g>
      );
      break;
    case 'reeds': {
      const w = v.w ?? 200;
      el = (
        <g>
          {Array.from({ length: Math.round(w / 12) }).map((_, i) => {
            const x = -w / 2 + i * 12;
            const h = 80 + ((i * 37) % 50);
            const sw = Math.sin(t * 1.2 + i) * 5;
            return (
              <g key={i}>
                <line x1={x} y1={0} x2={x + sw} y2={-h} stroke="#6f8f3e" strokeWidth={4} />
                {i % 3 === 0 && <ellipse cx={x + sw} cy={-h} rx={4} ry={12} fill="#7a5232" />}
              </g>
            );
          })}
        </g>
      );
      break;
    }
    case 'rock':
      el = (
        <g>
          <path d="M-150,0 Q-160,-110 -70,-170 Q10,-190 50,-120 Q90,-60 80,0 Z" fill={c('#9a7650')} />
          <path d="M-20,-176 Q30,-150 50,-120 Q90,-60 80,0 L0,0 Q20,-90 -20,-176 Z" fill={shade(c('#9a7650'), -0.15)} />
          <path d="M40,0 Q30,-110 110,-140 Q170,-130 180,-60 Q190,-20 170,0 Z" fill={shade(c('#9a7650'), -0.05)} />
        </g>
      );
      break;
    case 'boulder':
    case 'stone': {
      const r = v.r ?? 95;
      el = (
        <g transform={`translate(0,${-r})`}>
          <circle r={r} fill={c('#9b9488')} />
          <circle r={r * 0.82} fill="none" stroke={shade(c('#9b9488'), -0.15)} strokeWidth={6} strokeDasharray="30 20" />
        </g>
      );
      break;
    }
    case 'pebbles':
      el = <g>{[[-20, -6], [0, -8], [18, -5], [-8, -16], [10, -17]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#8b8a86" />)}</g>;
      break;
    case 'mountain': {
      const w = v.w ?? 900;
      const h = v.h ?? 520;
      el = (
        <g>
          <path d={`M${-w / 2},0 L${-w * 0.12},${-h} Q0,${-h - 20} ${w * 0.08},${-h + 10} L${w / 2},0 Z`} fill={c('#8a6a52')} />
          <path d={`M${w * 0.08},${-h + 10} L${w / 2},0 L${w * 0.05},0 Z`} fill={shade(c('#8a6a52'), -0.18)} />
          {opts.snow && <path d={`M${-w * 0.12},${-h} Q0,${-h - 20} ${w * 0.08},${-h + 10} L${w * 0.03},${-h + 60} L${-w * 0.05},${-h + 40} L${-w * 0.14},${-h + 70} Z`} fill="#f1ece0" />}
        </g>
      );
      break;
    }
    case 'ark': {
      const open = v.open ?? 0;
      el = (
        <g>
          <path d="M-380,-150 L380,-150 L330,-10 Q0,20 -330,-10 Z" fill={WOOD} />
          {[-120, -90, -60, -30].map((y, i) => (
            <line key={i} x1={-370 + i * 12} y1={y} x2={370 - i * 12} y2={y} stroke={WOOD_D} strokeWidth={4} />
          ))}
          <rect x={-250} y={-300} width={500} height={150} fill="#9c6c42" />
          <path d="M-280,-300 L0,-380 L280,-300 Z" fill={WOOD_D} />
          {[-180, -60, 60, 180].map((x) => (
            <rect key={x} x={x - 22} y={-270} width={44} height={30} fill="#4a3020" />
          ))}
          <rect x={-60} y={-230} width={120} height={80} fill="#3a2418" />
          <g transform={`translate(-60,-150) rotate(${open * 80}) translate(60,150)`}>
            <rect x={-60} y={-230} width={120} height={80} fill="#7a5232" stroke={WOOD_D} strokeWidth={4} />
          </g>
        </g>
      );
      break;
    }
    case 'boat': {
      const sc = col(opts.sail, '#efe2c4');
      el = (
        <g>
          <path d="M-170,-70 L170,-70 L130,0 L-130,0 Z" fill={c(WOOD)} />
          <line x1={-160} y1={-50} x2={160} y2={-50} stroke={WOOD_D} strokeWidth={4} />
          {opts.sail !== 'none' && (
            <g>
              <line x1={0} y1={-70} x2={0} y2={-300} stroke={WOOD_D} strokeWidth={8} />
              <path d={`M6,-290 Q${80 + Math.sin(t * 2) * 8},-190 6,-90 Z`} fill={sc} />
            </g>
          )}
        </g>
      );
      break;
    }
    case 'basketboat':
      el = (
        <g>
          <ellipse cx={0} cy={-26} rx={66} ry={26} fill="#b0834a" />
          <path d="M-60,-30 Q0,-70 60,-30" fill="#c99a5a" />
          {[-40, -20, 0, 20, 40].map((x) => (
            <line key={x} x1={x} y1={-44} x2={x} y2={-6} stroke="#8a6234" strokeWidth={3} />
          ))}
        </g>
      );
      break;
    case 'tower': {
      const h = v.h ?? 1;
      const tiers = 9;
      const shown = h * tiers;
      el = (
        <g>
          {Array.from({ length: tiers }).map((_, i) => {
            const vis = Math.max(0, Math.min(1, shown - i));
            if (vis <= 0) return null;
            const w = 460 - i * 44;
            const y = -i * 62;
            return (
              <g key={i} opacity={vis}>
                <rect x={-w / 2} y={y - 62} width={w} height={62} fill={i % 2 ? BRICK : shade(BRICK, -0.08)} />
                <rect x={-w / 2} y={y - 62} width={w} height={8} fill={shade(BRICK, -0.2)} />
                {Array.from({ length: Math.floor(w / 60) }).map((_, j) => (
                  <rect key={j} x={-w / 2 + 20 + j * 60} y={y - 46} width={18} height={30} rx={8} fill="#5a3e28" />
                ))}
              </g>
            );
          })}
          <path d="M-230,0 L-60,-560" stroke={WOOD_D} strokeWidth={6} opacity={h < 1 ? 0.8 : 0} />
          <path d="M230,0 L60,-560" stroke={WOOD_D} strokeWidth={6} opacity={h < 1 ? 0.8 : 0} />
        </g>
      );
      break;
    }
    case 'house':
    case 'inn': {
      const w = v.w ?? 240;
      const h = v.h ?? 180;
      const hc = c(BRICK);
      el = (
        <g>
          <rect x={-w / 2} y={-h} width={w} height={h} fill={hc} />
          <rect x={-w / 2 - 10} y={-h - 14} width={w + 20} height={16} fill={shade(hc, -0.25)} />
          <path d={`M-28,0 L-28,-80 Q0,-110 28,-80 L28,0 Z`} fill={opts.lit ? '#f2c45a' : '#5a3e28'} />
          <rect x={w / 2 - 70} y={-h + 40} width={40} height={40} fill={opts.lit ? '#f2c45a' : '#5a3e28'} />
          {k === 'inn' && (
            <g>
              <rect x={w / 2 - 100} y={-h + 4} width={80} height={26} fill="#5a3e28" />
              <text x={w / 2 - 60} y={-h + 23} textAnchor="middle" fontSize={18} fill="#f1e5c8" fontFamily="Georgia, serif" fontWeight="bold">Inn</text>
            </g>
          )}
        </g>
      );
      break;
    }
    case 'tent':
      el = (
        <g>
          <path d="M-160,0 L0,-170 L160,0 Z" fill={c('#a07850')} />
          <path d="M-90,0 L0,-170 L-40,0 Z" fill={shade(c('#a07850'), -0.15)} />
          <path d="M-30,0 L0,-90 L30,0 Z" fill="#3a2418" />
          <line x1={0} y1={-170} x2={0} y2={-196} stroke={WOOD_D} strokeWidth={6} />
        </g>
      );
      break;
    case 'stable':
      el = (
        <g>
          <rect x={-230} y={-220} width={18} height={220} fill={WOOD_D} />
          <rect x={212} y={-220} width={18} height={220} fill={WOOD_D} />
          <rect x={-250} y={-240} width={500} height={14} fill={WOOD_D} />
          <path d="M-280,-226 L0,-320 L280,-226 Z" fill="#7a5232" />
          <path d="M-260,-232 L0,-310 L260,-232" stroke="#c9a043" strokeWidth={6} fill="none" opacity={0.6} />
          <rect x={-212} y={-226} width={424} height={226} fill="#3a2a20" opacity={0.55} />
          <path d="M-212,0 Q-150,-40 -100,0 M120,0 Q170,-30 212,0" fill="#d9b45a" />
        </g>
      );
      break;
    case 'manger':
      el = (
        <g>
          <path d="M-60,-20 L-74,-70 L74,-70 L60,-20 Z" fill={WOOD} />
          <path d="M-72,-70 Q-40,-96 0,-78 Q40,-98 72,-70 Z" fill="#e0b84a" />
          <line x1={-50} y1={-20} x2={-62} y2={0} stroke={WOOD_D} strokeWidth={8} />
          <line x1={50} y1={-20} x2={62} y2={0} stroke={WOOD_D} strokeWidth={8} />
        </g>
      );
      break;
    case 'wall': {
      const w = v.w ?? 1000;
      const fall = v.fall ?? 0;
      const blocks = Math.round(w / 100);
      el = (
        <g>
          {Array.from({ length: blocks }).map((_, i) => {
            const x = -w / 2 + i * 100;
            const r = ((i * 47) % 11) - 5;
            const dy = fall * (120 + ((i * 31) % 60));
            return (
              <g key={i} transform={`translate(0,${dy}) rotate(${fall * r * 4},${x + 50},0)`}>
                <rect x={x} y={-260} width={101} height={260} fill={i % 2 ? STONE : shade(STONE, -0.06)} />
                <rect x={x + 10} y={-292} width={36} height={34} fill={STONE} />
                <rect x={x + 58} y={-292} width={36} height={34} fill={STONE} />
                <line x1={x} y1={-170} x2={x + 100} y2={-170} stroke={shade(STONE, -0.18)} strokeWidth={3} />
                <line x1={x} y1={-85} x2={x + 100} y2={-85} stroke={shade(STONE, -0.18)} strokeWidth={3} />
                <line x1={x + 50} y1={-170} x2={x + 50} y2={-85} stroke={shade(STONE, -0.18)} strokeWidth={3} />
              </g>
            );
          })}
          {fall > 0 && <ellipse cx={0} cy={-20} rx={w / 2 + 60} ry={60 + fall * 40} fill="#d9c49a" opacity={Math.min(0.85, fall * 2) * (1 - Math.max(0, fall - 0.6) * 2)} />}
        </g>
      );
      break;
    }
    case 'gate':
      el = (
        <g>
          <rect x={-130} y={-300} width={260} height={300} fill={STONE} />
          <path d="M-60,0 L-60,-150 Q0,-210 60,-150 L60,0 Z" fill="#4a3426" />
          <rect x={-140} y={-320} width={280} height={24} fill={shade(STONE, -0.15)} />
        </g>
      );
      break;
    case 'city': {
      const r = rng(11);
      const w = v.w ?? 700;
      el = (
        <g>
          {Array.from({ length: 14 }).map((_, i) => {
            const bw = 50 + r() * 60;
            const bh = 60 + r() * 120;
            const x = -w / 2 + (i / 14) * w;
            return <rect key={i} x={x} y={-bh} width={bw} height={bh} fill={shade(c('#c7ad86'), -r() * 0.15)} />;
          })}
          <circle cx={w * 0.12} cy={-170} r={50} fill={shade(c('#c7ad86'), 0.08)} />
          <rect x={-w / 2 - 20} y={-70} width={w + 40} height={70} fill={shade(c('#c7ad86'), -0.12)} />
          {Array.from({ length: Math.round(w / 40) }).map((_, i) => (
            <rect key={i} x={-w / 2 - 20 + i * 40} y={-86} width={20} height={18} fill={shade(c('#c7ad86'), -0.12)} />
          ))}
        </g>
      );
      break;
    }
    case 'pyramids':
      el = (
        <g>
          <path d="M-320,0 L-120,-260 L80,0 Z" fill="#d6b680" />
          <path d="M-120,-260 L80,0 L-60,0 Z" fill="#c09c62" />
          <path d="M40,0 L180,-170 L320,0 Z" fill="#d6b680" />
          <path d="M180,-170 L320,0 L220,0 Z" fill="#c09c62" />
        </g>
      );
      break;
    case 'temple':
    case 'palace': {
      const w = v.w ?? 620;
      const cc = c(k === 'palace' ? '#d9c49a' : '#e6d6b0');
      el = (
        <g>
          <rect x={-w / 2} y={-40} width={w} height={40} fill={shade(cc, -0.15)} />
          {Array.from({ length: 6 }).map((_, i) => (
            <rect key={i} x={-w / 2 + 30 + (i * (w - 90)) / 5} y={-300} width={30} height={260} fill={cc} />
          ))}
          <rect x={-w / 2 - 10} y={-330} width={w + 20} height={34} fill={shade(cc, -0.1)} />
          {k === 'temple' ? (
            <path d={`M${-w / 2 - 20},-330 L0,-420 L${w / 2 + 20},-330 Z`} fill={shade(cc, -0.05)} />
          ) : (
            <g>
              <path d="M-90,-330 Q0,-480 90,-330 Z" fill="#c9a043" />
              <rect x={-4} y={-480} width={8} height={40} fill="#c9a043" />
            </g>
          )}
          <rect x={-60} y={-200} width={120} height={160} fill="#4a3426" opacity={0.75} />
        </g>
      );
      break;
    }
    case 'pillar':
      el = (
        <g>
          <rect x={-26} y={-420} width={52} height={420} fill={c('#d9c49a')} />
          <rect x={-36} y={-430} width={72} height={24} fill={shade(c('#d9c49a'), -0.12)} />
          <rect x={-36} y={-20} width={72} height={20} fill={shade(c('#d9c49a'), -0.12)} />
        </g>
      );
      break;
    case 'curtain':
      el = (
        <g>
          <path d={`M-90,-620 Q-60,-300 -80,0 L60,0 Q20,-300 90,-620 Z`} fill={c('#7a2f35')} />
        </g>
      );
      break;
    case 'throne':
      el = (
        <g>
          <rect x={-70} y={-260} width={140} height={200} rx={20} fill={c('#c9a043')} />
          <rect x={-90} y={-110} width={180} height={50} fill={shade(c('#c9a043'), -0.15)} />
          <rect x={-80} y={-60} width={20} height={60} fill={shade(c('#c9a043'), -0.25)} />
          <rect x={60} y={-60} width={20} height={60} fill={shade(c('#c9a043'), -0.25)} />
          <rect x={-50} y={-240} width={100} height={130} rx={12} fill="#7a2f35" />
        </g>
      );
      break;
    case 'statue':
      el = (
        <g>
          <rect x={-70} y={-60} width={140} height={60} fill="#a08050" />
          <rect x={-36} y={-560} width={72} height={500} rx={20} fill="#e0b440" />
          <circle cx={0} cy={-600} r={48} fill="#e0b440" />
          <rect x={-50} y={-680} width={100} height={40} fill="#c99a30" />
        </g>
      );
      break;
    case 'furnace': {
      const fl = Math.sin(t * 9) * 8;
      el = (
        <g>
          <path d="M-260,0 L-220,-360 Q0,-440 220,-360 L260,0 Z" fill="#8a5a3a" />
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={i} x1={-250 + i * 6} y1={-60 * (i + 1)} x2={250 - i * 6} y2={-60 * (i + 1)} stroke="#6b4228" strokeWidth={4} />
          ))}
          <path d="M-150,0 L-150,-210 Q0,-300 150,-210 L150,0 Z" fill="#ff8c2a" />
          <path d={`M-140,0 Q-120,${-170 + fl} -80,-120 Q-60,${-240 - fl} 0,-150 Q50,${-250 + fl} 70,-130 Q110,${-190 - fl} 140,0 Z`} fill="#ffd25a" />
        </g>
      );
      break;
    }
    case 'altar':
      el = (
        <g>
          {[[-80, -40], [-20, -40], [40, -40], [-50, -80], [10, -80]].map(([x, y], i) => (
            <rect key={i} x={x} y={y} width={60} height={40} rx={8} fill={i % 2 ? '#9b9488' : '#aaa296'} stroke="#7d776d" strokeWidth={3} />
          ))}
          <g stroke={WOOD_D} strokeWidth={14} strokeLinecap="round">
            <line x1={-60} y1={-95} x2={60} y2={-105} />
            <line x1={-50} y1={-108} x2={56} y2={-92} />
          </g>
        </g>
      );
      break;
    case 'well':
      el = (
        <g>
          <rect x={-80} y={-90} width={160} height={90} fill={STONE} />
          <ellipse cx={0} cy={-90} rx={80} ry={16} fill={shade(STONE, -0.2)} />
          <ellipse cx={0} cy={-90} rx={62} ry={10} fill="#2a3440" />
          <line x1={-70} y1={-90} x2={-70} y2={-200} stroke={WOOD_D} strokeWidth={10} />
          <line x1={70} y1={-90} x2={70} y2={-200} stroke={WOOD_D} strokeWidth={10} />
          <line x1={-80} y1={-200} x2={80} y2={-200} stroke={WOOD_D} strokeWidth={10} />
          <line x1={0} y1={-200} x2={0} y2={-140} stroke="#c9b48a" strokeWidth={3} />
          <rect x={-14} y={-142} width={28} height={24} fill={WOOD} />
        </g>
      );
      break;
    case 'table': {
      const w = v.w ?? 760;
      el = (
        <g>
          <rect x={-w / 2} y={-110} width={w} height={22} fill={WOOD} />
          <rect x={-w / 2 + 20} y={-88} width={14} height={88} fill={WOOD_D} />
          <rect x={w / 2 - 34} y={-88} width={14} height={88} fill={WOOD_D} />
          <rect x={-w / 2 - 6} y={-114} width={w + 12} height={8} fill="#efe2c4" />
          {Array.from({ length: Math.round(w / 130) }).map((_, i) => (
            <g key={i} transform={`translate(${-w / 2 + 60 + i * 130},-114)`}>
              <ellipse cx={0} cy={-8} rx={18} ry={9} fill="#d59a52" />
              <path d="M30,-24 L44,-24 L42,-8 L38,-6 L38,0 L34,0 L34,-6 L30,-8 Z" fill="#c9a043" />
            </g>
          ))}
        </g>
      );
      break;
    }
    case 'bread':
      el = <g>{[[-30, -14], [0, -18], [28, -14]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={22} ry={13} fill="#d59a52" />)}</g>;
      break;
    case 'basket':
      el = (
        <g>
          <path d="M-60,-60 L60,-60 L46,0 L-46,0 Z" fill="#b0834a" />
          {[-40, -20, 0, 20, 40].map((x) => (
            <line key={x} x1={x} y1={-60} x2={x * 0.8} y2={0} stroke="#8a6234" strokeWidth={3} />
          ))}
          {opts.full && (
            <g>
              {[[-30, -68], [0, -74], [30, -68], [-14, -82], [16, -84]].map(([x, y], i) => (
                <ellipse key={i} cx={x} cy={y} rx={20} ry={12} fill={i % 2 ? '#a9b8c0' : '#d59a52'} />
              ))}
            </g>
          )}
        </g>
      );
      break;
    case 'jar':
      el = <path d="M-24,-90 L24,-90 L20,-78 Q50,-40 34,0 L-34,0 Q-50,-40 -20,-78 Z" fill={c('#b5653a')} />;
      break;
    case 'cup':
      el = <path d="M-20,-60 L20,-60 L12,-24 L4,-20 L4,-6 L16,0 L-16,0 L-4,-6 L-4,-20 L-12,-24 Z" fill="#c9a043" />;
      break;
    case 'tablets':
      el = <Tablets />;
      break;
    case 'star': {
      const r = 34 * (1 + Math.sin(t * 3) * 0.05);
      el = (
        <g>
          <circle r={200} fill="url(#glowGrad)" />
          <g transform={`rotate(${t * 4})`}>
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M0,${-r * 5} L${r * 0.25},0 L0,${r * 5} L${-r * 0.25},0 Z`} fill="#fff6d0" transform={`rotate(${i * 45})`} opacity={i % 2 ? 0.6 : 1} />
            ))}
          </g>
          <circle r={r * 0.6} fill="#fffbe9" />
        </g>
      );
      break;
    }
    case 'sun':
      el = (
        <g>
          <circle r={260} fill="url(#sunGlow)" />
          <circle r={80} fill={c('#fff2c0')} />
        </g>
      );
      break;
    case 'moon':
      el = (
        <g>
          <circle r={140} fill="url(#glowGrad)" opacity={0.35} />
          <circle r={56} fill="#f3eedb" />
          <circle cx={22} cy={-12} r={50} fill={c('#1a2142')} opacity={opts.full ? 0 : 1} />
        </g>
      );
      break;
    case 'cloud':
      el = (
        <g opacity={0.95}>
          <ellipse cx={0} cy={0} rx={120} ry={40} fill={c('#ffffff')} />
          <circle cx={-40} cy={-24} r={44} fill={c('#ffffff')} />
          <circle cx={30} cy={-36} r={56} fill={c('#ffffff')} />
        </g>
      );
      break;
    case 'tomb': {
      const rc = c('#a8916e');
      el = (
        <g>
          <path d="M-320,0 Q-330,-260 -120,-320 Q60,-360 220,-260 Q330,-170 320,0 Z" fill={rc} />
          <path d="M100,-330 Q260,-260 320,0 L180,0 Q200,-180 100,-330 Z" fill={shade(rc, -0.12)} />
          <path d="M-80,0 L-80,-120 Q0,-210 80,-120 L80,0 Z" fill="#2a1f18" />
          {opts.light && <path d="M-80,0 L-80,-120 Q0,-210 80,-120 L80,0 Z" fill="#fff3c4" opacity={0.9} />}
        </g>
      );
      break;
    }
    case 'cross': {
      const h = v.h ?? 420;
      el = (
        <g>
          <rect x={-14} y={-h} width={28} height={h} fill={WOOD} />
          <rect x={-120} y={-h + 70} width={240} height={26} fill={WOOD} />
          <rect x={-14} y={-h} width={10} height={h} fill={WOOD_D} opacity={0.4} />
          <path d={`M-70,0 Q0,-40 70,0 Z`} fill="#8a7a5a" />
        </g>
      );
      break;
    }
    case 'crowd': {
      const n = v.n ?? 24;
      const w = v.w ?? 900;
      const r = rng(3 + Math.round(v.x));
      const robes = ['#3f6e9a', '#a9452f', '#8a5a36', '#5f7f3e', '#c9a274', '#6b4a7e', '#c9702e', '#ece6d6', '#7d7a3a'];
      const items = Array.from({ length: n }).map((_, i) => {
        const row = i % 3;
        return {
          x: -w / 2 + r() * w,
          y: -row * 26,
          s: 0.42 - row * 0.05 + r() * 0.06,
          c: robes[Math.floor(r() * robes.length)],
          veil: r() < 0.4,
          ph: r() * 6,
          row,
          arm: r() < (v.cheer ?? 0) ? 1 : 0,
        };
      });
      items.sort((a, b) => b.row - a.row);
      el = (
        <g>
          {items.map((p, i) => {
            const b = Math.sin(t * 2 + p.ph) * 2 - (p.arm ? Math.abs(Math.sin(t * 5 + p.ph)) * 8 : 0);
            return (
              <g key={i} transform={`translate(${p.x},${p.y + b}) scale(${p.s})`}>
                {p.arm ? <line x1={10} y1={-200} x2={30} y2={-300} stroke={p.c} strokeWidth={22} strokeLinecap="round" /> : null}
                <path d="M-26,-200 L26,-200 L44,0 L-44,0 Z" fill={p.c} />
                <circle cx={2} cy={-232} r={30} fill={['#c98f63', '#b47a52', '#8f5c3b'][i % 3]} />
                <path d={p.veil ? 'M-34,-180 L-32,-240 Q0,-280 32,-240 L34,-226 Q0,-256 -14,-220 L-12,-180 Z' : 'M-30,-236 Q0,-276 30,-240 Q0,-256 -30,-232 Z'} fill={p.veil ? '#e4dccb' : '#3a2a20'} />
              </g>
            );
          })}
        </g>
      );
      break;
    }
    case 'cloak':
      el = <ellipse cx={0} cy={-4} rx={v.w ?? 70} ry={10} fill={c('#a9452f')} />;
      break;
    case 'branches':
      el = (
        <g>
          {[-200, -80, 40, 160].map((x, i) => (
            <path key={i} d={`M${x},-4 q40,-14 90,-2`} stroke="#5f8f3e" strokeWidth={8} fill="none" />
          ))}
        </g>
      );
      break;
    case 'fire': {
      const w = v.w ?? 80;
      const fl = (o: number) => Math.sin(t * 11 + o) * 8;
      el = (
        <g>
          <circle cx={0} cy={-w * 0.6} r={w * 2} fill="url(#fireGlow)" />
          <path d={`M${-w / 2},0 Q${-w / 2},${-w * 0.8 + fl(1)} ${-w * 0.15},${-w * 1.2 + fl(2)} Q0,${-w * 0.7} ${w * 0.1},${-w * 1.6 + fl(3)} Q${w / 2},${-w + fl(4)} ${w / 2},0 Z`} fill="#ff8c2a" />
          <path d={`M${-w / 4},0 Q${-w / 4},${-w * 0.5 + fl(5)} 0,${-w * 0.9 + fl(6)} Q${w / 4},${-w * 0.5} ${w / 4},0 Z`} fill="#ffd25a" />
        </g>
      );
      break;
    }
    case 'sign': {
      const txt = (opts.text ?? '').replace(/_/g, ' ');
      el = (
        <g>
          <line x1={0} y1={0} x2={0} y2={-80} stroke={WOOD_D} strokeWidth={8} />
          <rect x={-70} y={-110} width={140} height={36} rx={4} fill={WOOD} />
          <text x={0} y={-85} textAnchor="middle" fontSize={20} fill="#f1e5c8" fontFamily="Georgia, serif" fontWeight="bold">{txt}</text>
        </g>
      );
      break;
    }
    case 'rubble':
      el = (
        <g>
          {[[-120, -20, 50], [-40, -30, 70], [50, -24, 60], [130, -16, 44], [-80, -10, 40]].map(([x, y, w], i) => (
            <rect key={i} x={x - w / 2} y={y - w / 2} width={w} height={w * 0.7} rx={6} fill={i % 2 ? STONE : shade(STONE, -0.1)} transform={`rotate(${i * 13 - 20},${x},${y})`} />
          ))}
        </g>
      );
      break;
    case 'bed':
      el = (
        <g>
          <rect x={-130} y={-60} width={260} height={40} rx={8} fill="#efe2c4" />
          <rect x={-140} y={-24} width={280} height={24} fill={WOOD} />
        </g>
      );
      break;
    case 'window':
      el = (
        <g>
          <rect x={-90} y={-220} width={180} height={220} fill="#a8c8e8" />
          <rect x={-90} y={-220} width={180} height={220} fill="none" stroke={WOOD_D} strokeWidth={14} />
          <line x1={0} y1={-220} x2={0} y2={0} stroke={WOOD_D} strokeWidth={8} />
        </g>
      );
      break;
    case 'pool':
      el = <ellipse cx={0} cy={-6} rx={v.w ?? 200} ry={26} fill="#5f9ac0" stroke="#b9a58a" strokeWidth={10} />;
      break;
    case 'campfire':
      el = <g><path d="M-40,0 L40,-14 M-36,-14 L40,0" stroke={WOOD_D} strokeWidth={10} /></g>;
      break;
    case 'ladder':
      el = (
        <g stroke={WOOD} strokeWidth={8}>
          <line x1={-30} y1={0} x2={-30} y2={-400} />
          <line x1={30} y1={0} x2={30} y2={-400} />
          {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={-30} x2={30} y1={-30 - i * 50} y2={-30 - i * 50} />)}
        </g>
      );
      break;
    case 'chariot': {
      // Two-wheeled chariot facing right; wheel spokes turn as it moves (pure: angle comes from x).
      const body = c('#a9452f');
      const spin = (v.x / 70) * (180 / Math.PI);
      const wheel = (cx: number) => (
        <g transform={`translate(${cx},-70)`}>
          <circle r={70} fill="none" stroke={WOOD_D} strokeWidth={12} />
          <g transform={`rotate(${spin})`}>
            {[0, 45, 90, 135].map((a) => <line key={a} x1={-64} y1={0} x2={64} y2={0} stroke={WOOD} strokeWidth={7} transform={`rotate(${a})`} />)}
          </g>
          <circle r={14} fill="#d0a043" />
        </g>
      );
      el = (
        <g>
          <line x1={60} y1={-100} x2={260} y2={-120} stroke={WOOD_D} strokeWidth={10} strokeLinecap="round" />
          <path d="M-110,-200 L80,-200 Q110,-200 110,-160 L100,-80 L-110,-80 Z" fill={body} />
          <path d="M-110,-200 L80,-200 Q110,-200 110,-160 L106,-140 L-110,-140 Z" fill={shade(body, 0.12)} />
          <rect x={-114} y={-208} width={230} height={12} rx={6} fill="#d0a043" />
          <path d="M-40,-178 l14,24 l-14,24 l-14,-24 Z" fill="#e0b440" />
          {wheel(-10)}
        </g>
      );
      break;
    }
    case 'harp':
    case 'lyre':
      el = <Harp s={1} dy={-86} t={t} />;
      break;
    case 'tambourine':
      el = (
        <g>
          <ellipse cx={0} cy={-36} rx={36} ry={36} fill="#d9b070" />
          <ellipse cx={0} cy={-36} rx={26} ry={26} fill="#efe2c4" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 32} cy={-36 + Math.sin((a * Math.PI) / 180) * 32} r={5.5} fill="#e0b440" />
          ))}
        </g>
      );
      break;
    case 'sceptre':
    case 'scepter':
      el = (
        <g>
          <line x1={0} y1={0} x2={0} y2={-180} stroke="#d0a043" strokeWidth={10} strokeLinecap="round" />
          <rect x={-14} y={-160} width={28} height={9} rx={4} fill="#b88a2c" />
          <circle cx={0} cy={-196} r={20} fill="#e0b440" />
          <circle cx={0} cy={-196} r={9} fill="#b8332c" />
          {v.glow > 0.01 && <circle cx={0} cy={-196} r={80} fill="url(#glowGrad)" opacity={v.glow} />}
        </g>
      );
      break;
    default:
      el = <rect x={-20} y={-40} width={40} height={40} fill="magenta" />;
  }
  return (
    <g transform={tr} opacity={v.o}>
      {el}
    </g>
  );
}
