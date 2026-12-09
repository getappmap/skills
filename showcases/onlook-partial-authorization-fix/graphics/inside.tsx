/* One recording opened up: the stranger's member.remove in the baseline. Its
 * events, in order: the HTTP request, no membership check, the SQL DELETE,
 * the 200 response. Source: gold_traces/baseline/appmaps/vitest/
 * member.remove_called_by_a_non-member.appmap.json (identical on cb97e012 and
 * 57ce1ccf). The kinds of event are on screen from the first frame; the red
 * marks come with the caption "finding". */
const MONO = "ui-monospace, Menlo, monospace";
const RED = "#f87171";

const ROWS = [
  { kind: "request", text: "POST /api/trpc/member.remove", sub: "as a stranger, for the owner of P" },
  { kind: "check", text: "no membership check", sub: "", missing: true },
  { kind: "query", text: "DELETE FROM user_projects", sub: "WHERE user = owner AND project = P" },
  { kind: "answer", text: "200 OK", sub: "" },
];

export default function Inside() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes ol-ins-in { from { opacity: 0; } to { opacity: 1; } }
        .ol-ins-red { animation: ol-ins-in 0.5s ease-out both; animation-delay: var(--caption-finding-start); }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <rect x={120} y={20} width={1040} height={520} rx={22} fill="var(--secondary)" stroke="var(--border)" strokeWidth={2} />
        <text x={160} y={70} fill="var(--muted-foreground)" fontSize={24} fontWeight={700}>ONE RECORDING · member.remove · BASELINE</text>
        <path d="M 300 110 V 500" stroke="var(--border)" strokeWidth={3} />
        {ROWS.map((r, i) => {
          const y = 100 + i * 104;
          return (
            <g key={r.kind}>
              <text x={276} y={y + 52} textAnchor="end" fill="var(--support)" fontSize={25}>{r.kind}</text>
              <circle cx={300} cy={y + 44} r={10} fill={r.missing ? "var(--card)" : "var(--primary)"} stroke="var(--primary)" strokeWidth={3} />
              <rect
                x={330}
                y={y + 4}
                width={790}
                height={82}
                rx={14}
                fill={r.missing ? "none" : "var(--card)"}
                stroke={r.missing ? "var(--support)" : "var(--border)"}
                strokeWidth={2}
                strokeDasharray={r.missing ? "10 8" : undefined}
              />
              <text x={356} y={y + (r.sub ? 40 : 54)} fill={r.missing ? "var(--support)" : "var(--foreground)"} fontSize={27} fontFamily={MONO} fontWeight={700}>
                {r.text}
              </text>
              {r.sub ? (
                <text x={356} y={y + 72} fill="var(--support)" fontSize={22}>{r.sub}</text>
              ) : null}
            </g>
          );
        })}
        <g className="ol-ins-red">
          <rect x={330} y={204} width={790} height={82} rx={14} fill="none" stroke={RED} strokeWidth={4} strokeDasharray="10 8" />
          <rect x={330} y={308} width={790} height={82} rx={14} fill="none" stroke={RED} strokeWidth={4} />
          <text x={1096} y={358} textAnchor="end" fill={RED} fontSize={27} fontWeight={800}>owner removed</text>
        </g>
      </svg>
    </div>
  );
}
