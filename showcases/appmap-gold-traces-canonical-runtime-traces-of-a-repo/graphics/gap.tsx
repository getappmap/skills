/* Every code change ends up covered. The code changed on the retry-on-busy
 * branch of the made-up thermostat service, each piece with the gold trace
 * that runs it. One piece, the new BusyHandler.wait, has none. The agent adds
 * a test for it, and that test's trace becomes a fifth gold trace. The
 * heading and the first two rows are on screen from the first frame. The
 * uncovered row comes in at 1.4 s and the added test at 3.2 s. */
const MONO = "ui-monospace, Menlo, monospace";
const AMBER = "#fbbf24";
const GREEN = "#4ade80";

const CODE = [
  { name: "Transport.send", by: "test_send_command", covered: true },
  { name: "find_device", by: "test_send_command", covered: true },
  { name: "BusyHandler.wait", by: "no gold trace runs this", covered: false },
];

export default function Gap() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes gt-gap-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        .gt-gap-in { animation: gt-gap-in 0.5s ease-out both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <text x={70} y={52} fill="var(--muted-foreground)" fontSize={24} fontWeight={700}>
          CODE CHANGED ON retry-on-busy
        </text>
        <text x={1210} y={52} textAnchor="end" fill="var(--muted-foreground)" fontSize={24} fontWeight={700}>
          THE GOLD TRACE THAT RUNS IT
        </text>
        {CODE.map((c, i) => {
          const y = 72 + i * 84;
          const row = (
            <>
              <rect x={70} y={y} width={1140} height={70} rx={16} fill="var(--secondary)" stroke={c.covered ? "var(--border)" : AMBER} strokeWidth={c.covered ? 1.5 : 3} />
              <text x={98} y={y + 45} fill="var(--foreground)" fontSize={26} fontFamily={MONO}>
                {c.name}
              </text>
              <text x={1182} y={y + 45} textAnchor="end" fill={c.covered ? GREEN : AMBER} fontSize={24} fontWeight={700} fontFamily={c.covered ? MONO : undefined}>
                {c.by}
              </text>
            </>
          );
          return c.covered ? (
            <g key={c.name}>{row}</g>
          ) : (
            <g key={c.name} className="gt-gap-in" style={{ animationDelay: "1.4s" }}>
              {row}
            </g>
          );
        })}
        <g className="gt-gap-in" style={{ animationDelay: "3.2s" }}>
          <path d="M 640 316 V 356" stroke={GREEN} strokeWidth={4} fill="none" />
          <path d="M 626 346 L 640 362 L 654 346" stroke={GREEN} strokeWidth={4} fill="none" />
          <rect x={70} y={372} width={1140} height={140} rx={18} fill="var(--secondary)" stroke={GREEN} strokeWidth={3} />
          <text x={100} y={418} fill={GREEN} fontSize={23} fontWeight={700}>
            Your AI agent adds a test for it
          </text>
          <text x={100} y={470} fill="var(--foreground)" fontSize={28} fontFamily={MONO} fontWeight={700}>
            test_busy_thermostat
          </text>
          <text x={1182} y={470} textAnchor="end" fill="var(--foreground)" fontSize={25}>
            now the fifth gold trace
          </text>
        </g>
      </svg>
    </div>
  );
}
