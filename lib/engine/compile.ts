import type { Scene } from './types';

export const GROUND = 800;

export const PERSON_KINDS = new Set([
  'man', 'woman', 'child', 'boy', 'girl', 'baby', 'king', 'queen', 'angel', 'soldier',
  'giant', 'priest', 'jesus', 'elder', 'shepherd', 'god',
]);
export const ANIMAL_KINDS = new Set([
  'sheep', 'lamb', 'donkey', 'camel', 'lion', 'ox', 'pig', 'dove', 'bird', 'raven',
  'fish', 'bigfish', 'snake', 'goat', 'horse', 'elephant', 'giraffe', 'rabbit', 'whale',
]);

/** Pose = arm angles (0 = hanging, 90 = straight forward, 180 = straight up) + body. */
export type PoseParams = {
  armF: number; armB: number; lean: number; kneel: number; lie: number; tilt: number;
};
export const POSES: Record<string, PoseParams> = {
  stand: { armF: 8, armB: -6, lean: 0, kneel: 0, lie: 0, tilt: 0 },
  armsup: { armF: 155, armB: 145, lean: -4, kneel: 0, lie: 0, tilt: -10 },
  pray: { armF: 62, armB: 58, lean: 4, kneel: 0, lie: 0, tilt: 14 },
  kneel: { armF: 20, armB: 10, lean: 6, kneel: 1, lie: 0, tilt: 8 },
  kneelpray: { armF: 64, armB: 60, lean: 8, kneel: 1, lie: 0, tilt: 16 },
  kneelup: { armF: 140, armB: 130, lean: -6, kneel: 1, lie: 0, tilt: -14 },
  sit: { armF: 30, armB: 20, lean: 0, kneel: 1, lie: 0, tilt: 0 },
  lie: { armF: 10, armB: 0, lean: 0, kneel: 0, lie: 1, tilt: 0 },
  point: { armF: 92, armB: -6, lean: 2, kneel: 0, lie: 0, tilt: 0 },
  pointup: { armF: 150, armB: -6, lean: -2, kneel: 0, lie: 0, tilt: -10 },
  wave: { armF: 150, armB: -6, lean: 0, kneel: 0, lie: 0, tilt: 0 },
  hold: { armF: 78, armB: 72, lean: 2, kneel: 0, lie: 0, tilt: 4 },
  carry: { armF: 165, armB: 160, lean: 0, kneel: 0, lie: 0, tilt: 0 },
  reach: { armF: 88, armB: 80, lean: 7, kneel: 0, lie: 0, tilt: 6 },
  bless: { armF: 120, armB: 105, lean: 0, kneel: 0, lie: 0, tilt: -4 },
  hug: { armF: 92, armB: 96, lean: 8, kneel: 0, lie: 0, tilt: 6 },
  bow: { armF: 30, armB: 20, lean: 12, kneel: 0, lie: 0, tilt: 18 },
  sad: { armF: 4, armB: -2, lean: 6, kneel: 0, lie: 0, tilt: 22 },
  cower: { armF: 140, armB: 125, lean: -10, kneel: 0.45, lie: 0, tilt: 10 },
  throw: { armF: 175, armB: 20, lean: -8, kneel: 0, lie: 0, tilt: -6 },
  sling: { armF: 120, armB: 30, lean: -4, kneel: 0, lie: 0, tilt: -4 },
  cheer: { armF: 160, armB: 140, lean: 0, kneel: 0, lie: 0, tilt: -6 },
  shrug: { armF: 50, armB: 45, lean: 0, kneel: 0, lie: 0, tilt: 0 },
  fall: { armF: 120, armB: 110, lean: 0, kneel: 0, lie: 1, tilt: 0 },
  cross: { armF: 90, armB: 90, lean: 0, kneel: 0, lie: 0, tilt: 22 },
  dig: { armF: 70, armB: 60, lean: 12, kneel: 0, lie: 0, tilt: 10 },
  row: { armF: 70, armB: 70, lean: 6, kneel: 0.6, lie: 0, tilt: 0 },
  sleep: { armF: 10, armB: 0, lean: 0, kneel: 0, lie: 1, tilt: 0 },
  sitpray: { armF: 64, armB: 60, lean: 6, kneel: 1, lie: 0, tilt: 16 },
};
const POSE_KEYS: (keyof PoseParams)[] = ['armF', 'armB', 'lean', 'kneel', 'lie', 'tilt'];
const POSE_BLEND = 0.45;

type Seg = { prop: string; t0: number; t1: number; to?: number; delta?: number; walk?: boolean; ease: string; keepFace?: boolean };
type Ev = { t: number; v: string };
type Win = { t0: number; t1: number; h?: number };

export type ActorDef = {
  id: string;
  kind: string;
  cat: 'person' | 'animal' | 'prop';
  opts: Record<string, string>;
  init: Record<string, number>;
  segs: Seg[];
  poses: Ev[];
  faces: Ev[];
  jumps: Win[];
  shakes: Win[];
  z: number;
  order: number;
};

export type FxDef = { name: string; t0: number; t1: number; opts: Record<string, string> };
export type LabelDef = { target: string; t0: number; t1: number; text: string };
export type Compiled = {
  scene: Scene;
  dur: number;
  actors: ActorDef[];
  cam: Seg[];
  skies: { t0: number; t1: number; to: string }[];
  fx: FxDef[];
  labels: LabelDef[];
};

export type ActorFrame = {
  id: string;
  kind: string;
  cat: ActorDef['cat'];
  opts: Record<string, string>;
  v: Record<string, number>; // x, y, s, o, rot, glow + custom numeric params
  flip: number; // 1 facing right, -1 facing left
  pose: PoseParams;
  walking: boolean;
  phase: number;
  z: number;
};

const ease = {
  linear: (p: number) => p,
  inout: (p: number) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2),
  out: (p: number) => 1 - (1 - p) * (1 - p),
  in: (p: number) => p * p,
  walk: (p: number) => {
    // gentle start/stop, mostly constant speed
    const a = 0.12;
    if (p < a) return (p * p) / (2 * a) / (1 - a);
    if (p > 1 - a) return 1 - ((1 - p) * (1 - p)) / (2 * a) / (1 - a);
    return (p - a / 2) / (1 - a);
  },
} as Record<string, (p: number) => number>;

function parseOpts(tokens: string[]) {
  const o: Record<string, string> = {};
  for (const tk of tokens) {
    const i = tk.indexOf('=');
    if (i > 0) o[tk.slice(0, i)] = tk.slice(i + 1);
    else o[tk] = '1';
  }
  return o;
}

const DEFAULTS: Record<string, Record<string, number>> = {};
const NUM_KEYS = new Set(['x', 'y', 's', 'o', 'rot', 'glow', 'z']);

const cache = new WeakMap<Scene, Map<number, Compiled>>();

export function compileScene(scene: Scene, dur: number): Compiled {
  let m = cache.get(scene);
  if (!m) cache.set(scene, (m = new Map()));
  const key = Math.round(dur * 100);
  const hit = m.get(key);
  if (hit) return hit;
  const c = doCompile(scene, dur);
  m.set(key, c);
  return c;
}

function num(v: string | undefined, d: number) {
  if (v === undefined || v === '-' || v === '') return d;
  const n = parseFloat(v);
  return isNaN(n) ? d : n;
}

function doCompile(scene: Scene, dur: number): Compiled {
  const T = (f: string) => {
    // times are fractions of the scene (0..1); "3s" means absolute seconds
    if (f.endsWith('s')) return parseFloat(f);
    return Math.max(0, Math.min(1, parseFloat(f))) * dur;
  };
  const actors: ActorDef[] = [];
  const byId: Record<string, ActorDef> = {};
  let order = 0;
  for (const [id, spec] of Object.entries(scene.cast ?? {})) {
    const toks = spec.trim().split(/\s+/);
    const kind = toks[0];
    const opts = parseOpts(toks.slice(1));
    const cat = PERSON_KINDS.has(kind) ? 'person' : ANIMAL_KINDS.has(kind) ? 'animal' : 'prop';
    const init: Record<string, number> = {
      x: 960, y: GROUND, s: 1, o: 1, rot: 0, glow: 0, ...(DEFAULTS[kind] ?? {}),
    };
    for (const [k, v] of Object.entries(opts)) {
      const n = parseFloat(v);
      if (NUM_KEYS.has(k) || (!isNaN(n) && /^-?[\d.]+$/.test(v))) init[k] = n;
    }
    if (opts.f === 'l') init.flip = -1;
    const a: ActorDef = {
      id, kind, cat, opts, init, segs: [], poses: [], faces: [], jumps: [], shakes: [],
      z: init.z ?? 0, order: order++,
    };
    if (opts.pose) a.poses.push({ t: -10, v: opts.pose });
    actors.push(a);
    byId[id] = a;
  }

  const cam: Seg[] = [];
  const skies: Compiled['skies'] = [];
  const fx: FxDef[] = [];
  const labels: LabelDef[] = [];

  const lines = (scene.do ?? '').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('//'));
  for (const line of lines) {
    const tk = line.split(/\s+/);
    const [target, verb] = tk;
    try {
      if (target === 'cam') {
        // cam t0 t1 zoom cx cy
        const t0 = T(tk[1]), t1 = T(tk[2]);
        cam.push({ prop: 'z', t0, t1, to: num(tk[3], 1), ease: 'inout' });
        if (tk[4]) cam.push({ prop: 'cx', t0, t1, to: num(tk[4], 960), ease: 'inout' });
        if (tk[5]) cam.push({ prop: 'cy', t0, t1, to: num(tk[5], 540), ease: 'inout' });
        continue;
      }
      if (target === 'sky') {
        skies.push({ t0: T(tk[1]), t1: T(tk[2]), to: tk[3] });
        continue;
      }
      if (target === 'fx') {
        fx.push({ name: tk[1], t0: T(tk[2]), t1: T(tk[3]), opts: parseOpts(tk.slice(4)) });
        continue;
      }
      const a = byId[target];
      if (!a) {
        if (typeof console !== 'undefined') console.warn('[scene] unknown actor', target, 'in:', line);
        continue;
      }
      const t0 = T(tk[2]);
      const t1 = tk[3] !== undefined ? T(tk[3]) : t0;
      switch (verb) {
        case 'walk':
        case 'run':
          a.segs.push({ prop: 'x', t0, t1, to: num(tk[4], a.init.x), walk: true, ease: 'walk', keepFace: tk.includes('back') });
          if (tk[5] && tk[5] !== 'back' && tk[5] !== '-') a.segs.push({ prop: 'y', t0, t1, to: num(tk[5], GROUND), ease: 'walk' });
          break;
        case 'move':
        case 'fly':
          if (tk[4] !== '-') a.segs.push({ prop: 'x', t0, t1, to: num(tk[4], a.init.x), ease: 'inout', walk: verb === 'fly' ? false : undefined });
          if (tk[5] !== undefined && tk[5] !== '-') a.segs.push({ prop: 'y', t0, t1, to: num(tk[5], GROUND), ease: 'inout' });
          if (verb === 'fly' && tk[4] !== '-') a.faces.push({ t: t0, v: 'auto:' + tk[4] });
          break;
        case 'by':
          if (tk[4] !== '-') a.segs.push({ prop: 'x', t0, t1, delta: num(tk[4], 0), ease: 'inout' });
          if (tk[5] !== undefined && tk[5] !== '-') a.segs.push({ prop: 'y', t0, t1, delta: num(tk[5], 0), ease: 'inout' });
          break;
        case 'in':
          a.segs.push({ prop: 'o', t0, t1: t1 === t0 ? t0 + 0.6 : t1, to: 1, ease: 'inout' });
          break;
        case 'out':
          a.segs.push({ prop: 'o', t0, t1: t1 === t0 ? t0 + 0.6 : t1, to: 0, ease: 'inout' });
          break;
        case 'fade':
          a.segs.push({ prop: 'o', t0, t1, to: num(tk[4], 1), ease: 'inout' });
          break;
        case 'pose':
          a.poses.push({ t: t0, v: tk[3] });
          break;
        case 'face':
          a.faces.push({ t: t0, v: tk[3] });
          break;
        case 'scale':
        case 'grow':
          a.segs.push({ prop: 's', t0, t1, to: num(tk[4], 1), ease: verb === 'grow' ? 'out' : 'inout' });
          break;
        case 'rot':
        case 'spin':
          a.segs.push({ prop: 'rot', t0, t1, to: num(tk[4], 0), ease: 'inout' });
          break;
        case 'glow':
          a.segs.push({ prop: 'glow', t0, t1: t1 === t0 ? t0 + 0.8 : t1, to: num(tk[4], 1), ease: 'inout' });
          break;
        case 'set':
          a.segs.push({ prop: tk[4], t0, t1, to: num(tk[5], 0), ease: tk[6] ?? 'inout' });
          break;
        case 'jump':
          a.jumps.push({ t0, t1: t1 === t0 ? t0 + 0.5 : t1, h: num(tk[4], 40) });
          break;
        case 'shake':
          a.shakes.push({ t0, t1: t1 === t0 ? t0 + 0.5 : t1, h: num(tk[4], 6) });
          break;
        case 'label': {
          // Words after the times; but times can be single → detect
          const words = tk.slice(4).join(' ').replace(/_/g, ' ');
          labels.push({ target, t0, t1, text: words });
          break;
        }
        default:
          if (typeof console !== 'undefined') console.warn('[scene] unknown verb', verb, 'in:', line);
      }
    } catch (e) {
      if (typeof console !== 'undefined') console.warn('[scene] bad line', line, e);
    }
  }
  for (const a of actors) {
    a.segs.sort((p, q) => p.t0 - q.t0);
    a.poses.sort((p, q) => p.t - q.t);
    a.faces.sort((p, q) => p.t - q.t);
  }
  return { scene, dur, actors, cam, skies, fx, labels };
}

function evalSegs(segs: Seg[], prop: string, init: number, t: number, info?: { walking: boolean; phase: number; faceT: number; faceV: number }) {
  let v = init;
  for (const s of segs) {
    if (s.prop !== prop) continue;
    if (t < s.t0) break;
    const start = v;
    const target = s.delta !== undefined ? start + s.delta : (s.to as number);
    if (t >= s.t1) {
      v = target;
      if (info && s.walk && !s.keepFace && target !== start) {
        info.faceT = s.t0;
        info.faceV = target > start ? 1 : -1;
      }
      continue;
    }
    const p = s.t1 > s.t0 ? (t - s.t0) / (s.t1 - s.t0) : 1;
    v = start + (target - start) * (ease[s.ease] ?? ease.inout)(p);
    if (info && s.walk) {
      info.walking = target !== start;
      info.phase = Math.abs(v - start) / 34;
      if (!s.keepFace && target !== start) {
        info.faceT = s.t0;
        info.faceV = target > start ? 1 : -1;
      }
    }
    break;
  }
  return v;
}

export function poseAt(a: ActorDef, t: number): PoseParams {
  const evs = a.poses;
  let cur: PoseParams = POSES.stand;
  let prev: PoseParams = POSES.stand;
  let since = 99;
  for (const e of evs) {
    if (e.t > t) break;
    prev = cur;
    cur = POSES[e.v] ?? POSES.stand;
    since = t - e.t;
  }
  const p = Math.min(1, since / POSE_BLEND);
  const k = ease.inout(p);
  const out = {} as PoseParams;
  for (const key of POSE_KEYS) out[key] = prev[key] + (cur[key] - prev[key]) * k;
  return out;
}

export function evalActor(a: ActorDef, t: number): ActorFrame {
  const v: Record<string, number> = { ...a.init };
  const props = new Set(a.segs.map((s) => s.prop));
  const info = { walking: false, phase: 0, faceT: -1, faceV: 0 };
  for (const p of props) v[p] = evalSegs(a.segs, p, a.init[p] ?? (p === 'o' || p === 's' ? 1 : 0), t, p === 'x' ? info : undefined);

  // facing: initial, then latest of (walk direction, explicit face events)
  let flip = a.init.flip ?? 1;
  let lastT = -Infinity;
  for (const e of a.faces) {
    if (e.t > t) break;
    if (e.v.startsWith('auto:')) {
      const tx = parseFloat(e.v.slice(5));
      const x0 = evalSegs(a.segs, 'x', a.init.x, e.t);
      if (tx !== x0) flip = tx > x0 ? 1 : -1;
    } else flip = e.v === 'l' ? -1 : 1;
    lastT = e.t;
  }
  if (info.faceT >= 0 && info.faceT >= lastT) flip = info.faceV;

  let dy = 0;
  for (const j of a.jumps) if (t > j.t0 && t < j.t1) dy -= Math.sin(((t - j.t0) / (j.t1 - j.t0)) * Math.PI) * (j.h ?? 40);
  let dx = 0;
  for (const s of a.shakes) if (t > s.t0 && t < s.t1) dx += Math.sin(t * 42) * (s.h ?? 6);
  v.y += dy;
  v.x += dx;
  if (a.opts.bob) v.y += Math.sin(t * 1.6 + a.order) * num(a.opts.bob, 6);

  return {
    id: a.id, kind: a.kind, cat: a.cat, opts: a.opts, v, flip,
    pose: a.cat === 'person' ? poseAt(a, t) : POSES.stand,
    walking: info.walking, phase: info.phase, z: a.z,
  };
}

export function evalCam(c: Compiled, t: number) {
  return {
    z: evalSegs(c.cam, 'z', 1, t),
    cx: evalSegs(c.cam, 'cx', 960, t),
    cy: evalSegs(c.cam, 'cy', 540, t),
  };
}

/** returns [fromSky, toSky, mix] */
export function evalSky(c: Compiled, t: number): [string, string, number] {
  let cur = c.scene.sky ?? 'day';
  for (const s of c.skies) {
    if (t < s.t0) break;
    if (t >= s.t1) { cur = s.to; continue; }
    return [cur, s.to, ease.inout((t - s.t0) / Math.max(0.001, s.t1 - s.t0))];
  }
  return [cur, cur, 0];
}

/** Effect intensity with soft edges. */
export function fxLevel(f: FxDef, t: number, dur: number) {
  if (t < f.t0 || t > f.t1) return 0;
  const edge = Math.min(0.7, (f.t1 - f.t0) / 3);
  const a = f.t0 <= 0.01 ? 1 : (t - f.t0) / edge;
  const b = f.t1 >= dur - 0.01 ? 1 : (f.t1 - t) / edge;
  return Math.max(0, Math.min(1, a, b));
}
