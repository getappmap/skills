/* What a gold trace is: the gold_traces folder of the made-up thermostat
 * service. Left: manifest.yaml, which lists four integration tests. Right:
 * the four committed trace files, one for each test. The manifest is on
 * screen from the first frame; the trace files come in one by one from
 * 1.2 s. */
const MONO = "ui-monospace, Menlo, monospace";

const TESTS = [
  { part: "Logging in", test: "test_login" },
  { part: "Schedules", test: "test_save_schedule" },
  { part: "Sending commands", test: "test_send_command" },
  { part: "Sending commands", test: "test_refused_command" },
];

export default function What() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes gt-what-in { from { opacity: 0; transform: translateX(-12px); } to { opacity: 1; transform: none; } }
        .gt-what-file { animation: gt-what-in 0.45s ease-out both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <text x={70} y={58} fill="var(--muted-foreground)" fontSize={24} fontFamily={MONO}>
          thermostat-service/gold_traces/
        </text>

        <rect x={70} y={84} width={520} height={436} rx={18} fill="var(--secondary)" stroke="var(--border)" strokeWidth={1.5} />
        <text x={100} y={134} fill="var(--foreground)" fontSize={27} fontWeight={700} fontFamily={MONO}>
          manifest.yaml
        </text>
        <text x={100} y={170} fill="var(--muted-foreground)" fontSize={21}>
          The integration tests to keep a trace of
        </text>
        {TESTS.map((t, i) => {
          const y = 196 + i * 78;
          return (
            <g key={t.test}>
              <text x={100} y={y + 28} fill="var(--muted-foreground)" fontSize={20}>
                {t.part}
              </text>
              <text x={100} y={y + 58} fill="var(--foreground)" fontSize={23} fontFamily={MONO}>
                {t.test}
              </text>
            </g>
          );
        })}

        <text x={690} y={134} fill="var(--foreground)" fontSize={27} fontWeight={700}>
          The gold traces
        </text>
        <text x={690} y={170} fill="var(--muted-foreground)" fontSize={21}>
          One committed trace for each test
        </text>
        {TESTS.map((t, i) => {
          const y = 196 + i * 78;
          return (
            <g key={t.test} className="gt-what-file" style={{ animationDelay: `${1.2 + i * 0.7}s` }}>
              <path d={`M 596 ${y + 36} H 668`} stroke="var(--primary)" strokeWidth={3} fill="none" />
              <path d={`M 660 ${y + 28} L 672 ${y + 36} L 660 ${y + 44}`} stroke="var(--primary)" strokeWidth={3} fill="none" />
              <rect x={690} y={y + 4} width={520} height={62} rx={14} fill="var(--secondary)" stroke="var(--primary)" strokeWidth={2} />
              <text x={714} y={y + 44} fill="var(--foreground)" fontSize={21} fontFamily={MONO}>
                {t.test}.appmap.json
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
