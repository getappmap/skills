/* How the agent decides which tests are missing. Left: four functions of the
 * made-up thermostat client, with how often your tests call each. The two
 * with 0 calls are marked at 2 s. Right, at 3.5 s: the test the agent writes
 * for each. The left list is on screen from the first frame. */
const MONO = "ui-monospace, Menlo, monospace";
const RED = "#f87171";
const GREEN = "#4ade80";

const FUNCS = [
  { name: "Transport.send", calls: 12 },
  { name: "Thermostat.read_temperature", calls: 8 },
  { name: "Transport.handle_busy", calls: 0, test: "test_busy_thermostat", what: "a busy thermostat" },
  { name: "Transport.on_timeout", calls: 0, test: "test_slow_reply", what: "a slow reply" },
];

export default function Gaps() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes aa-gaps-fade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes aa-gaps-in { from { opacity: 0; transform: translateX(-16px); } to { opacity: 1; transform: none; } }
        .aa-gaps-mark { animation: aa-gaps-fade 0.5s ease-out 2s both; }
        .aa-gaps-new { animation: aa-gaps-in 0.5s ease-out both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <text x={70} y={62} fill="var(--muted-foreground)" fontSize={24} fontWeight={700}>
          HOW OFTEN YOUR TESTS CALL IT
        </text>
        <text x={800} y={62} fill="var(--muted-foreground)" fontSize={24} fontWeight={700} className="aa-gaps-new" style={{ animationDelay: "3.5s" }}>
          TESTS THE AGENT ADDS
        </text>
        {FUNCS.map((f, i) => {
          const y = 92 + i * 108;
          const zero = f.calls === 0;
          return (
            <g key={f.name}>
              <rect x={70} y={y} width={620} height={88} rx={16} fill="var(--secondary)" stroke="var(--border)" strokeWidth={1.5} />
              {zero ? <rect x={70} y={y} width={620} height={88} rx={16} fill="none" stroke={RED} strokeWidth={3} className="aa-gaps-mark" /> : null}
              <text x={98} y={y + 54} fill="var(--foreground)" fontSize={25} fontFamily={MONO}>
                {f.name}
              </text>
              <text x={664} y={y + 54} textAnchor="end" fill={zero ? RED : "var(--muted-foreground)"} fontSize={25} fontWeight={700}>
                {f.calls} calls
              </text>
              {zero ? (
                <g className="aa-gaps-new" style={{ animationDelay: `${3.5 + (i - 2) * 0.5}s` }}>
                  <line x1={700} y1={y + 44} x2={778} y2={y + 44} stroke={GREEN} strokeWidth={3} />
                  <path d={`M 778 ${y + 44} l -14 -9 v 18 z`} fill={GREEN} />
                  <rect x={800} y={y} width={410} height={88} rx={16} fill="var(--secondary)" stroke={GREEN} strokeWidth={2} />
                  <text x={826} y={y + 38} fill="var(--foreground)" fontSize={24} fontFamily={MONO} fontWeight={700}>
                    {f.test}
                  </text>
                  <text x={826} y={y + 70} fill="var(--muted-foreground)" fontSize={21}>
                    {f.what}
                  </text>
                </g>
              ) : null}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
