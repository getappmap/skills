/* A changed recording: the stranger's project.update, baseline (cb97e012)
 * against the fix (57ce1ccf), as one sequence. Removed: the UPDATE projects
 * query. Added: verifyProjectAccess, its SELECT, the error, the refusal.
 * Source: appmap-review diff of project.update_called_by_a_non-member, drawn
 * as ~/source/land-of-apps/onlook-reproduction/diagrams/update-compare.png.
 * The request and the struck-out UPDATE are on screen from the first frame;
 * the added steps come in one by one from the caption "after". */
const MONO = "ui-monospace, Menlo, monospace";
const RED = "#f87171";
const GREEN = "#4ade80";

const LANES = [
  { x: 150, label: "stranger" },
  { x: 470, label: "project.update" },
  { x: 800, label: "membership check" },
  { x: 1130, label: "database" },
];

function Msg({ x1, x2, y, label, color, dashed = false, strike = false }: { x1: number; x2: number; y: number; label: string; color: string; dashed?: boolean; strike?: boolean }) {
  const dir = x2 > x1 ? 1 : -1;
  const mid = (x1 + x2) / 2;
  return (
    <g>
      <path d={`M ${x1} ${y} H ${x2 - dir * 4}`} stroke={color} strokeWidth={3.5} strokeDasharray={dashed ? "10 8" : undefined} fill="none" />
      <path d={`M ${x2 - dir * 16} ${y - 10} L ${x2} ${y} L ${x2 - dir * 16} ${y + 10}`} fill={color} />
      <text x={mid} y={y - 14} textAnchor="middle" fill={color} fontSize={24} fontFamily={MONO} fontWeight={700} textDecoration={strike ? "line-through" : undefined}>
        {label}
      </text>
    </g>
  );
}

export default function Changed() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes ol-chg-in { from { opacity: 0; } to { opacity: 1; } }
        .ol-chg-add { animation: ol-chg-in 0.5s ease-out both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <text x={1240} y={36} textAnchor="end" fill={RED} fontSize={23} fontWeight={700}>− removed by the fix</text>
        <text x={1240} y={66} textAnchor="end" fill={GREEN} fontSize={23} fontWeight={700}>+ added by the fix</text>
        {LANES.map((l) => (
          <g key={l.label}>
            <rect x={l.x - 130} y={84} width={260} height={56} rx={12} fill="var(--secondary)" stroke="var(--border)" strokeWidth={2} />
            <text x={l.x} y={121} textAnchor="middle" fill="var(--foreground)" fontSize={24} fontWeight={700} fontFamily={l.label.includes(".") ? MONO : undefined}>
              {l.label}
            </text>
            <path d={`M ${l.x} 140 V 540`} stroke="var(--border)" strokeWidth={2} strokeDasharray="6 8" />
          </g>
        ))}
        <Msg x1={150} x2={470} y={196} label="update P" color="var(--foreground)" />
        <Msg x1={470} x2={1130} y={260} label="− UPDATE projects" color={RED} dashed strike />

        <g className="ol-chg-add" style={{ animationDelay: "var(--caption-after-start)" }}>
          <Msg x1={470} x2={800} y={330} label="+ check member" color={GREEN} />
        </g>
        <g className="ol-chg-add" style={{ animationDelay: "calc(var(--caption-after-start) + 0.9s)" }}>
          <Msg x1={800} x2={1130} y={394} label="+ SELECT members" color={GREEN} />
        </g>
        <g className="ol-chg-add" style={{ animationDelay: "calc(var(--caption-after-start) + 1.8s)" }}>
          <Msg x1={800} x2={470} y={458} label="+ not a member" color={GREEN} />
        </g>
        <g className="ol-chg-add" style={{ animationDelay: "calc(var(--caption-after-start) + 2.7s)" }}>
          <Msg x1={470} x2={150} y={522} label="+ refused" color={GREEN} />
        </g>
      </svg>
    </div>
  );
}
