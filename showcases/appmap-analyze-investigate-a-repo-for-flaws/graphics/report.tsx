/* The report, drawn small: three findings from the made-up thermostat
 * example, the most serious first, each with the kind of evidence it has,
 * then one line with the totals. The heading and finding 1 are on screen
 * from the first frame; findings 2 and 3 and the totals come in one by one. */
const MONO = "ui-monospace, Menlo, monospace";

const FINDINGS = [
  { color: "#f87171", text: "A busy thermostat gets 4,309 requests in 5 seconds, with no wait", evidence: "count" },
  { color: "#fbbf24", text: "A timeout now answers 200 OK, where main answered 504", evidence: "base and head differ" },
  { color: "#4ade80", text: "Setting a target runs the same database query 3 times", evidence: "count" },
];

export default function Report() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes aa-rep-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        .aa-rep-row { animation: aa-rep-in 0.45s ease-out both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <rect x={70} y={24} width={1140} height={512} rx={20} fill="var(--secondary)" stroke="var(--border)" strokeWidth={1.5} />
        <text x={106} y={80} fill="var(--foreground)" fontSize={32} fontWeight={700}>
          Runtime analysis
          <tspan dx={16} fill="var(--muted-foreground)" fontSize={24} fontWeight={400} fontFamily={MONO}>
            retry-on-busy, compared with main
          </tspan>
        </text>
        <line x1={106} y1={104} x2={1174} y2={104} stroke="var(--border)" strokeWidth={1.5} />
        <text x={106} y={146} fill="var(--muted-foreground)" fontSize={22} fontWeight={700}>
          FINDINGS
        </text>
        <text x={1174} y={146} textAnchor="end" fill="var(--muted-foreground)" fontSize={22} fontWeight={700}>
          EVIDENCE
        </text>
        {FINDINGS.map((f, i) => {
          const y = 166 + i * 92;
          const row = (
            <>
              <rect x={106} y={y} width={1068} height={76} rx={14} fill="var(--card)" stroke="var(--border)" strokeWidth={1.5} />
              <circle cx={146} cy={y + 38} r={14} fill={f.color} />
              <text x={178} y={y + 47} fill="var(--foreground)" fontSize={23} fontWeight={600}>
                <tspan fontWeight={700}>{i + 1}. </tspan>
                {f.text}
              </text>
              <text x={1150} y={y + 47} textAnchor="end" fill="var(--muted-foreground)" fontSize={22}>
                {f.evidence}
              </text>
            </>
          );
          return i === 0 ? (
            <g key={f.text}>{row}</g>
          ) : (
            <g key={f.text} className="aa-rep-row" style={{ animationDelay: `${0.4 + i * 0.9}s` }}>
              {row}
            </g>
          );
        })}
        <g className="aa-rep-row" style={{ animationDelay: "3.4s" }}>
          <line x1={106} y1={456} x2={1174} y2={456} stroke="var(--border)" strokeWidth={1.5} />
          <text x={106} y={502} fill="var(--muted-foreground)" fontSize={24}>
            All 3 findings rest on a trace. 2 new tests were added to the project.
          </text>
        </g>
      </svg>
    </div>
  );
}
