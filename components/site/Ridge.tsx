/** A band of hills that joins one section of a page to the next. Same wave shape as the story backgrounds. `flip` hangs it from the top. */
function wave(y0: number, amp: number, phase: number) {
  let d = `M0,120 L0,${y0}`;
  for (let x = 0; x <= 1440; x += 24) {
    const y = y0 - amp * (0.6 * Math.sin(x * 0.0052 + phase) + 0.3 * Math.sin(x * 0.012 + phase * 1.7) + 0.1 * Math.sin(x * 0.027 + phase));
    d += ` L${x},${y.toFixed(1)}`;
  }
  return d + ' L1440,120 Z';
}

export function Ridge({ far, near, phase = 0, flip = false }: { far: string; near: string; phase?: number; flip?: boolean }) {
  return (
    <svg className={`ridge${flip ? ' flip' : ''}`} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
      <path d={wave(48, 34, phase + 2)} style={{ fill: far }} />
      <path d={wave(84, 24, phase)} style={{ fill: near }} />
    </svg>
  );
}
