/* Finding 1 from the report, drawn large, with the trace excerpt that proves
 * it: one web request in, one send, then a request out repeated 4,309 times.
 * The finding and the excerpt are on screen from the first frame; the mark
 * round the "4309x" line comes in at 2 s. Made-up example, in the form the
 * skill prints. */
const MONO = "ui-monospace, Menlo, monospace";
const RED = "#f87171";

const LINES = [
  "PUT /thermostats/7/target -> 504",
  "  Transport#send(cmd='SET 21.5')   !! Timeout after 5.0s",
  "    4309x [",
  "      GET http://thermostat-7/status -> 503 Busy",
  "    ]",
];

export default function Finding() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes aa-find-fade { from { opacity: 0; } to { opacity: 1; } }
        .aa-find-mark { animation: aa-find-fade 0.5s ease-out 2s both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <circle cx={92} cy={62} r={18} fill={RED} />
        <text x={128} y={73} fill="var(--foreground)" fontSize={31} fontWeight={700}>
          1. A busy thermostat gets 4,309 requests in 5 seconds, with no wait
        </text>
        <rect x={70} y={112} width={1140} height={320} rx={18} fill="var(--secondary)" stroke="var(--border)" strokeWidth={1.5} />
        <rect x={156} y={240} width={250} height={56} rx={10} fill="rgba(248, 113, 113, 0.16)" stroke={RED} strokeWidth={3} className="aa-find-mark" />
        {LINES.map((l, i) => (
          <text
            key={l}
            x={104}
            y={174 + i * 56}
            fill={i === 2 ? RED : i === 0 ? "var(--foreground)" : "var(--muted-foreground)"}
            fontSize={i === 2 ? 30 : 26}
            fontWeight={i === 2 ? 700 : 400}
            fontFamily={MONO}
            style={{ whiteSpace: "pre" }}
          >
            {l}
          </text>
        ))}
        <text x={70} y={488} fill="var(--muted-foreground)" fontSize={24}>
          Evidence: a count, from the trace of
          <tspan dx={10} fill="var(--foreground)" fontFamily={MONO}>
            test_busy_thermostat
          </tspan>
        </text>
      </svg>
    </div>
  );
}
