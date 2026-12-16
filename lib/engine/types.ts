/**
 * A story is plain data: narration lines + stage directions.
 * See README.md ("Writing a story") for the full DSL reference.
 */
export type Scene = {
  /** Terrain/background: desert, hills, garden, field, sea, shore, river, city, mountain,
   *  palace, room, temple, den, deep, void */
  bg: string;
  /** Sky palette: day, morning, golden, dusk, night, storm, dark, dawn, heaven, void */
  sky?: string;
  /** Narration, one subtitle per line. Scene length is driven by these lines. */
  lines: string[];
  /** Cast: id -> "kind key=value key=value" */
  cast?: Record<string, string>;
  /** Stage directions, one per line: "target verb t0 t1 args..." (t = 0..1 of the scene) */
  do?: string;
};

export type Story = {
  id: string;
  title: string;
  /** Scripture reference shown on cards and the end card */
  ref: string;
  testament: 'old' | 'new';
  blurb: string;
  /** Which scene (and fraction) to use for the thumbnail */
  cover?: [number, number];
  scenes: Scene[];
};

export type LineTiming = { start: number; end: number; text: string; scene: number; index: number };
export type SceneTiming = { start: number; end: number; index: number };
export type Timeline = { duration: number; scenes: SceneTiming[]; lines: LineTiming[] };
