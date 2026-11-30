/* How you get gold traces: a prompt with the request typed in, and the three
 * things the agent takes care of. The prompt is on screen from the first
 * frame; the cards come in after 1 s. The prompt is plain on purpose: it is
 * not drawn as any one agent's product. */
const MONO = "ui-monospace, Menlo, monospace";

const JOBS = [
  { name: "Picks the tests", lines: ["One integration test for each", "important part of the app"] },
  { name: "Commits the traces", lines: ["In gold_traces, next to", "your code"] },
  { name: "Keeps them current", lines: ["Updates them as the", "code changes"] },
];

export default function Ask() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes gt-ask-in { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        .gt-ask-card { animation: gt-ask-in 0.5s ease-out both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <rect x={70} y={44} width={1140} height={150} rx={20} fill="var(--secondary)" stroke="var(--border)" strokeWidth={1.5} />
        <text x={104} y={92} fill="var(--muted-foreground)" fontSize={22}>
          Ask your AI agent
        </text>
        <text x={104} y={148} fontSize={29} fontFamily={MONO} fontWeight={700}>
          <tspan fill="var(--muted-foreground)">› </tspan>
          <tspan fill="var(--primary)">/appmap-gold-traces</tspan>
          <tspan fill="var(--foreground)" dx={16}>
            create gold traces for this project
          </tspan>
        </text>
        {JOBS.map((j, i) => {
          const x = 70 + i * 390;
          return (
            <g key={j.name} className="gt-ask-card" style={{ animationDelay: `${1 + i * 0.9}s` }}>
              <rect x={x} y={250} width={360} height={230} rx={18} fill="var(--secondary)" stroke="var(--border)" strokeWidth={1.5} />
              <text x={x + 30} y={318} fill="var(--foreground)" fontSize={32} fontWeight={700}>
                {j.name}
              </text>
              {j.lines.map((l, k) => (
                <text key={l} x={x + 30} y={372 + k * 34} fill="var(--muted-foreground)" fontSize={22}>
                  {l}
                </text>
              ))}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
