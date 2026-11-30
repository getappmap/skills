/* What you see after a code change: the four gold-trace tests of the made-up
 * thermostat service, recorded again on the retry-on-busy branch, each
 * compared with its gold trace. Three are the same. One, test_send_command,
 * changed in two steps. The heading and the first row are on screen from the
 * first frame; rows 2 to 4 come in from 0.8 s, and the two changed steps at
 * 3.6 s. */
const MONO = "ui-monospace, Menlo, monospace";
const AMBER = "#fbbf24";
const GREEN = "#4ade80";

const TESTS = [
  { name: "test_login", same: true },
  { name: "test_save_schedule", same: true },
  { name: "test_refused_command", same: true },
  { name: "test_send_command", same: false },
];

export default function Review() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes gt-rev-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        .gt-rev-in { animation: gt-rev-in 0.45s ease-out both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <text x={70} y={52} fill="var(--muted-foreground)" fontSize={24} fontWeight={700}>
          BRANCH retry-on-busy
        </text>
        <text x={1210} y={52} textAnchor="end" fill="var(--muted-foreground)" fontSize={24} fontWeight={700}>
          NEW TRACE, COMPARED WITH ITS GOLD TRACE
        </text>
        {TESTS.map((t, i) => {
          const y = 72 + i * 72;
          const row = (
            <>
              <rect x={70} y={y} width={1140} height={60} rx={14} fill="var(--secondary)" stroke={t.same ? "var(--border)" : AMBER} strokeWidth={t.same ? 1.5 : 3} />
              <text x={98} y={y + 39} fill="var(--foreground)" fontSize={24} fontFamily={MONO}>
                {t.name}
              </text>
              <text x={1182} y={y + 39} textAnchor="end" fill={t.same ? GREEN : AMBER} fontSize={24} fontWeight={700}>
                {t.same ? "the same" : "changed in 2 steps"}
              </text>
            </>
          );
          return i === 0 ? (
            <g key={t.name}>{row}</g>
          ) : (
            <g key={t.name} className="gt-rev-in" style={{ animationDelay: `${0.8 + (i - 1) * 0.8}s` }}>
              {row}
            </g>
          );
        })}
        <g className="gt-rev-in" style={{ animationDelay: "3.6s" }}>
          <rect x={70} y={376} width={1140} height={144} rx={18} fill="var(--secondary)" stroke={AMBER} strokeWidth={2} />
          <text x={100} y={414} fill="var(--muted-foreground)" fontSize={21}>
            What changed in test_send_command
          </text>
          <text x={100} y={456} fill={AMBER} fontSize={25} fontFamily={MONO} fontWeight={700} style={{ whiteSpace: "pre" }}>
            + POST thermostat-7 is now sent up to 3 times
          </text>
          <text x={100} y={498} fill={AMBER} fontSize={25} fontFamily={MONO} fontWeight={700} style={{ whiteSpace: "pre" }}>
            - check_owner(user, device) no longer runs
          </text>
        </g>
      </svg>
    </div>
  );
}
