/* Step 3, coverage. The five operations the fix changed, each with the
 * baseline recording that runs it. update and delete are covered; addTag,
 * removeTag and captureScreenshot are run by no recording. Your AI agent
 * adds 5 tests (addTag as the owner and as a stranger, removeTag and
 * captureScreenshot as a stranger, update of a missing project). Source:
 * stage 4 coverage matrix and stage 5 of the case README. The covered rows are
 * on screen from the first frame; the uncovered rows come in at 2 s, the new
 * tests with the caption "added". */
const MONO = "ui-monospace, Menlo, monospace";
const AMBER = "#fbbf24";
const GREEN = "#4ade80";

const CODE = [
  { name: "project.update", by: "recorded ✓", covered: true },
  { name: "project.delete", by: "recorded ✓", covered: true },
  { name: "project.addTag", by: "no recording", covered: false },
  { name: "project.removeTag", by: "no recording", covered: false },
  { name: "project.captureScreenshot", by: "no recording", covered: false },
];

export default function Coverage() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes ol-cov-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .ol-cov-gap { animation: ol-cov-in 0.5s ease-out both; animation-delay: 2s; }
        .ol-cov-add { animation: ol-cov-in 0.5s ease-out both; animation-delay: var(--caption-added-start); }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <text x={60} y={40} fill="var(--muted-foreground)" fontSize={23} fontWeight={700}>CHANGED BY THE FIX</text>
        <text x={1220} y={40} textAnchor="end" fill="var(--muted-foreground)" fontSize={23} fontWeight={700}>RUN BY A BASELINE RECORDING?</text>
        {CODE.map((c, i) => {
          const y = 58 + i * 70;
          const row = (
            <>
              <rect x={60} y={y} width={1160} height={58} rx={12} fill="var(--secondary)" stroke={c.covered ? "var(--border)" : AMBER} strokeWidth={c.covered ? 1.5 : 3} />
              <text x={88} y={y + 38} fill="var(--foreground)" fontSize={25} fontFamily={MONO}>{c.name}</text>
              <text x={1192} y={y + 38} textAnchor="end" fill={c.covered ? GREEN : AMBER} fontSize={25} fontWeight={700}>{c.by}</text>
            </>
          );
          return c.covered ? (
            <g key={c.name}>{row}</g>
          ) : (
            <g key={c.name} className="ol-cov-gap">{row}</g>
          );
        })}
        <g className="ol-cov-add">
          <path d="M 640 410 V 432 M 626 422 L 640 438 L 654 422" stroke={GREEN} strokeWidth={4} fill="none" />
          <rect x={60} y={444} width={1160} height={100} rx={16} fill="var(--secondary)" stroke={GREEN} strokeWidth={3} />
          <text x={90} y={484} fill={GREEN} fontSize={24} fontWeight={700}>Your AI agent adds 5 tests, and records them</text>
          <text x={90} y={524} fill="var(--foreground)" fontSize={23} fontFamily={MONO}>addTag ×2 · removeTag · captureScreenshot · update of a missing project</text>
        </g>
      </svg>
    </div>
  );
}
