/** Named colours usable anywhere a colour is expected in the DSL (robe=blue, sash=gold ...). */
export const NAMED: Record<string, string> = {
  blue: '#3f6e9a',
  navy: '#2f3f66',
  sky: '#6fa3c9',
  teal: '#3e7f7a',
  green: '#5f7f3e',
  olive: '#7d7a3a',
  red: '#a9452f',
  maroon: '#7a2f35',
  orange: '#c9702e',
  rust: '#9c4f2c',
  brown: '#8a5a36',
  dark: '#4a3426',
  tan: '#c9a274',
  cream: '#efe2c4',
  white: '#ece6d6',
  snow: '#fbf8f0',
  grey: '#8b8a86',
  black: '#2b2622',
  purple: '#6b4a7e',
  plum: '#5a3352',
  pink: '#c87a8a',
  gold: '#d0a043',
  yellow: '#e0b84a',
  // skin tones
  skin1: '#c98f63',
  skin2: '#b47a52',
  skin3: '#8f5c3b',
  skin4: '#d8a57c',
  // hair
  hblack: '#2a1d16',
  hbrown: '#5b3a24',
  hgrey: '#b9b3a8',
  hwhite: '#e9e5dc',
  hred: '#8a3d1f',
};

export function col(v: string | undefined, fallback: string): string {
  if (!v) return fallback;
  if (v.startsWith('#') || v.startsWith('url(')) return v;
  return NAMED[v] ?? fallback;
}

function hexToRgb(h: string) {
  const s = h.replace('#', '');
  const n = parseInt(s.length === 3 ? s.split('').map((c) => c + c).join('') : s, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbToHex(r: number, g: number, b: number) {
  const c = (x: number) => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0');
  return '#' + c(r) + c(g) + c(b);
}
/** amt < 0 darkens, > 0 lightens (−1..1) */
export function shade(hex: string, amt: number) {
  if (!hex.startsWith('#')) return hex;
  const [r, g, b] = hexToRgb(hex);
  const f = (c: number) => (amt < 0 ? c * (1 + amt) : c + (255 - c) * amt);
  return rgbToHex(f(r), f(g), f(b));
}
export function mix(a: string, b: string, t: number) {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  return rgbToHex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t);
}

/** Deterministic pseudo-random generator (so scenes look the same every frame). */
export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 100000) / 100000;
  };
}
