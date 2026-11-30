/* Gold traces tell you how closely to review a code change. Two branches of
 * the made-up thermostat service, side by side. rename-settings changes 14
 * files and no gold trace: a quick review is enough. retry-on-busy changes 3
 * files and one gold trace: review it closely. The bigger diff is the trivial
 * one. The first branch and its counts are on screen from the first frame.
 * Its verdict comes in at 1.2 s, the second branch at 2.4 s, and its verdict
 * at 3.8 s. */
const MONO = "ui-monospace, Menlo, monospace";
const AMBER = "#fbbf24";
const GREEN = "#4ade80";

function Branch({ x, name, files, traces, color, verdict, why, delay }: { x: number; name: string; files: string; traces: string; color: string; verdict: string; why: string; delay: string }) {
  return (
    <g>
      <rect x={x} y={34} width={540} height={480} rx={18} fill="var(--secondary)" stroke="var(--border)" strokeWidth={1.5} />
      <text x={x + 34} y={86} fill="var(--muted-foreground)" fontSize={22}>
        Branch
        <tspan dx={12} fill="var(--foreground)" fontSize={27} fontWeight={700} fontFamily={MONO}>
          {name}
        </tspan>
      </text>
      <text x={x + 34} y={160} fill="var(--foreground)" fontSize={34} fontWeight={700}>
        {files}
      </text>
      <text x={x + 34} y={194} fill="var(--muted-foreground)" fontSize={22}>
        files changed
      </text>
      <text x={x + 34} y={268} fill={color} fontSize={34} fontWeight={700}>
        {traces}
      </text>
      <text x={x + 34} y={302} fill="var(--muted-foreground)" fontSize={22}>
        gold traces changed
      </text>
      <g className="gt-tri-in" style={{ animationDelay: delay }}>
        <rect x={x + 24} y={346} width={492} height={140} rx={16} fill="none" stroke={color} strokeWidth={3} />
        <text x={x + 48} y={402} fill={color} fontSize={30} fontWeight={700}>
          {verdict}
        </text>
        <text x={x + 48} y={448} fill="var(--foreground)" fontSize={23}>
          {why}
        </text>
      </g>
    </g>
  );
}

export default function Triage() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes gt-tri-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        .gt-tri-in { animation: gt-tri-in 0.5s ease-out both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <Branch x={70} name="rename-settings" files="14" traces="0 of 4" color={GREEN} verdict="A quick review is enough" why="It behaves the way it reads." delay="1.2s" />
        <g className="gt-tri-in" style={{ animationDelay: "2.4s" }}>
          <Branch x={670} name="retry-on-busy" files="3" traces="1 of 4" color={AMBER} verdict="Review it closely" why="Its behavior changed in two steps." delay="3.8s" />
        </g>
      </svg>
    </div>
  );
}
