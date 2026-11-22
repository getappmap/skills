/* How you start: a prompt with the request typed in, and the three kinds
 * of code change you can point the skill at: a branch, a commit, a pull
 * request. The example in this video is a branch.
 * The prompt is on screen from the first frame; the cards come in at 3.6 s,
 * when the second caption starts.
 * The prompt is plain on purpose: it is not drawn as any one agent's product. */
const MONO = "ui-monospace, Menlo, monospace";
const CARDS_AT = 3.6; // seconds: when the second caption starts

const TARGETS = [
  { name: "A branch", what: "Everything it changed", example: true },
  { name: "A commit", what: "One change", example: false },
  { name: "A pull request", what: "Before you merge", example: false },
];

export default function Ask() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes aa-ask-in { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        .aa-ask-card { animation: aa-ask-in 0.5s ease-out both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <rect x={70} y={44} width={1140} height={150} rx={20} fill="var(--secondary)" stroke="var(--border)" strokeWidth={1.5} />
        <text x={104} y={92} fill="var(--muted-foreground)" fontSize={22}>
          Ask your AI agent
        </text>
        <text x={104} y={150} fontSize={34} fontFamily={MONO} fontWeight={700}>
          <tspan fill="var(--muted-foreground)">› </tspan>
          <tspan fill="var(--primary)">/appmap-analyze</tspan>
          <tspan fill="var(--foreground)" dx={18}>
            the network-thermostats branch
          </tspan>
        </text>
        {TARGETS.map((t, i) => {
          const x = 70 + i * 390;
          return (
            <g key={t.name} className="aa-ask-card" style={{ animationDelay: `${CARDS_AT + i * 0.45}s` }}>
              <rect
                x={x}
                y={250}
                width={360}
                height={230}
                rx={18}
                fill="var(--secondary)"
                stroke={t.example ? "var(--primary)" : "var(--border)"}
                strokeWidth={t.example ? 3 : 1.5}
              />
              <text x={x + 32} y={318} fill="var(--foreground)" fontSize={36} fontWeight={700}>
                {t.name}
              </text>
              <text x={x + 32} y={368} fill="var(--muted-foreground)" fontSize={23}>
                {t.what}
              </text>
              {t.example ? (
                <>
                  <rect x={x + 32} y={408} width={214} height={42} rx={21} fill="var(--primary)" />
                  <text x={x + 139} y={437} textAnchor="middle" fill="#fff" fontSize={22} fontWeight={700}>
                    in this example
                  </text>
                </>
              ) : null}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
