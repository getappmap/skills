/* An unchanged recording: the stranger's member.remove, identical before
 * (cb97e012) and after (57ce1ccf) the fix. No check runs; the DELETE runs;
 * 200 OK. The same is true of project.get and settings.upsert. Source:
 * the three gold traces, unchanged in appmap-review compare (byte for byte),
 * drawn as the case's diagrams/sequence-base.png and sequence-head.png.
 * The sequence is on screen from the first frame; the "identical" list
 * comes with the caption "same". */
const MONO = "ui-monospace, Menlo, monospace";
const RED = "#f87171";

function Msg({ x1, x2, y, label, color }: { x1: number; x2: number; y: number; label: string; color: string }) {
  const dir = x2 > x1 ? 1 : -1;
  return (
    <g>
      <path d={`M ${x1} ${y} H ${x2 - dir * 4}`} stroke={color} strokeWidth={3.5} fill="none" />
      <path d={`M ${x2 - dir * 16} ${y - 10} L ${x2} ${y} L ${x2 - dir * 16} ${y + 10}`} fill={color} />
      <text x={(x1 + x2) / 2} y={y - 14} textAnchor="middle" fill={color} fontSize={24} fontFamily={MONO} fontWeight={700}>{label}</text>
    </g>
  );
}

const SAME = ["member.remove", "project.get", "settings.upsert"];

export default function Unchanged() {
  const lanes = [
    { x: 110, label: "stranger" },
    { x: 400, label: "member.remove" },
    { x: 690, label: "database" },
  ];
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes ol-unc-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .ol-unc-same { animation: ol-unc-in 0.5s ease-out both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <text x={30} y={44} fill="var(--muted-foreground)" fontSize={24} fontWeight={700}>BEFORE THE FIX = AFTER THE FIX</text>
        {lanes.map((l) => (
          <g key={l.label}>
            <rect x={l.x - 110} y={70} width={220} height={56} rx={12} fill="var(--secondary)" stroke="var(--border)" strokeWidth={2} />
            <text x={l.x} y={107} textAnchor="middle" fill="var(--foreground)" fontSize={24} fontWeight={700} fontFamily={l.label.includes(".") ? MONO : undefined}>
              {l.label}
            </text>
            <path d={`M ${l.x} 126 V 540`} stroke="var(--border)" strokeWidth={2} strokeDasharray="6 8" />
          </g>
        ))}
        <Msg x1={110} x2={400} y={190} label="remove owner" color="var(--foreground)" />
        <rect x={300} y={222} width={200} height={84} rx={12} fill="var(--card)" stroke={RED} strokeWidth={3} strokeDasharray="10 8" />
        <text x={400} y={258} textAnchor="middle" fill={RED} fontSize={23} fontWeight={700}>no membership</text>
        <text x={400} y={288} textAnchor="middle" fill={RED} fontSize={23} fontWeight={700}>check</text>
        <Msg x1={400} x2={690} y={370} label="DELETE membership" color={RED} />
        <Msg x1={400} x2={110} y={460} label="200 OK" color="var(--foreground)" />

        <g className="ol-unc-same" style={{ animationDelay: "var(--caption-same-start)" }}>
          <rect x={830} y={150} width={420} height={330} rx={18} fill="var(--secondary)" stroke={RED} strokeWidth={2.5} />
          <text x={860} y={198} fill="var(--muted-foreground)" fontSize={23} fontWeight={700}>A STRANGER'S RECORDINGS</text>
          {SAME.map((n, i) => (
            <g key={n}>
              <text x={860} y={262 + i * 70} fill="var(--foreground)" fontSize={25} fontFamily={MONO}>{n}</text>
              <text x={1222} y={262 + i * 70} textAnchor="end" fill={RED} fontSize={25} fontWeight={800}>identical</text>
            </g>
          ))}
          <text x={1040} y={458} textAnchor="middle" fill="var(--support)" fontSize={23}>same SQL, same 200</text>
        </g>
      </svg>
    </div>
  );
}
