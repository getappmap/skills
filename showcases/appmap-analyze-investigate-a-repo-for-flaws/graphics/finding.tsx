/* Finding 1 from the report, drawn large, with the trace excerpt that proves
 * it: one web request in, one send, one request out to the thermostat, then
 * the same cached reply replayed 4,309 times. The finding and the excerpt are on
 * screen from the first frame; the mark round the "4309x" line and the two
 * labels on the right come in at 3.9 s, when the second caption starts.
 * Made-up example, in the form the skill prints. */
const MONO = "ui-monospace, Menlo, monospace";
const RED = "#f87171";

const LINES = [
  "PUT /thermostats/7/target -> 504",
  "  Transport#send(cmd='SET 21.5')   !! Timeout after 1.0s",
  "    GET http://thermostat-7/status -> 503 Busy",
  "    4309x [",
  "      Transport#read_reply -> busy",
  "    ]",
];
const LOOP = 3;
const STEP = 48;
const TOP = 166;

export default function Finding() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes aa-find-fade { from { opacity: 0; } to { opacity: 1; } }
        .aa-find-mark { animation: aa-find-fade 0.5s ease-out 3.9s both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <circle cx={92} cy={62} r={18} fill={RED} />
        <text x={128} y={73} fill="var(--foreground)" fontSize={30} fontWeight={700}>
          1. The retry loop never retries: it replays one cached reply
        </text>
        <rect x={70} y={112} width={1140} height={320} rx={18} fill="var(--secondary)" stroke="var(--border)" strokeWidth={1.5} />
        <rect x={156} y={TOP + LOOP * STEP - 37} width={250} height={54} rx={10} fill="rgba(248, 113, 113, 0.16)" stroke={RED} strokeWidth={3} className="aa-find-mark" />
        {LINES.map((l, i) => (
          <text
            key={l}
            x={104}
            y={TOP + i * STEP}
            fill={i === LOOP ? RED : i === 0 ? "var(--foreground)" : "var(--muted-foreground)"}
            fontSize={i === LOOP ? 30 : 26}
            fontWeight={i === LOOP ? 700 : 400}
            fontFamily={MONO}
            style={{ whiteSpace: "pre" }}
          >
            {l}
          </text>
        ))}
        <g className="aa-find-mark">
          <text x={1174} y={TOP + 2 * STEP} textAnchor="end" fill="var(--foreground)" fontSize={24} fontWeight={700}>
            ◄ the only request sent
          </text>
          <text x={1174} y={TOP + 4 * STEP} textAnchor="end" fill={RED} fontSize={24} fontWeight={700}>
            ◄ the cached reply, not a new request
          </text>
        </g>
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
