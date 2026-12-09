/* The app's rule. The browser names a project in every request; about 45
 * server operations act on that id; the database trusts the server. So each
 * operation has to check membership itself. The flow is on screen from the
 * first frame; the "must check" marks come in with the caption "rule".
 * Source: onlook apps/web/client/src/server/api/routers at 57ce1ccf; every
 * name below is a real tRPC procedure there. */
const MONO = "ui-monospace, Menlo, monospace";
const AMBER = "#fbbf24";

const OPS = [
  "project.get",
  "project.update",
  "project.delete",
  "project.addTag",
  "settings.upsert",
  "member.list",
  "member.remove",
  "branch.create",
  "frame.update",
  "frame.delete",
  "branch.fork",
  "settings.delete",
];

function Arrow({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g stroke="var(--support)" strokeWidth={4} fill="none">
      <path d={`M ${x1} ${y} H ${x2}`} />
      <path d={`M ${x2 - 14} ${y - 12} L ${x2} ${y} L ${x2 - 14} ${y + 12}`} />
    </g>
  );
}

export default function App() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes ol-app-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .ol-app-rule { animation: ol-app-in 0.5s ease-out both; animation-delay: var(--caption-rule-start); }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        {/* browser */}
        <rect x={40} y={200} width={200} height={130} rx={18} fill="var(--secondary)" stroke="var(--border)" strokeWidth={2} />
        <text x={140} y={252} textAnchor="middle" fill="var(--foreground)" fontSize={28} fontWeight={700}>browser</text>
        <text x={140} y={296} textAnchor="middle" fill="var(--primary)" fontSize={25} fontFamily={MONO}>project P</text>
        <Arrow x1={244} x2={292} y={265} />

        {/* server */}
        <rect x={300} y={40} width={700} height={470} rx={20} fill="var(--secondary)" stroke="var(--border)" strokeWidth={2} />
        <text x={330} y={86} fill="var(--muted-foreground)" fontSize={24} fontWeight={700}>SERVER · ABOUT 45 OPERATIONS</text>
        {OPS.map((op, i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          const x = 326 + col * 222;
          const y = 112 + row * 82;
          return (
            <g key={op}>
              <rect x={x} y={y} width={206} height={62} rx={12} fill="var(--card)" stroke="var(--border)" strokeWidth={1.5} />
              <text x={x + 103} y={y + 40} textAnchor="middle" fill="var(--foreground)" fontSize={22} fontFamily={MONO}>{op}</text>
              <g className="ol-app-rule" style={{ animationDelay: `calc(var(--caption-rule-start) + ${0.6 + i * 0.08}s)` }}>
                <circle cx={x + 200} cy={y + 4} r={15} fill={AMBER} />
                <text x={x + 200} y={y + 12} textAnchor="middle" fill="#1a1200" fontSize={22} fontWeight={800}>?</text>
              </g>
            </g>
          );
        })}
        <text x={650} y={482} textAnchor="middle" fill="var(--support)" fontSize={24}>… and about 33 more</text>

        <Arrow x1={1004} x2={1052} y={265} />
        {/* database */}
        <rect x={1060} y={200} width={190} height={130} rx={18} fill="var(--secondary)" stroke="var(--border)" strokeWidth={2} />
        <text x={1155} y={252} textAnchor="middle" fill="var(--foreground)" fontSize={28} fontWeight={700}>database</text>
        <text x={1155} y={294} textAnchor="middle" fill="var(--support)" fontSize={23}>trusts the server</text>

        <g className="ol-app-rule">
          <text x={650} y={548} textAnchor="middle" fill={AMBER} fontSize={27} fontWeight={700}>
            each one must ask: is the caller a member of P?
          </text>
        </g>
      </svg>
    </div>
  );
}
