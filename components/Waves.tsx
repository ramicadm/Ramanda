// Coastal wave shapes. Pure SVG + CSS, no JavaScript.
const TILE =
  "C240,92 480,28 720,60 C960,92 1200,28 1440,60";

function wavePath(y = 60) {
  // Two identical 1440-wide tiles so the drift loops seamlessly.
  const shift = (d: string, dy: number) => d.replace(/(\d+),(\d+)/g, (_, x, yy) => `${x},${Number(yy) + dy}`);
  const t = shift(TILE, y - 60);
  const t2 = t.replace(/(\d+),/g, (_, x) => `${Number(x) + 1440},`);
  return `M0,${y} ${t} ${t2} L2880,120 L0,120 Z`;
}

/** Three drifting wave layers for the bottom of the banner. */
export function HeroWaves() {
  return (
    <div className="hero-waves" aria-hidden="true">
      <svg className="wave wave-back" viewBox="0 0 2880 120" preserveAspectRatio="none">
        <path d={wavePath(48)} />
      </svg>
      <svg className="wave wave-mid" viewBox="0 0 2880 120" preserveAspectRatio="none">
        <path d={wavePath(62)} />
      </svg>
      <svg className="wave wave-front" viewBox="0 0 2880 120" preserveAspectRatio="none">
        <path d={wavePath(76)} />
      </svg>
    </div>
  );
}

/** A soft wave edge between two sections. `flip` puts it on top of a section. */
export function WaveEdge({ color, flip = false, className = "" }: { color: string; flip?: boolean; className?: string }) {
  return (
    <div className={`wave-edge ${flip ? "wave-edge-top" : ""} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
        <path d={wavePath(60)} style={{ fill: color }} />
      </svg>
    </div>
  );
}

/** Small hand-drawn style wave line used as a divider. */
export function Squiggle() {
  return (
    <svg className="squiggle" viewBox="0 0 120 16" aria-hidden="true">
      <path d="M2 8 C 12 0, 22 0, 32 8 S 52 16, 62 8 S 82 0, 92 8 S 112 16, 118 8" />
    </svg>
  );
}
