/* The fix (PR 3062, Dec 2025): one helper, verifyProjectAccess, called from
 * five project operations. The "not checked" side comes in with the caption
 * "missed": get, settings.upsert and member.remove first (the three the
 * recordings prove open), then the rest. Source: git diff cb97e012 57ce1ccf
 * (41 lines, helper.ts and project.ts). */
const MONO = "ui-monospace, Menlo, monospace";
const GREEN = "#4ade80";
const RED = "#f87171";

const CHECKED = ["project.update", "project.delete", "project.addTag", "project.removeTag", "project.captureScreenshot"];
const OPEN = ["project.get", "settings.upsert", "member.remove"];
const OTHERS = ["branch.create", "frame.update"];

function Row({ x, y, w, name, color, mark, dim = false }: { x: number; y: number; w: number; name: string; color: string; mark: string; dim?: boolean }) {
  return (
    <g opacity={dim ? 0.6 : 1}>
      <rect x={x} y={y} width={w} height={56} rx={12} fill="var(--secondary)" stroke={color} strokeWidth={dim ? 1.5 : 2.5} strokeOpacity={dim ? 0.5 : 0.9} />
      <text x={x + 24} y={y + 37} fill="var(--foreground)" fontSize={24} fontFamily={MONO}>{name}</text>
      <text x={x + w - 24} y={y + 38} textAnchor="end" fill={color} fontSize={28} fontWeight={800}>{mark}</text>
    </g>
  );
}

export default function Fix() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes ol-fix-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .ol-fix-open { animation: ol-fix-in 0.5s ease-out both; animation-delay: var(--caption-missed-start); }
        .ol-fix-rest { animation: ol-fix-in 0.5s ease-out both; animation-delay: calc(var(--caption-missed-start) + 1.6s); }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <rect x={60} y={20} width={520} height={62} rx={14} fill="none" stroke="var(--primary)" strokeWidth={3} />
        <text x={84} y={61} fill="var(--primary)" fontSize={27} fontFamily={MONO} fontWeight={700}>verifyProjectAccess()</text>
        <text x={560} y={61} textAnchor="end" fill="var(--support)" fontSize={23}>the fix · 41 lines</text>
        <path d="M 320 86 V 112" stroke="var(--primary)" strokeWidth={3} />

        <text x={60} y={140} fill={GREEN} fontSize={24} fontWeight={700}>CHECKED · 5</text>
        {CHECKED.map((n, i) => (
          <Row key={n} x={60} y={156 + i * 68} w={520} name={n} color={GREEN} mark="✓" />
        ))}

        <g className="ol-fix-open">
          <text x={700} y={140} fill={RED} fontSize={24} fontWeight={700}>NOT CHECKED · ABOUT 40</text>
          {OPEN.map((n, i) => (
            <Row key={n} x={700} y={156 + i * 68} w={520} name={n} color={RED} mark="✕" />
          ))}
        </g>
        <g className="ol-fix-rest">
          {OTHERS.map((n, i) => (
            <Row key={n} x={700} y={360 + i * 68} w={520} name={n} color={RED} mark="✕" dim />
          ))}
          <text x={960} y={524} textAnchor="middle" fill="var(--support)" fontSize={24}>… and about 35 more</text>
        </g>
      </svg>
    </div>
  );
}
