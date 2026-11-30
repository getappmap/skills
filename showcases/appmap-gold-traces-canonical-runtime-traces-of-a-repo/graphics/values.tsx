/* Gold traces are safe to commit. One part of the trace of test_login of the
 * made-up thermostat service, as recorded and as committed. As recorded, it
 * holds an email address and a session token. As committed, each value is a
 * placeholder. The function names and the SQL are the same on both sides.
 * The recorded side is on screen from the first frame, with its two values
 * marked at 1 s. The committed side comes in at 2.2 s and the line under
 * both at 4 s. */
const MONO = "ui-monospace, Menlo, monospace";
const RED = "#f87171";
const GREEN = "#4ade80";

const RECORDED = ["POST /login", '  email = "kim@example.com"', '  token = "sk_live_9f2c41…"', "  SELECT … FROM users"];
const COMMITTED = ["POST /login", "  email = <v1>", "  token = <v2>", "  SELECT … FROM users"];

function Side({ x, label, note, steps, color, markClass }: { x: number; label: string; note: string; steps: string[]; color: string; markClass: string }) {
  return (
    <g>
      <rect x={x} y={34} width={540} height={350} rx={18} fill="var(--secondary)" stroke="var(--border)" strokeWidth={1.5} />
      <text x={x + 30} y={84} fill="var(--foreground)" fontSize={28} fontWeight={700}>
        {label}
      </text>
      {steps.map((s, i) => (
        <text
          key={s}
          x={x + 30}
          y={146 + i * 54}
          fill={i === 1 || i === 2 ? "var(--foreground)" : "var(--muted-foreground)"}
          fontSize={23}
          fontFamily={MONO}
          fontWeight={i === 1 || i === 2 ? 700 : 400}
          style={{ whiteSpace: "pre" }}
        >
          {s}
        </text>
      ))}
      <g className={markClass}>
        <rect x={x + 18} y={164} width={504} height={104} rx={12} fill="none" stroke={color} strokeWidth={3} />
        <text x={x + 30} y={352} fill={color} fontSize={23} fontWeight={700}>
          {note}
        </text>
      </g>
    </g>
  );
}

export default function Values() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes gt-val-fade { from { opacity: 0; } to { opacity: 1; } }
        .gt-val-mark { animation: gt-val-fade 0.5s ease-out 1s both; }
        .gt-val-side { animation: gt-val-fade 0.6s ease-out 2.2s both; }
        .gt-val-line { animation: gt-val-fade 0.6s ease-out 4s both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <Side x={70} label="As recorded" note="Must not go into git" steps={RECORDED} color={RED} markClass="gt-val-mark" />
        <g className="gt-val-side">
          <Side x={670} label="As committed" note="Placeholders, safe to commit" steps={COMMITTED} color={GREEN} markClass="" />
        </g>
        <g className="gt-val-line">
          <rect x={70} y={412} width={1140} height={100} rx={18} fill="var(--secondary)" stroke={GREEN} strokeWidth={2} />
          <text x={640} y={472} textAnchor="middle" fill="var(--foreground)" fontSize={26} fontWeight={700}>
            The function names and the SQL stay, so it still shows what the code did.
          </text>
        </g>
      </svg>
    </div>
  );
}
