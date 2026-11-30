/* Why look at what code does when it runs. Left: three lines of the made-up
 * thermostat service's source, which look fine. Right: the trace of one test
 * that runs them, with three things marked, each a different kind of thing a
 * trace shows: a query that ran 200 times (cost), a request out to another
 * service (a side effect), and an ownership check that never ran (security).
 * The source and the trace's first line are on screen from the first frame.
 * The three marked lines come in at 1.2 s, 2.4 s and 3.6 s, and the line
 * under both at 5 s. */
const MONO = "ui-monospace, Menlo, monospace";
const AMBER = "#fbbf24";

const SOURCE = ["def send_command(user, id, cmd):", "    device = find_device(id)", "    return transport.send(device, cmd)"];

const MARKS = [
  { step: "SELECT … FROM devices", extra: "ran 200 times", kind: "cost" },
  { step: "POST billing-service/usage", extra: "", kind: "side effect" },
  { step: "check_owner", extra: "never ran", kind: "security" },
];

export default function Why() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes gt-why-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        .gt-why-in { animation: gt-why-in 0.5s ease-out both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <rect x={70} y={34} width={500} height={366} rx={18} fill="var(--secondary)" stroke="var(--border)" strokeWidth={1.5} />
        <text x={98} y={84} fill="var(--foreground)" fontSize={28} fontWeight={700}>
          The source
        </text>
        {SOURCE.map((s, i) => (
          <text key={s} x={98} y={150 + i * 46} fill="var(--muted-foreground)" fontSize={20} fontFamily={MONO} style={{ whiteSpace: "pre" }}>
            {s}
          </text>
        ))}
        <text x={98} y={348} fill="var(--muted-foreground)" fontSize={24}>
          It looks fine when you read it.
        </text>

        <rect x={600} y={34} width={610} height={366} rx={18} fill="var(--secondary)" stroke="var(--border)" strokeWidth={1.5} />
        <text x={628} y={84} fill="var(--foreground)" fontSize={28} fontWeight={700}>
          The trace of one test
        </text>
        <text x={628} y={142} fill="var(--muted-foreground)" fontSize={22} fontFamily={MONO}>
          POST /thermostats/7/command
        </text>
        {MARKS.map((m, i) => {
          const y = 166 + i * 76;
          return (
            <g key={m.step} className="gt-why-in" style={{ animationDelay: `${1.2 + i * 1.2}s` }}>
              <rect x={618} y={y} width={574} height={62} rx={12} fill="none" stroke={AMBER} strokeWidth={2.5} />
              <text x={640} y={y + 40} fill="var(--foreground)" fontSize={21} fontFamily={MONO} fontWeight={700}>
                {m.step}
                <tspan dx={12} fill={AMBER}>
                  {m.extra}
                </tspan>
              </text>
              <text x={1172} y={y + 40} textAnchor="end" fill={AMBER} fontSize={21} fontWeight={700}>
                {m.kind}
              </text>
            </g>
          );
        })}

        <g className="gt-why-in" style={{ animationDelay: "5s" }}>
          <rect x={70} y={424} width={1140} height={84} rx={18} fill="var(--secondary)" stroke={AMBER} strokeWidth={2} />
          <text x={640} y={476} textAnchor="middle" fill="var(--foreground)" fontSize={27} fontWeight={700}>
            The test passed. None of this is in the test result, or in the diff.
          </text>
        </g>
      </svg>
    </div>
  );
}
