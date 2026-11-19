/* What one of the agent's new tests covers: the trace of test_busy_thermostat
 * in the made-up thermostat service, from the web request that comes in,
 * through the database and the service's own code, to the request it sends
 * out. Each step has a label saying which kind it is. The first two steps
 * are on screen from the first frame; the rest come in one by one. */
const MONO = "ui-monospace, Menlo, monospace";

const BLUE = "#60a5fa";
const AMBER = "#fbbf24";
const VIOLET = "#a78bfa";

const STEPS = [
  { indent: 0, text: "PUT /thermostats/7/target", kind: "request in", color: BLUE },
  { indent: 1, text: "SELECT * FROM thermostats WHERE id = 7", kind: "database", color: AMBER },
  { indent: 1, text: "Transport.send('SET 21.5')", kind: "your code", color: "var(--muted-foreground)" },
  { indent: 2, text: "GET http://thermostat-7/status", kind: "request out", color: VIOLET },
  { indent: 1, text: "INSERT INTO command_log ...", kind: "database", color: AMBER },
];

export default function Flow() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes aa-flow-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        .aa-flow-row { animation: aa-flow-in 0.45s ease-out both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <text x={70} y={56} fill="var(--muted-foreground)" fontSize={24} fontWeight={700}>
          THE TRACE OF
          <tspan dx={12} fill="var(--foreground)" fontFamily={MONO} fontWeight={700}>
            test_busy_thermostat
          </tspan>
        </text>
        {STEPS.map((s, i) => {
          const y = 80 + i * 92;
          const x = 70 + s.indent * 44;
          const row = (
            <>
              <rect x={x} y={y} width={1210 - x} height={76} rx={14} fill="var(--secondary)" stroke="var(--border)" strokeWidth={1.5} />
              <rect x={x} y={y} width={8} height={76} rx={4} fill={s.color} />
              <text x={x + 34} y={y + 48} fill="var(--foreground)" fontSize={26} fontFamily={MONO}>
                {s.text}
              </text>
              <rect x={996} y={y + 17} width={190} height={42} rx={21} fill="none" stroke={s.color} strokeWidth={2} />
              <text x={1091} y={y + 46} textAnchor="middle" fill={s.color} fontSize={22} fontWeight={700}>
                {s.kind}
              </text>
            </>
          );
          return i < 2 ? (
            <g key={s.text}>{row}</g>
          ) : (
            <g key={s.text} className="aa-flow-row" style={{ animationDelay: `${1 + (i - 2) * 0.9}s` }}>
              {row}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
