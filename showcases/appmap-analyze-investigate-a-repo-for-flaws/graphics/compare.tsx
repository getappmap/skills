/* Why comparing traces is powerful: the trace of one test, a slow reply, on
 * the base (main) and on the head (the retry-on-busy branch) of the made-up
 * thermostat service. The first three steps match. The last differs: the
 * base raises Timeout and answers 504, the head returns False and answers
 * 200 OK. The base column is on screen from the first frame. The head column
 * comes in at 1.5 s, the mark on the last step at 3 s, and the one-line
 * difference at 4.2 s. */
const MONO = "ui-monospace, Menlo, monospace";
const AMBER = "#fbbf24";

const SAME = ["PUT /thermostats/7/target", "  Transport.send('SET 21.5')", "    POST thermostat-7  no reply"];

function Column({ x, label, rev, last }: { x: number; label: string; rev: string; last: string }) {
  return (
    <g>
      <rect x={x} y={34} width={540} height={350} rx={18} fill="var(--secondary)" stroke="var(--border)" strokeWidth={1.5} />
      <text x={x + 30} y={84} fill="var(--foreground)" fontSize={28} fontWeight={700}>
        {label}
        <tspan dx={14} fill="var(--muted-foreground)" fontSize={23} fontWeight={400} fontFamily={MONO}>
          {rev}
        </tspan>
      </text>
      {SAME.map((s, i) => (
        <text key={s} x={x + 30} y={148 + i * 54} fill="var(--muted-foreground)" fontSize={24} fontFamily={MONO} style={{ whiteSpace: "pre" }}>
          {s}
        </text>
      ))}
      <rect x={x + 18} y={292} width={504} height={64} rx={12} fill="none" stroke={AMBER} strokeWidth={3} className="aa-cmp-mark" />
      <text x={x + 30} y={334} fill="var(--foreground)" fontSize={25} fontFamily={MONO} fontWeight={700} style={{ whiteSpace: "pre" }}>
        {last}
      </text>
    </g>
  );
}

export default function Compare() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes aa-cmp-fade { from { opacity: 0; } to { opacity: 1; } }
        .aa-cmp-head { animation: aa-cmp-fade 0.6s ease-out 1.5s both; }
        .aa-cmp-mark { animation: aa-cmp-fade 0.5s ease-out 3s both; }
        .aa-cmp-line { animation: aa-cmp-fade 0.6s ease-out 4.2s both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <Column x={70} label="Base" rev="main" last="raises Timeout, answers 504" />
        <g className="aa-cmp-head">
          <Column x={670} label="Head" rev="retry-on-busy" last="returns False, answers 200" />
        </g>
        <g className="aa-cmp-line">
          <rect x={70} y={412} width={1140} height={104} rx={18} fill="var(--secondary)" stroke={AMBER} strokeWidth={2} />
          <text x={100} y={452} fill="var(--muted-foreground)" fontSize={22}>
            What the comparison reports for test_slow_reply
          </text>
          <text x={100} y={494} fill={AMBER} fontSize={26} fontFamily={MONO} fontWeight={700}>
            changed send to return False instead of raising Timeout
          </text>
        </g>
      </svg>
    </div>
  );
}
