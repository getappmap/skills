/* Why gold traces are the answer. Two traces of the same test of the made-up
 * thermostat service, from before a code change and from after. One step
 * differs: the ownership check is gone. Under each trace, how you get it.
 * The "before" trace is on screen from the first frame. The "after" trace
 * comes in at 1.2 s, the mark on the differing step at 2.4 s, "record the
 * test now" at 3.4 s, and the two ways to get the "before" trace at 4.4 s
 * and 5.4 s. */
const MONO = "ui-monospace, Menlo, monospace";
const AMBER = "#fbbf24";
const GREEN = "#4ade80";

const BEFORE = ["POST /thermostats/7/command", "  check_owner(user, device)", "  SELECT … FROM devices", "  POST thermostat-7"];
const AFTER = ["POST /thermostats/7/command", "  (no check_owner)", "  SELECT … FROM devices", "  POST thermostat-7"];

function Trace({ x, label, steps }: { x: number; label: string; steps: string[] }) {
  return (
    <g>
      <rect x={x} y={30} width={540} height={262} rx={18} fill="var(--secondary)" stroke="var(--border)" strokeWidth={1.5} />
      <text x={x + 30} y={76} fill="var(--foreground)" fontSize={27} fontWeight={700}>
        {label}
      </text>
      {steps.map((s, i) => (
        <text
          key={s}
          x={x + 30}
          y={126 + i * 44}
          fill={i === 1 ? "var(--foreground)" : "var(--muted-foreground)"}
          fontSize={23}
          fontFamily={MONO}
          fontWeight={i === 1 ? 700 : 400}
          style={{ whiteSpace: "pre" }}
        >
          {s}
        </text>
      ))}
      <rect x={x + 18} y={142} width={504} height={44} rx={10} fill="none" stroke={AMBER} strokeWidth={3} className="gt-base-mark" />
    </g>
  );
}

export default function Baseline() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes gt-base-fade { from { opacity: 0; } to { opacity: 1; } }
        .gt-base-after { animation: gt-base-fade 0.6s ease-out 1.2s both; }
        .gt-base-mark { animation: gt-base-fade 0.5s ease-out 2.4s both; }
        .gt-base-now { animation: gt-base-fade 0.5s ease-out 3.4s both; }
        .gt-base-hard { animation: gt-base-fade 0.5s ease-out 4.4s both; }
        .gt-base-gold { animation: gt-base-fade 0.5s ease-out 5.4s both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <Trace x={70} label="Before the code change" steps={BEFORE} />
        <g className="gt-base-after">
          <Trace x={670} label="After the code change" steps={AFTER} />
        </g>

        <g className="gt-base-now">
          <rect x={670} y={312} width={540} height={92} rx={16} fill="var(--secondary)" stroke="var(--border)" strokeWidth={1.5} />
          <text x={700} y={348} fill="var(--muted-foreground)" fontSize={21}>
            How you get it
          </text>
          <text x={700} y={384} fill="var(--foreground)" fontSize={25} fontWeight={700}>
            Record the test now.
          </text>
        </g>

        <g className="gt-base-hard">
          <rect x={70} y={312} width={540} height={92} rx={16} fill="var(--secondary)" stroke="var(--border)" strokeWidth={1.5} />
          <text x={100} y={348} fill="var(--muted-foreground)" fontSize={21}>
            Without gold traces, every time
          </text>
          <text x={100} y={384} fill="var(--foreground)" fontSize={22} fontWeight={700}>
            Check out the old code, set it up, run it.
          </text>
        </g>
        <g className="gt-base-gold">
          <rect x={70} y={420} width={540} height={92} rx={16} fill="var(--secondary)" stroke={GREEN} strokeWidth={3} />
          <text x={100} y={456} fill={GREEN} fontSize={21} fontWeight={700}>
            With gold traces
          </text>
          <text x={100} y={492} fill="var(--foreground)" fontSize={25} fontWeight={700}>
            It's already in your repository.
          </text>
        </g>
      </svg>
    </div>
  );
}
