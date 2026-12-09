/* Step 2. The same 13 tests recorded again on the fix (57ce1ccf) and set
 * against the baseline (cb97e012). 4 changed (update and delete, as the owner
 * and as a stranger), 9 the same, including the stranger's get,
 * settings.upsert and member.remove. Source: appmap-review compare, stage 4
 * of the case README. The baseline row is on screen from the first frame;
 * the new row comes in at 1.2 s, the marks and counts with caption "result". */
const AMBER = "#fbbf24";
const GREEN = "#4ade80";

/* order: owner list,get,update,delete,settings,member.list,branch; no session get; stranger get,update,delete,settings,member.remove */
const CHANGED = new Set([2, 3, 9, 10]);
const GROUPS = [
  { from: 0, to: 6, label: "as the owner" },
  { from: 7, to: 7, label: "no session" },
  { from: 8, to: 12, label: "as a stranger" },
];

export default function Compare() {
  const x0 = 250;
  const step = 76;
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes ol-cmp-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .ol-cmp-new { animation: ol-cmp-in 0.5s ease-out both; animation-delay: 1.2s; }
        .ol-cmp-result { animation: ol-cmp-in 0.5s ease-out both; animation-delay: var(--caption-result-start); }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <text x={220} y={128} textAnchor="end" fill="var(--support)" fontSize={25}>baseline</text>
        <text x={220} y={318} textAnchor="end" fill="var(--support)" fontSize={25}>after the fix</text>
        {Array.from({ length: 13 }).map((_, i) => {
          const x = x0 + i * step;
          const changed = CHANGED.has(i);
          return (
            <g key={i}>
              <rect x={x} y={84} width={60} height={74} rx={8} fill="var(--secondary)" stroke="var(--border)" strokeWidth={2} />
              <g className="ol-cmp-new">
                <rect x={x} y={274} width={60} height={74} rx={8} fill="var(--secondary)" stroke="var(--border)" strokeWidth={2} />
              </g>
              <g className="ol-cmp-result">
                <rect x={x} y={274} width={60} height={74} rx={8} fill="none" stroke={changed ? AMBER : GREEN} strokeWidth={changed ? 4 : 2} strokeOpacity={changed ? 1 : 0.6} />
                <text x={x + 30} y={232} textAnchor="middle" fill={changed ? AMBER : GREEN} fontSize={34} fontWeight={800} opacity={changed ? 1 : 0.7}>
                  {changed ? "≠" : "="}
                </text>
              </g>
            </g>
          );
        })}
        {GROUPS.map((g) => {
          const xa = x0 + g.from * step;
          const xb = x0 + g.to * step + 60;
          return (
            <g key={g.label}>
              <path d={`M ${xa} 380 V 394 H ${xb} V 380`} fill="none" stroke="var(--support)" strokeWidth={2.5} />
              <text x={(xa + xb) / 2} y={426} textAnchor="middle" fill={g.label === "as a stranger" ? "var(--primary)" : "var(--support)"} fontSize={23} fontWeight={700}>
                {g.label}
              </text>
            </g>
          );
        })}
        <g className="ol-cmp-result">
          <text x={520} y={500} textAnchor="middle" fill={AMBER} fontSize={30} fontWeight={800}>4 changed</text>
          <text x={860} y={500} textAnchor="middle" fill={GREEN} fontSize={30} fontWeight={800}>9 the same</text>
        </g>
      </svg>
    </div>
  );
}
