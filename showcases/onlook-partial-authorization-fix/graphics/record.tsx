/* Step 1, the baseline. Your AI agent writes 13 tests that send whole
 * requests through the real server (7 as the owner, 1 with no session, 5 as a
 * stranger), records each as it runs, and commits the recordings to git.
 * The "before the change" frame is on screen from the first frame; the
 * tests come with caption "tests", the recordings and git with "commit".
 * Source: the case's test/server/*.test.ts and gold_traces/manifest.yaml. */
const GREEN = "#4ade80";

const GROUPS = [
  { label: "as the owner", n: 7, color: "var(--foreground)" },
  { label: "with no session", n: 1, color: "var(--foreground)" },
  { label: "as a stranger", n: 5, color: "var(--primary)" },
];

function Arrow({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g stroke="var(--support)" strokeWidth={4} fill="none">
      <path d={`M ${x1} ${y} H ${x2}`} />
      <path d={`M ${x2 - 14} ${y - 12} L ${x2} ${y} L ${x2 - 14} ${y + 12}`} />
    </g>
  );
}

export default function Record() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes ol-rec-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .ol-rec-tests { animation: ol-rec-in 0.5s ease-out both; animation-delay: var(--caption-tests-start); }
        .ol-rec-commit { animation: ol-rec-in 0.5s ease-out both; animation-delay: var(--caption-commit-start); }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <rect x={20} y={20} width={1240} height={520} rx={22} fill="none" stroke="var(--border)" strokeWidth={2} strokeDasharray="10 8" />
        <text x={50} y={64} fill="var(--muted-foreground)" fontSize={24} fontWeight={700}>BASELINE · BEFORE THE CHANGE</text>

        <g className="ol-rec-tests">
          <text x={60} y={128} fill="var(--muted-foreground)" fontSize={23} fontWeight={700}>13 TESTS</text>
          {GROUPS.map((g, i) => (
            <g key={g.label}>
              <rect x={60} y={148 + i * 96} width={330} height={78} rx={14} fill="var(--secondary)" stroke={g.color} strokeWidth={2} strokeOpacity={0.8} />
              <text x={88} y={198 + i * 96} fill={g.color} fontSize={27} fontWeight={700}>{g.label}</text>
              <text x={362} y={199 + i * 96} textAnchor="end" fill="var(--support)" fontSize={30} fontWeight={800}>{g.n}</text>
            </g>
          ))}
          <Arrow x1={400} x2={470} y={290} />
          <rect x={480} y={200} width={250} height={180} rx={18} fill="var(--secondary)" stroke="var(--border)" strokeWidth={2} />
          <text x={605} y={280} textAnchor="middle" fill="var(--foreground)" fontSize={27} fontWeight={700}>real server</text>
          <text x={605} y={318} textAnchor="middle" fill="var(--support)" fontSize={23}>and database</text>
        </g>

        <g className="ol-rec-commit">
          <Arrow x1={740} x2={800} y={290} />
          {Array.from({ length: 13 }).map((_, i) => {
            const col = i % 5;
            const row = Math.floor(i / 5);
            const x = 812 + col * 48;
            const y = 200 + row * 64;
            const stranger = i >= 8;
            return (
              <g key={i}>
                <rect x={x} y={y} width={38} height={50} rx={6} fill="var(--secondary)" stroke={stranger ? "var(--primary)" : "var(--border)"} strokeWidth={2} />
                <path d={`M ${x + 8} ${y + 16} H ${x + 30} M ${x + 8} ${y + 26} H ${x + 30} M ${x + 8} ${y + 36} H ${x + 22}`} stroke="var(--support)" strokeWidth={2} />
              </g>
            );
          })}
          <text x={926} y={420} textAnchor="middle" fill="var(--foreground)" fontSize={25} fontWeight={700}>13 recordings</text>
          <Arrow x1={1060} x2={1110} y={290} />
          <rect x={1118} y={230} width={122} height={120} rx={16} fill="var(--secondary)" stroke={GREEN} strokeWidth={3} />
          <text x={1179} y={284} textAnchor="middle" fill={GREEN} fontSize={27} fontWeight={800}>git</text>
          <text x={1179} y={320} textAnchor="middle" fill="var(--support)" fontSize={22}>baseline</text>
        </g>
      </svg>
    </div>
  );
}
