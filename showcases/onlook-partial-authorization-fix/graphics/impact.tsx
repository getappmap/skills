/* What a stranger could still do, for seven months (PR 3062 merged Dec 2025,
 * PR 3129 closed it Jul 2026). Three real calls from the recordings, made by a
 * signed-in user who is not a member, each answered 200: project.get returns
 * the project, settings.upsert rewrites its run command, member.remove deletes
 * the owner's membership. The window is on screen from the first frame; the
 * calls come in one by one from the caption "calls". */
const MONO = "ui-monospace, Menlo, monospace";
const RED = "#f87171";

const CALLS = [
  { op: "project.get", effect: "reads the project" },
  { op: "settings.upsert", effect: "rewrites its run command" },
  { op: "member.remove", effect: "removes the owner" },
];

export default function Impact() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes ol-imp-in { from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: none; } }
        .ol-imp-call { animation: ol-imp-in 0.5s ease-out both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        {/* seven-month window */}
        <rect x={60} y={20} width={1160} height={70} rx={16} fill="var(--secondary)" stroke={RED} strokeWidth={2} strokeOpacity={0.6} />
        <text x={90} y={65} fill="var(--foreground)" fontSize={26}>Dec 2025 · fix merged</text>
        <text x={640} y={66} textAnchor="middle" fill={RED} fontSize={28} fontWeight={800}>open for 7 months</text>
        <text x={1190} y={65} textAnchor="end" fill="var(--foreground)" fontSize={26}>Jul 2026 · closed</text>

        {/* stranger */}
        <rect x={60} y={170} width={250} height={270} rx={18} fill="var(--secondary)" stroke="var(--border)" strokeWidth={2} />
        <circle cx={185} cy={238} r={34} fill="none" stroke="var(--primary)" strokeWidth={4} />
        <path d="M 125 330 Q 185 270 245 330" fill="none" stroke="var(--primary)" strokeWidth={4} />
        <text x={185} y={380} textAnchor="middle" fill="var(--foreground)" fontSize={26} fontWeight={700}>stranger</text>
        <text x={185} y={414} textAnchor="middle" fill="var(--support)" fontSize={23}>signed in, not a member</text>

        {CALLS.map((c, i) => {
          const y = 140 + i * 120;
          return (
            <g key={c.op} className="ol-imp-call" style={{ animationDelay: `calc(var(--caption-calls-start) + ${i * 1.7}s)` }}>
              <path d={`M 316 305 C 360 305, 360 ${y + 44}, 400 ${y + 44}`} fill="none" stroke="var(--support)" strokeWidth={3} />
              <rect x={400} y={y} width={820} height={88} rx={16} fill="var(--secondary)" stroke={RED} strokeWidth={2.5} />
              <text x={430} y={y + 55} fill="var(--foreground)" fontSize={27} fontFamily={MONO}>{c.op}</text>
              <text x={760} y={y + 55} fill={RED} fontSize={28} fontWeight={700}>{c.effect}</text>
              <text x={1192} y={y + 55} textAnchor="end" fill="var(--support)" fontSize={24} fontFamily={MONO}>200 OK</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
