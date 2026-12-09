/* Step 5, the fix the review asks for: the membership check in front of every
 * operation that takes a project id. That is the shape of Onlook's own
 * complete fix, PR 3129 (Jul 2026), which applies verifyProjectAccess and its
 * siblings across every project-scoped router. The five already-checked
 * operations are on screen from the first frame; the rest gain the check one
 * by one from the caption "all". Every name is a real tRPC procedure. */
const MONO = "ui-monospace, Menlo, monospace";
const GREEN = "#4ade80";

const BEFORE = ["project.update", "project.delete", "project.addTag", "project.removeTag", "captureScreenshot"];
const NEW = ["project.get", "settings.upsert", "member.remove", "branch.create", "frame.update", "frame.delete", "branch.fork", "settings.delete", "member.list", "invitation.list"];

function Op({ x, y, name, className, delay }: { x: number; y: number; name: string; className?: string; delay?: string }) {
  return (
    <g className={className} style={delay ? { animationDelay: delay } : undefined}>
      <rect x={x} y={y} width={360} height={56} rx={12} fill="var(--secondary)" stroke={GREEN} strokeWidth={2} />
      <text x={x + 22} y={y + 37} fill="var(--foreground)" fontSize={23} fontFamily={MONO}>{name}</text>
      <text x={x + 338} y={y + 38} textAnchor="end" fill={GREEN} fontSize={27} fontWeight={800}>✓</text>
    </g>
  );
}

export default function Solution() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes ol-sol-in { from { opacity: 0; transform: scale(0.96); } to { opacity: 1; transform: none; } }
        .ol-sol-new { animation: ol-sol-in 0.4s ease-out both; transform-box: fill-box; transform-origin: center; }
        .ol-sol-more { animation: ol-sol-in 0.4s ease-out both; animation-delay: calc(var(--caption-all-start) + 2.6s); }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <rect x={40} y={16} width={680} height={58} rx={14} fill="none" stroke="var(--primary)" strokeWidth={3} />
        <text x={64} y={55} fill="var(--primary)" fontSize={25} fontFamily={MONO} fontWeight={700}>check membership first</text>
        <text x={696} y={55} textAnchor="end" fill="var(--support)" fontSize={22}>every operation with a project id</text>
        <text x={1240} y={55} textAnchor="end" fill="var(--support)" fontSize={22}>like Onlook's PR 3129</text>
        {BEFORE.map((n, i) => (
          <Op key={n} x={40} y={96 + i * 72} name={n} />
        ))}
        {NEW.map((n, i) => {
          const col = Math.floor(i / 5);
          const row = i % 5;
          return (
            <Op
              key={n}
              x={440 + col * 400}
              y={96 + row * 72}
              name={n}
              className="ol-sol-new"
              delay={`calc(var(--caption-all-start) + ${i * 0.22}s)`}
            />
          );
        })}
        <g className="ol-sol-more">
          <text x={640} y={490} textAnchor="middle" fill={GREEN} fontSize={27} fontWeight={700}>… and every other one</text>
        </g>
      </svg>
    </div>
  );
}
