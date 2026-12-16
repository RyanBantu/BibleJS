import React, { useId } from 'react';
import type { Story, Timeline } from '@/lib/engine/types';
import { compileScene, evalActor, evalCam, evalSky, fxLevel } from '@/lib/engine/compile';
import { RULES, sceneAt } from '@/lib/engine/timeline';
import { Background, blendSky } from './Background';
import { Person } from './Person';
import { Animal } from './Animals';
import { Prop } from './Props';
import { Effect, BACK_FX } from './Effects';

/**
 * Renders one frame of a story at global time T (seconds). Pure: same T -> same picture,
 * so the player can pause, seek and scrub freely.
 */
export function Stage({ story, tl, T, chrome = true, className, theEnd = 'The End' }: { story: Story; tl: Timeline; T: number; chrome?: boolean; className?: string; theEnd?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const st = sceneAt(tl, T);
  const scene = story.scenes[st.index];
  const dur = st.end - st.start;
  const t = Math.max(0, T - st.start);
  const c = compileScene(scene, dur);
  const [sa, sb, sm] = evalSky(c, t);
  const sky = blendSky(sa, sb, sm);
  const cam = evalCam(c, t);
  const actors = c.actors.map((a) => evalActor(a, t)).sort((p, q) => p.z - q.z || p.v.y - q.v.y);
  const fx = c.fx.map((f) => ({ f, L: fxLevel(f, t, dur), p: Math.max(0, Math.min(1, (t - f.t0) / Math.max(0.001, f.t1 - f.t0))) })).filter((x) => x.L > 0 || (x.f.name === 'flood' && t >= x.f.t0));
  const quake = fx.find((x) => x.f.name === 'quake');
  const qx = quake ? Math.sin(t * 50) * 10 * quake.L : 0;
  const qy = quake ? Math.cos(t * 43) * 6 * quake.L : 0;
  const camT = `translate(${960 + qx},${540 + qy}) scale(${cam.z}) translate(${-cam.cx},${-cam.cy})`;

  // fades between scenes
  const fadeIn = st.index === 0 ? 1.0 : 0.4;
  const isLast = st.index === story.scenes.length - 1;
  let black = Math.max(0, 1 - t / fadeIn);
  if (!isLast) black = Math.max(black, 1 - (dur - t) / 0.35);
  else black = Math.max(black, 1 - (tl.duration - T) / 0.8);
  black = Math.max(0, Math.min(1, black));

  const titleO = st.index === 0 ? Math.max(0, Math.min(1, (t - 0.3) / 0.6, (RULES.intro + 1.6 - t) / 0.6)) : 0;
  const endO = isLast ? Math.max(0, Math.min(1, (T - (tl.duration - RULES.outro + 0.2)) / 0.6)) : 0;

  return (
    <svg viewBox="0 0 1920 1080" className={className} preserveAspectRatio="xMidYMid slice" style={{ display: 'block', width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="glowGrad">
          <stop offset="0" stopColor="#fff8dc" stopOpacity="0.95" />
          <stop offset="0.4" stopColor="#ffe9a8" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sunGlow">
          <stop offset="0" stopColor="#fff6d8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff6d8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="fireGlow">
          <stop offset="0" stopColor="#ffb347" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ff8c2a" stopOpacity="0" />
        </radialGradient>
        <pattern id="coatStripes" width="24" height="120" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
          <rect width="6" height="120" x="0" fill="#c0392b" />
          <rect width="6" height="120" x="6" fill="#e0b84a" />
          <rect width="6" height="120" x="12" fill="#3f6e9a" />
          <rect width="6" height="120" x="18" fill="#5f9142" />
        </pattern>
      </defs>
      <g transform={camT}>
        <Background bg={scene.bg} sky={sky} t={t} uid={uid} />
        {sky.ta > 0 && <rect x={-2000} y={-2000} width={6000} height={6000} fill={sky.tint} opacity={sky.ta * 0.6} />}
        {fx.filter((x) => BACK_FX.has(x.f.name)).map((x, i) => <Effect key={'b' + i} {...x} t={t} />)}
        {actors.map((a) =>
          a.cat === 'person' ? <Person key={a.id} f={a} t={t} /> : a.cat === 'animal' ? <Animal key={a.id} f={a} t={t} /> : <Prop key={a.id} f={a} t={t} />,
        )}
        {sky.ta > 0 && <rect x={-2000} y={-2000} width={6000} height={6000} fill={sky.tint} opacity={sky.ta * 0.4} />}
        {fx.filter((x) => !BACK_FX.has(x.f.name)).map((x, i) => <Effect key={'f' + i} {...x} t={t} />)}
        {c.labels.map((lb, i) => {
          const a = actors.find((q) => q.id === lb.target);
          if (!a || t < lb.t0 || t > lb.t1) return null;
          const o = Math.min(1, (t - lb.t0) / 0.4, (lb.t1 - t) / 0.4);
          const h = (a.cat === 'person' ? 300 : 220) * a.v.s * (a.kind === 'child' ? 0.64 : a.kind === 'giant' ? 1.75 : 1);
          const w = lb.text.length * 17 + 36;
          return (
            <g key={i} opacity={o} transform={`translate(${a.v.x},${a.v.y - h - 30})`}>
              <rect x={-w / 2} y={-30} width={w} height={44} rx={8} fill="#3a2a20" opacity={0.85} />
              <text x={0} y={0} textAnchor="middle" fontSize={28} fill="#f6ead0" fontFamily="Georgia, serif" fontWeight="bold">{lb.text}</text>
            </g>
          );
        })}
      </g>
      {chrome && titleO > 0 && (
        <g opacity={titleO}>
          <rect x={0} y={0} width={1920} height={1080} fill="#1a120c" opacity={0.25} />
          <text x={960} y={470} textAnchor="middle" fontSize={Math.min(104, Math.round((104 * 28) / story.title.length))} fill="#fff6e0" fontFamily="Georgia, serif" fontWeight="bold" stroke="#3a2a20" strokeWidth={3} paintOrder="stroke">{story.title}</text>
          <text x={960} y={545} textAnchor="middle" fontSize={40} fill="#f3dfb0" fontFamily="Georgia, serif" fontStyle="italic">{story.ref}</text>
        </g>
      )}
      {chrome && endO > 0 && (
        <g opacity={endO}>
          <rect x={0} y={0} width={1920} height={1080} fill="#1a120c" opacity={0.45} />
          <text x={960} y={500} textAnchor="middle" fontSize={96} fill="#fff6e0" fontFamily="Georgia, serif" fontWeight="bold">{theEnd}</text>
          <text x={960} y={570} textAnchor="middle" fontSize={38} fill="#f3dfb0" fontFamily="Georgia, serif" fontStyle="italic">{story.ref}</text>
        </g>
      )}
      {black > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#000" opacity={black} />}
    </svg>
  );
}
