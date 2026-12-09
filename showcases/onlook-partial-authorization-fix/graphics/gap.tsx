/* Why tests and review missed it, as one picture of the request path. The
 * tests (16 bun test files) cover only browser-side helpers. The review sees
 * the 41-line diff: the five operations it changed. Neither reaches the ~40
 * untouched operations. Tests are on screen from the first frame; the review
 * bracket and the "seen by neither" mark come with the caption "review". */
const GREEN = "#4ade80";
const AMBER = "#fbbf24";
const RED = "#f87171";

function Zone({ x, w, label, sub, color }: { x: number; w: number; label: string; sub: string; color: string }) {
  return (
    <g>
      <rect x={x} y={210} width={w} height={130} rx={16} fill="var(--secondary)" stroke={color} strokeWidth={2} />
      <text x={x + w / 2} y={266} textAnchor="middle" fill="var(--foreground)" fontSize={26} fontWeight={700}>{label}</text>
      <text x={x + w / 2} y={306} textAnchor="middle" fill="var(--support)" fontSize={23}>{sub}</text>
    </g>
  );
}

function Bracket({ x, w, y, up, color, label }: { x: number; w: number; y: number; up: boolean; color: string; label: string }) {
  const d = up ? `M ${x} ${y + 20} V ${y} H ${x + w} V ${y + 20}` : `M ${x} ${y - 20} V ${y} H ${x + w} V ${y - 20}`;
  return (
    <g>
      <path d={d} fill="none" stroke={color} strokeWidth={4} />
      <text x={x + w / 2} y={up ? y - 18 : y + 40} textAnchor="middle" fill={color} fontSize={26} fontWeight={700}>{label}</text>
    </g>
  );
}

export default function Gap() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes ol-gap-in { from { opacity: 0; } to { opacity: 1; } }
        .ol-gap-review { animation: ol-gap-in 0.5s ease-out both; animation-delay: var(--caption-review-start); }
        .ol-gap-none { animation: ol-gap-in 0.5s ease-out both; animation-delay: calc(var(--caption-review-start) + 2.4s); }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <Zone x={40} w={270} label="browser" sub="helpers" color="var(--border)" />
        <Zone x={340} w={290} label="5 operations" sub="the fix changed" color="var(--border)" />
        <Zone x={660} w={400} label="about 40 operations" sub="the fix didn't touch" color="var(--border)" />
        <Zone x={1090} w={160} label="database" sub="" color="var(--border)" />

        <Bracket x={40} w={270} y={160} up color={GREEN} label="tests · 16 files" />
        <g className="ol-gap-review">
          <Bracket x={340} w={290} y={392} up={false} color={AMBER} label="review · 41-line diff" />
        </g>
        <g className="ol-gap-none">
          <rect x={660} y={210} width={400} height={130} rx={16} fill="none" stroke={RED} strokeWidth={4} strokeDasharray="12 9" />
          <text x={860} y={150} textAnchor="middle" fill={RED} fontSize={27} fontWeight={800}>seen by neither</text>
        </g>
      </svg>
    </div>
  );
}
