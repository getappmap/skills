/* Simplified from two before/after pairs in the saved case traces. */
const paths = [
  { label: "PATH THE PATCH CHANGED", before: "No membership check", after: "Membership check runs", outcome: "Request blocked", color: "#4ade80" },
  { label: "PATH THE PATCH MISSED", before: "No membership check", after: "Still no membership check", outcome: "Behavior unchanged", color: "#f87171" },
];

export default function TraceComparison() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "82%", fontFamily: "var(--font-body)" }} role="img" aria-label="Before-and-after authorization trace comparison">
        {paths.map((path, i) => {
          const x = 20 + i * 635;
          return (
            <g key={path.label}>
              <rect x={x} y={48} width={605} height={428} rx={22} fill="var(--secondary)" stroke="var(--border)" strokeWidth={2} />
              <text x={x + 36} y={115} fill={path.color} fontSize={28} fontWeight={800}>{path.label}</text>
              <text x={x + 36} y={179} fill="var(--support)" fontSize={25} fontWeight={700}>BEFORE</text>
              <text x={x + 36} y={226} fill="var(--foreground)" fontSize={34}>{path.before}</text>
              <path d={`M ${x + 36} 260 H ${x + 569}`} stroke="var(--border)" strokeWidth={2} />
              <text x={x + 36} y={314} fill="var(--support)" fontSize={25} fontWeight={700}>AFTER</text>
              <text x={x + 36} y={362} fill="var(--foreground)" fontSize={34}>{path.after}</text>
              <text x={x + 36} y={425} fill={path.color} fontSize={38} fontWeight={800}>{path.outcome}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
