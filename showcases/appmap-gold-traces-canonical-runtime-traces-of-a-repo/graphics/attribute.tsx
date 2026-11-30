/* Each change in behavior is matched to the code change that caused it. Left:
 * the two behavior changes found on the retry-on-busy branch of the made-up
 * thermostat service. Right: the code change behind each. The repeated
 * request comes from the new retry loop, which is what the branch is for:
 * expected. The missing ownership check comes from an edit to a shared
 * helper the branch never meant to change: unexpected. The two behavior
 * changes are on screen from the first frame. The first match comes in at
 * 1.2 s, the second at 3 s, and the two lines under them at 4.6 s. */
const MONO = "ui-monospace, Menlo, monospace";
const RED = "#f87171";
const GREEN = "#4ade80";

const PAIRS = [
  { behavior: "POST thermostat-7", detail: "now sent up to 3 times", file: "transport.py", code: "the new retry loop", verdict: "expected", why: "It's what the branch is for.", color: GREEN, delay: 1.2 },
  { behavior: "check_owner", detail: "no longer runs", file: "helpers.py", code: "an edit to find_device", verdict: "unexpected", why: "The branch never meant this.", color: RED, delay: 3 },
];

export default function Attribute() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes gt-att-fade { from { opacity: 0; } to { opacity: 1; } }
        .gt-att-in { animation: gt-att-fade 0.6s ease-out both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <text x={70} y={52} fill="var(--muted-foreground)" fontSize={24} fontWeight={700}>
          BEHAVIOR THAT CHANGED
        </text>
        <text x={1210} y={52} textAnchor="end" fill="var(--muted-foreground)" fontSize={24} fontWeight={700}>
          CODE THAT CHANGED
        </text>
        {PAIRS.map((p, i) => {
          const y = 76 + i * 174;
          return (
            <g key={p.behavior}>
              <rect x={70} y={y} width={410} height={150} rx={18} fill="var(--secondary)" stroke="var(--border)" strokeWidth={1.5} />
              <text x={98} y={y + 62} fill="var(--foreground)" fontSize={26} fontFamily={MONO} fontWeight={700}>
                {p.behavior}
              </text>
              <text x={98} y={y + 106} fill="var(--muted-foreground)" fontSize={24}>
                {p.detail}
              </text>
              <g className="gt-att-in" style={{ animationDelay: `${p.delay}s` }}>
                <path d={`M 480 ${y + 75} H 800`} stroke={p.color} strokeWidth={4} fill="none" />
                <rect x={530} y={y + 49} width={220} height={52} rx={26} fill={p.color} />
                <text x={640} y={y + 84} textAnchor="middle" fill="#0d0a1a" fontSize={25} fontWeight={700}>
                  {p.verdict}
                </text>
                <rect x={800} y={y} width={410} height={150} rx={18} fill="var(--secondary)" stroke={p.color} strokeWidth={3} />
                <text x={828} y={y + 50} fill="var(--foreground)" fontSize={26} fontFamily={MONO} fontWeight={700}>
                  {p.file}
                </text>
                <text x={828} y={y + 88} fill="var(--muted-foreground)" fontSize={24}>
                  {p.code}
                </text>
                <text x={828} y={y + 124} fill={p.color} fontSize={22} fontWeight={700}>
                  {p.why}
                </text>
              </g>
            </g>
          );
        })}
        <g className="gt-att-in" style={{ animationDelay: "4.6s" }}>
          <text x={640} y={460} textAnchor="middle" fill="var(--foreground)" fontSize={25} fontWeight={700}>
            The expected change becomes the new gold trace.
          </text>
          <text x={640} y={502} textAnchor="middle" fill="var(--muted-foreground)" fontSize={22}>
            The appmap-review skill does this matching.
          </text>
        </g>
      </svg>
    </div>
  );
}
