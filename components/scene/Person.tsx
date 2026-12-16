import React from 'react';
import type { ActorFrame } from '@/lib/engine/compile';
import { col, shade } from '@/lib/engine/colors';
import { HeldItem } from './Props';

type Look = {
  robe: string; sash: string; skin: string; hair: string; beard: string | null; head: string;
  long: boolean; scale: number; wings: boolean; staff: boolean; spear: boolean; shield: boolean;
  armor: boolean; glow: number; slim: boolean;
};

const DEFAULT_LOOK: Look = {
  robe: 'brown', sash: 'tan', skin: 'skin1', hair: 'hbrown', beard: 'hbrown', head: 'none',
  long: false, scale: 1, wings: false, staff: false, spear: false, shield: false, armor: false, glow: 0, slim: false,
};

const PRESETS: Record<string, Partial<Look>> = {
  man: {},
  elder: { beard: 'hwhite', hair: 'hwhite', head: 'cloth:cream' },
  shepherd: { head: 'cloth:tan', staff: true, robe: 'olive' },
  woman: { robe: 'rust', sash: 'gold', beard: null, head: 'veil:cream', long: true, hair: 'hblack', slim: true },
  queen: { robe: 'plum', sash: 'gold', beard: null, head: 'crownveil:purple', long: true, hair: 'hblack', slim: true },
  child: { robe: 'blue', beard: null, scale: 0.64, hair: 'hblack' },
  boy: { robe: 'blue', beard: null, scale: 0.64, hair: 'hblack' },
  girl: { robe: 'pink', beard: null, scale: 0.62, head: 'veil:cream', long: true, hair: 'hblack', slim: true },
  king: { robe: 'purple', sash: 'gold', head: 'crown', beard: 'hblack', hair: 'hblack' },
  angel: { robe: 'snow', sash: 'gold', beard: null, wings: true, glow: 0.8, hair: 'yellow', skin: 'skin4', long: true },
  soldier: { robe: 'red', sash: 'dark', head: 'helmet', armor: true, spear: true, beard: null, hair: 'hblack' },
  giant: { robe: 'maroon', sash: 'dark', head: 'helmet', armor: true, spear: true, shield: true, beard: 'hblack', hair: 'hblack', scale: 1.75, skin: 'skin2' },
  priest: { robe: 'white', sash: 'purple', head: 'priest', beard: 'hgrey', hair: 'hgrey' },
  jesus: { robe: '#f1ebde', sash: 'red', hair: 'hbrown', beard: 'hbrown', long: true, skin: 'skin1' },
};

function lookFor(kind: string, o: Record<string, string>): Look {
  const L: Look = { ...DEFAULT_LOOK, ...(PRESETS[kind] ?? {}) };
  if (o.robe) L.robe = o.robe;
  if (o.sash) L.sash = o.sash;
  if (o.skin) L.skin = o.skin;
  if (o.hair) L.hair = o.hair;
  if (o.beard) L.beard = o.beard === 'none' ? null : o.beard;
  if (o.head) L.head = o.head;
  if (o.long) L.long = o.long !== '0';
  if (o.wings) L.wings = o.wings !== '0';
  if (o.staff) L.staff = o.staff !== '0';
  if (o.spear) L.spear = o.spear !== '0';
  if (o.shield) L.shield = o.shield !== '0';
  if (o.armor) L.armor = o.armor !== '0';
  return L;
}

const deg = Math.PI / 180;
const ARM = 90;

/**
 * Character art follows reference/original-video: tall column robes with a soft rounded hem,
 * thin arms in the robe colour ending in small round hands, a small oval head with a hair cap,
 * a single eye dot, a light jaw beard and a narrow belt whose ends stick out a little.
 */
export function Person({ f, t }: { f: ActorFrame; t: number }) {
  const { v, pose, opts } = f;
  if (f.kind === 'baby') return <Baby f={f} />;
  if (f.kind === 'god') return <DivineLight f={f} t={t} />;
  const L = lookFor(f.kind, opts);
  const robe = col(L.robe, '#8a5a36');
  const isPattern = robe.startsWith('url');
  const robeDark = isPattern ? '#7a4a6a' : shade(robe, -0.2);
  const armCol = isPattern ? '#8a5a7a' : shade(robe, -0.05);
  const armEdge = isPattern ? '#6a3a5a' : shade(robe, -0.28);
  const sash = col(L.sash, '#c9a274');
  const skin = col(L.skin, '#c98f63');
  const hair = col(L.hair, '#5b3a24');
  const beard = L.beard ? col(L.beard, hair) : null;
  const kneel = pose.kneel;
  const K = kneel * 70;
  const yT = -212 + K; // shoulder line
  const hw = (L.slim ? 29 : 32) + kneel * 18; // half-width at the hem
  const sw = L.slim ? 20 : 23; // half-width at the shoulders
  const walking = f.walking && pose.lie < 0.5;
  const ph = f.phase;
  const swing = walking ? Math.sin(ph) * 13 : 0;
  const bob = walking ? -Math.abs(Math.sin(ph)) * 4 : Math.sin(t * 2.1 + (v.x % 7)) * 1.1;
  const armSwing = walking ? Math.sin(ph) * 12 : 0;
  const aF = pose.armF + armSwing * (pose.armF < 40 ? 1 : 0.2);
  const aB = pose.armB - armSwing * (pose.armB < 40 ? 1 : 0.2);
  const shF = { x: 10, y: yT + 12 };
  const shB = { x: -6, y: yT + 12 };
  const handF = { x: shF.x + Math.sin(aF * deg) * ARM, y: shF.y + Math.cos(aF * deg) * ARM };
  const handB = { x: shB.x + Math.sin(aB * deg) * ARM, y: shB.y + Math.cos(aB * deg) * ARM };
  const hx = 4;
  const hy = yT - 30;
  const footY = -5;
  const sc = (v.s ?? 1) * L.scale;
  const glow = Math.max(v.glow ?? 0, L.glow);
  const beltY = yT + 94 - kneel * 30;

  const lie = pose.lie;
  const outer = `translate(${v.x},${v.y}) scale(${sc * f.flip},${sc}) rotate(${v.rot ?? 0})`;
  const lieT = lie > 0 ? `translate(0,${-34 * lie}) rotate(${-90 * lie})` : '';

  const frontArm = (
    <g>
      <line x1={shF.x} y1={shF.y} x2={handF.x} y2={handF.y} stroke={armEdge} strokeWidth={15.5} strokeLinecap="round" opacity={0.55} />
      <line x1={shF.x} y1={shF.y} x2={handF.x} y2={handF.y} stroke={armCol} strokeWidth={13} strokeLinecap="round" />
      <circle cx={handF.x} cy={handF.y} r={7.5} fill={skin} />
    </g>
  );
  const head = (
    <g transform={`rotate(${pose.tilt},${hx},${yT - 4})`}>
      {L.long && <path d={`M${hx - 24},${hy - 8} Q${hx - 30},${hy + 30} ${hx - 22},${hy + 44} L${hx - 4},${hy + 40} L${hx - 2},${hy - 6} Z`} fill={hair} />}
      <ellipse cx={hx - 4} cy={hy - 4} rx={24} ry={26} fill={hair} />
      <ellipse cx={hx + 3} cy={hy + 1} rx={21} ry={24} fill={skin} />
      <circle cx={hx + 15} cy={hy - 4} r={2.4} fill="#2a1d16" />
      {beard && (
        <path
          d={`M${hx - 8},${hy + 3} Q${hx - 4},${hy + 32} ${hx + 19},${hy + 21} L${hx + 23},${hy + 12} Q${hx + 10},${hy + 17} ${hx + 1},${hy + 5} Z`}
          fill={beard}
        />
      )}
      <g transform={`translate(${hx},${hy}) scale(0.84) translate(${-hx},${-hy})`}>
        <Headwear kind={L.head} hx={hx} hy={hy} />
      </g>
    </g>
  );

  // Column robe: rounded shoulders, nearly straight sides with a gentle flare, soft rounded hem.
  const robePath =
    `M${-sw},${yT + 18} Q${-sw},${yT - 4} ${-sw + 14},${yT - 5} L${sw - 12},${yT - 5} Q${sw + 1},${yT - 4} ${sw},${yT + 18} ` +
    `Q${sw + 3},${yT + 110} ${hw},-16 Q${hw},-3 ${hw - 12},-3 Q0,1 ${-hw + 12},-3 Q${-hw},-3 ${-hw},-16 Q${-sw - 3},${yT + 110} ${-sw},${yT + 18} Z`;

  return (
    <g transform={outer} opacity={v.o}>
      {glow > 0.01 && <circle cx={hx} cy={hy + 40} r={150} fill="url(#glowGrad)" opacity={glow} />}
      <g transform={lieT}>
        <g transform={`translate(0,${bob}) rotate(${pose.lean},0,0)`}>
          {L.wings && <Wings yT={yT} t={t} />}
          {/* feet */}
          {kneel < 0.5 ? (
            <>
              <ellipse cx={-7 + swing} cy={footY - Math.max(0, Math.cos(ph)) * (walking ? 5 : 0)} rx={12} ry={6} fill="#3b2a20" />
              <ellipse cx={11 - swing} cy={footY - Math.max(0, -Math.cos(ph)) * (walking ? 5 : 0)} rx={12} ry={6} fill="#3b2a20" />
            </>
          ) : (
            <ellipse cx={-hw - 2} cy={footY} rx={12} ry={6} fill="#3b2a20" />
          )}
          {/* staff (held in back hand) */}
          {L.staff && (
            <g stroke="#6e4e30" strokeWidth={6} strokeLinecap="round" fill="none">
              <line x1={handB.x} y1={handB.y - 110} x2={handB.x} y2={-4} />
              <path d={`M${handB.x},${handB.y - 110} q0,-24 16,-24 q14,0 12,16`} />
            </g>
          )}
          {/* back arm */}
          <line x1={shB.x} y1={shB.y} x2={handB.x} y2={handB.y} stroke={robeDark} strokeWidth={12} strokeLinecap="round" />
          <circle cx={handB.x} cy={handB.y} r={7} fill={shade(skin, -0.1)} />
          {/* robe */}
          <path d={robePath} fill={robe} />
          {/* soft fold shadow on the back half */}
          {!isPattern && (
            <path d={`M${-sw + 4},${yT + 24} Q${-sw + 2},${yT + 120} ${-hw + 6},-8 L${-hw + 22},-6 Q${-8},${yT + 120} ${-sw + 12},${yT + 24} Z`} fill={robeDark} opacity={0.18} />
          )}
          {/* neck */}
          <rect x={hx - 6} y={yT - 14} width={12} height={12} fill={shade(skin, -0.1)} />
          {L.armor && (
            <path d={`M${-sw + 1},${yT + 4} L${sw - 1},${yT + 4} L${sw + 3},${yT + 86} L${-sw - 3},${yT + 86} Z`} fill="#9c7a3c" />
          )}
          {/* belt with ends that stick out a little */}
          <rect x={-sw - 8} y={beltY - 4} width={sw * 2 + 16} height={8} rx={4} fill={sash} transform={`rotate(-3,0,${beltY})`} />
          <circle cx={sw - 2} cy={beltY} r={5.5} fill={shade(sash, -0.15)} />
          {L.shield && <circle cx={-10} cy={yT + 100} r={38} fill="#b08a44" stroke="#7a5c26" strokeWidth={5} />}
          {aF > 115 && frontArm}
          {head}
          {/* front arm */}
          {L.spear && (
            <g>
              <line x1={handF.x} y1={handF.y + 50} x2={handF.x + 4} y2={handF.y - 175} stroke="#6e4e30" strokeWidth={6} strokeLinecap="round" />
              <path d={`M${handF.x - 6},${handF.y - 170} L${handF.x + 4},${handF.y - 205} L${handF.x + 14},${handF.y - 170} Z`} fill="#b9b8b0" />
            </g>
          )}
          {aF <= 115 && frontArm}
          {opts.item && <HeldItem item={opts.item} x={handF.x} y={handF.y} t={t} />}
        </g>
      </g>
    </g>
  );
}

function Headwear({ kind, hx, hy }: { kind: string; hx: number; hy: number }) {
  if (!kind || kind === 'none') return null;
  const [k, c] = kind.split(':');
  if (k === 'cloth' || k === 'veil' || k === 'crownveil') {
    const color = col(c, k === 'cloth' ? '#e4dccb' : '#efe2c4');
    const drop = k === 'cloth' ? 46 : 64;
    return (
      <g>
        <path
          d={`M${hx - 36},${hy + drop} L${hx - 33},${hy - 6} Q${hx - 30},${hy - 36} ${hx + 2},${hy - 35} Q${hx + 31},${hy - 34} ${hx + 32},${hy - 6} L${hx + 22},${hy - 10} Q${hx + 2},${hy - 23} ${hx - 14},${hy - 6} L${hx - 12},${hy + drop - 4} Z`}
          fill={color}
        />
        {k === 'cloth' && (
          <path d={`M${hx - 30},${hy - 15} Q${hx + 2},${hy - 27} ${hx + 31},${hy - 13}`} stroke={shade(color, -0.35)} strokeWidth={5} fill="none" />
        )}
        {k === 'crownveil' && <Crown hx={hx} hy={hy - 8} />}
      </g>
    );
  }
  if (k === 'band') return <path d={`M${hx - 29},${hy - 10} Q${hx + 2},${hy - 22} ${hx + 29},${hy - 8}`} stroke={col(c, '#a9452f')} strokeWidth={6} fill="none" />;
  if (k === 'crown') return <Crown hx={hx} hy={hy} />;
  if (k === 'helmet')
    return (
      <g>
        <path d={`M${hx - 31},${hy + 2} Q${hx - 30},${hy - 38} ${hx + 2},${hy - 38} Q${hx + 32},${hy - 36} ${hx + 31},${hy - 2} L${hx + 20},${hy - 6} L${hx + 20},${hy - 14} L${hx - 18},${hy - 14} L${hx - 18},${hy + 10} Z`} fill="#a88a4a" />
        <path d={`M${hx - 24},${hy - 34} Q${hx + 2},${hy - 66} ${hx + 26},${hy - 34}`} stroke="#a9452f" strokeWidth={10} fill="none" />
      </g>
    );
  if (k === 'priest')
    return (
      <g>
        <rect x={hx - 22} y={hy - 74} width={44} height={52} rx={14} fill="#f3eee2" />
        <rect x={hx - 22} y={hy - 34} width={44} height={8} fill="#d0a043" />
      </g>
    );
  if (k === 'halo') return <ellipse cx={hx} cy={hy - 34} rx={26} ry={7} fill="none" stroke="#f5d77a" strokeWidth={5} />;
  return null;
}

function Crown({ hx, hy }: { hx: number; hy: number }) {
  return (
    <g>
      <path
        d={`M${hx - 21},${hy - 20} L${hx - 24},${hy - 46} L${hx - 12},${hy - 33} L${hx},${hy - 50} L${hx + 12},${hy - 33} L${hx + 24},${hy - 46} L${hx + 21},${hy - 20} Z`}
        fill="#e0b440"
        stroke="#a67c1c"
        strokeWidth={2}
      />
      <circle cx={hx} cy={hy - 27} r={4} fill="#b8332c" />
    </g>
  );
}

function Wings({ yT, t }: { yT: number; t: number }) {
  const a = Math.sin(t * 2.4) * 7;
  const wing = (
    <path d={`M0,${yT + 24} Q-70,${yT - 70} -128,${yT - 20} Q-110,${yT + 30} -60,${yT + 70} Q-30,${yT + 80} 0,${yT + 70} Z`} fill="#fbf6e8" stroke="#e6dcc0" strokeWidth={3} />
  );
  return (
    <g>
      <g transform={`rotate(${a + 8},0,${yT + 30})`} opacity={0.85}>{wing}</g>
      <g transform={`rotate(${-a},0,${yT + 30})`}>{wing}</g>
    </g>
  );
}

function Baby({ f }: { f: ActorFrame }) {
  const { v } = f;
  return (
    <g transform={`translate(${v.x},${v.y}) scale(${v.s * f.flip},${v.s}) rotate(${v.rot})`} opacity={v.o}>
      {v.glow > 0.01 && <circle cx={0} cy={-20} r={90} fill="url(#glowGrad)" opacity={v.glow} />}
      <ellipse cx={-6} cy={-18} rx={38} ry={17} fill={col(f.opts.robe, '#f3ead6')} />
      <path d="M-40,-18 Q-30,-34 -6,-30" stroke="#d9cdb0" strokeWidth={3} fill="none" />
      <circle cx={30} cy={-24} r={15} fill={col(f.opts.skin, '#d8a57c')} />
      <path d="M18,-34 Q30,-44 44,-30" stroke="#5b3a24" strokeWidth={5} fill="none" />
    </g>
  );
}

function DivineLight({ f, t }: { f: ActorFrame; t: number }) {
  const { v } = f;
  const r = 90;
  return (
    <g transform={`translate(${v.x},${v.y}) scale(${v.s})`} opacity={v.o}>
      <g transform={`rotate(${t * 6})`} opacity={0.5}>
        {Array.from({ length: 16 }).map((_, i) => (
          <path key={i} d={`M0,0 L${-14},${-r * 3.2} L${14},${-r * 3.2} Z`} fill="#fff3c4" transform={`rotate(${i * 22.5})`} opacity={0.55} />
        ))}
      </g>
      <circle r={r * 2.2} fill="url(#glowGrad)" />
      <circle r={r * 0.55} fill="#fffbe9" />
    </g>
  );
}
