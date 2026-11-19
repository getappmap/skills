/* The test run as the agent reports it: five tests of the made-up thermostat
 * client, each with a trace. The two tests the agent wrote are labelled
 * "new". Both fail, which makes each a finding (findings 1 and 2 in the report). The first two rows are
 * on screen from the first frame; rows 3 to 5 come in one by one. */
const MONO = "ui-monospace, Menlo, monospace";
const RED = "#f87171";
const GREEN = "#4ade80";

const TESTS = [
  { name: "test_read_temperature", pass: true, isNew: false },
  { name: "test_set_target", pass: true, isNew: false },
  { name: "test_status_after_restart", pass: true, isNew: false },
  { name: "test_slow_reply", pass: false, isNew: true },
  { name: "test_busy_thermostat", pass: false, isNew: true },
];

export default function Work() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes aa-work-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        .aa-work-row { animation: aa-work-in 0.45s ease-out both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <text x={70} y={52} fill="var(--muted-foreground)" fontSize={24} fontWeight={700}>
          TEST
        </text>
        <text x={850} y={52} fill="var(--muted-foreground)" fontSize={24} fontWeight={700}>
          RESULT
        </text>
        <text x={1210} y={52} textAnchor="end" fill="var(--muted-foreground)" fontSize={24} fontWeight={700}>
          TRACE
        </text>
        {TESTS.map((t, i) => {
          const y = 74 + i * 94;
          const color = t.pass ? GREEN : RED;
          const row = (
            <>
              <rect x={70} y={y} width={1140} height={78} rx={16} fill="var(--secondary)" stroke={t.pass ? "var(--border)" : RED} strokeWidth={t.pass ? 1.5 : 3} />
              <text x={98} y={y + 49} fill="var(--foreground)" fontSize={26} fontFamily={MONO}>
                {t.name}
              </text>
              {t.isNew ? (
                <>
                  <rect x={t.name.length * 15.7 + 116} y={y + 20} width={76} height={38} rx={19} fill="var(--primary)" />
                  <text x={t.name.length * 15.7 + 154} y={y + 47} textAnchor="middle" fill="#fff" fontSize={21} fontWeight={700}>
                    new
                  </text>
                </>
              ) : null}
              <text x={850} y={y + 49} fill={color} fontSize={26} fontWeight={700}>
                {t.pass ? "passed" : "failed: a finding"}
              </text>
              <text x={1210 - 28} y={y + 49} textAnchor="end" fill="var(--muted-foreground)" fontSize={24}>
                recorded
              </text>
            </>
          );
          return i < 2 ? (
            <g key={t.name}>{row}</g>
          ) : (
            <g key={t.name} className="aa-work-row" style={{ animationDelay: `${0.8 + (i - 2) * 0.9}s` }}>
              {row}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
