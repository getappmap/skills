/* Step 6, proof. The same tests recorded on the complete fix (PR 3129's merge
 * commit 423e2e92). The stranger's get, settings.upsert and member.remove each
 * run the membership check's SELECT and stop with an error: no DELETE, no
 * write. The owner's settings.upsert and member.list run the check, pass, and
 * succeed. Source: ~/source/land-of-apps/onlook-reproduction/diagrams/traces/
 * fix.*.appmap.json, recorded 2026-12-09. Column heads are on screen from
 * the first frame; stranger rows come with caption "refused", owner rows
 * with "owner". */
const MONO = "ui-monospace, Menlo, monospace";
const GREEN = "#4ade80";

const STRANGER = ["project.get", "settings.upsert", "member.remove"];
const OWNER = ["settings.upsert", "member.list"];

function Row({ y, who, op, check, result, whoColor }: { y: number; who: string; op: string; check: string; result: string; whoColor: string }) {
  return (
    <g>
      <rect x={40} y={y} width={1200} height={58} rx={12} fill="var(--secondary)" stroke="var(--border)" strokeWidth={1.5} />
      <text x={64} y={y + 38} fill={whoColor} fontSize={23} fontWeight={700}>{who}</text>
      <text x={230} y={y + 38} fill="var(--foreground)" fontSize={24} fontFamily={MONO}>{op}</text>
      <text x={620} y={y + 38} fill={GREEN} fontSize={24} fontWeight={700}>{check}</text>
      <text x={1216} y={y + 38} textAnchor="end" fill={GREEN} fontSize={24} fontWeight={700}>{result}</text>
    </g>
  );
}

export default function Proof() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes ol-prf-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .ol-prf-s { animation: ol-prf-in 0.5s ease-out both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <text x={40} y={36} fill="var(--muted-foreground)" fontSize={23} fontWeight={700}>RECORDED ON THE COMPLETE FIX</text>
        <text x={64} y={84} fill="var(--support)" fontSize={22}>who</text>
        <text x={230} y={84} fill="var(--support)" fontSize={22}>request</text>
        <text x={620} y={84} fill="var(--support)" fontSize={22}>membership check</text>
        <text x={1216} y={84} textAnchor="end" fill="var(--support)" fontSize={22}>result</text>
        {STRANGER.map((op, i) => (
          <g key={op} className="ol-prf-s" style={{ animationDelay: `calc(var(--caption-refused-start) + ${i * 0.5}s)` }}>
            <Row y={100 + i * 70} who="stranger" whoColor="var(--primary)" op={op} check="runs · not a member" result="stopped · nothing changed" />
          </g>
        ))}
        {OWNER.map((op, i) => (
          <g key={`o-${op}`} className="ol-prf-s" style={{ animationDelay: `calc(var(--caption-owner-start) + ${i * 0.5}s)` }}>
            <Row y={330 + i * 70} who="owner" whoColor="var(--foreground)" op={op} check="runs · member ✓" result="succeeds" />
          </g>
        ))}
        <g className="ol-prf-s" style={{ animationDelay: "calc(var(--caption-owner-start) + 1.4s)" }}>
          <text x={640} y={508} textAnchor="middle" fill={GREEN} fontSize={27} fontWeight={800}>all 20 tests pass</text>
        </g>
      </svg>
    </div>
  );
}
