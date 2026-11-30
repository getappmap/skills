/* What makes a good gold trace. Left: one good trace, test_send_command of
 * the made-up thermostat service, step by step, each step labelled with its
 * kind: a web request in, the service's own code, a database query, a request
 * out, and the response back. Right: its three qualities. Under both, faded,
 * the two kinds of trace that don't qualify. The trace is on screen from the
 * first frame. The three qualities come in from 1.2 s and the two that don't
 * qualify at 4.6 s. */
const MONO = "ui-monospace, Menlo, monospace";
const GREEN = "#4ade80";

const STEPS = [
  { step: "POST /thermostats/7/command", kind: "request in" },
  { step: "  check_owner(user, device)", kind: "code" },
  { step: "  SELECT … FROM devices", kind: "database" },
  { step: "  POST thermostat-7", kind: "I/O" },
  { step: "200 OK", kind: "and back" },
];

const QUALITIES = [
  { name: "Moderately sized", what: "40 steps, 12 KB" },
  { name: "Stable", what: "The same on every run" },
  { name: "One part of the app", what: "From the request, and back" },
];

const NOT = [
  { what: "A unit test's trace", why: "one function, nothing else" },
  { what: "A 3 MB trace", why: "one helper, called 9,000 times" },
];

export default function Good() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes gt-good-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        .gt-good-in { animation: gt-good-in 0.5s ease-out both; }
        @keyframes gt-good-dim { from { opacity: 0; } to { opacity: 0.6; } }
        .gt-good-not { opacity: 0.6; animation: gt-good-dim 0.6s ease-out 4.6s both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <rect x={70} y={30} width={680} height={354} rx={18} fill="var(--secondary)" stroke={GREEN} strokeWidth={2.5} />
        <text x={100} y={78} fill="var(--foreground)" fontSize={26} fontWeight={700} fontFamily={MONO}>
          test_send_command
        </text>
        {STEPS.map((s, i) => (
          <g key={s.step}>
            <text x={100} y={134 + i * 52} fill="var(--foreground)" fontSize={22} fontFamily={MONO} style={{ whiteSpace: "pre" }}>
              {s.step}
            </text>
            <text x={722} y={134 + i * 52} textAnchor="end" fill="var(--muted-foreground)" fontSize={21}>
              {s.kind}
            </text>
          </g>
        ))}

        {QUALITIES.map((q, i) => {
          const y = 30 + i * 122;
          return (
            <g key={q.name} className="gt-good-in" style={{ animationDelay: `${1.2 + i * 1}s` }}>
              <rect x={780} y={y} width={430} height={110} rx={16} fill="var(--secondary)" stroke={GREEN} strokeWidth={2.5} />
              <text x={806} y={y + 48} fill={GREEN} fontSize={28} fontWeight={700}>
                {q.name}
              </text>
              <text x={806} y={y + 86} fill="var(--foreground)" fontSize={22}>
                {q.what}
              </text>
            </g>
          );
        })}

        <g className="gt-good-not">
          <text x={70} y={424} fill="var(--muted-foreground)" fontSize={21} fontWeight={700}>
            NOT A GOOD GOLD TRACE
          </text>
          {NOT.map((n, i) => {
            const x = 70 + i * 585;
            return (
              <g key={n.what}>
                <rect x={x} y={440} width={555} height={76} rx={16} fill="var(--secondary)" stroke="var(--border)" strokeWidth={1.5} />
                <text x={x + 26} y={487} fill="var(--foreground)" fontSize={23} fontWeight={700}>
                  {n.what}
                  <tspan dx={12} fill="var(--muted-foreground)" fontSize={21} fontWeight={400}>
                    {n.why}
                  </tspan>
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
