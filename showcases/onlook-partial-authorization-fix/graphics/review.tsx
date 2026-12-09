/* Step 4, the AppMap review of the fix, findings first. One high, one medium,
 * one low, as in the case's REVIEW.md. The high finding cites the three
 * stranger recordings that are identical before and after the fix. The
 * findings are on screen from the first frame; the proof and the verdict come
 * with the caption "proof". */
const MONO = "ui-monospace, Menlo, monospace";
const RED = "#f87171";
const AMBER = "#fbbf24";

const FINDINGS = [
  { level: "HIGH", color: RED, text: "Strangers can still change projects the fix didn't touch" },
  { level: "MEDIUM", color: AMBER, text: "A refused stranger gets a server error, not a refusal" },
  { level: "LOW", color: "var(--support)", text: "The check reads more of the database than it needs" },
];

const PROOF = ["member.remove", "project.get", "settings.upsert"];

export default function Review() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes ol-rev-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .ol-rev-proof { animation: ol-rev-in 0.5s ease-out both; animation-delay: var(--caption-proof-start); }
        .ol-rev-block { animation: ol-rev-in 0.5s ease-out both; animation-delay: calc(var(--caption-proof-start) + 2s); }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <rect x={60} y={14} width={1160} height={532} rx={20} fill="var(--secondary)" stroke="var(--border)" strokeWidth={2} />
        <text x={96} y={62} fill="var(--muted-foreground)" fontSize={24} fontWeight={700}>APPMAP REVIEW · THE SECURITY FIX</text>
        <g className="ol-rev-block">
          <rect x={940} y={32} width={250} height={46} rx={23} fill={RED} />
          <text x={1065} y={63} textAnchor="middle" fill="#1a0505" fontSize={23} fontWeight={800}>block the merge</text>
        </g>
        {FINDINGS.map((f, i) => {
          const y = i === 0 ? 92 : 300 + (i - 1) * 104;
          return (
            <g key={f.level}>
              <rect x={96} y={y} width={1090} height={i === 0 ? 192 : 88} rx={14} fill="var(--card)" stroke={f.color} strokeWidth={i === 0 ? 3 : 1.5} />
              <rect x={120} y={y + 22} width={130} height={42} rx={21} fill="none" stroke={f.color} strokeWidth={2.5} />
              <text x={185} y={y + 51} textAnchor="middle" fill={f.color} fontSize={22} fontWeight={800}>{f.level}</text>
              <text x={276} y={y + 52} fill="var(--foreground)" fontSize={i === 0 ? 28 : 25} fontWeight={i === 0 ? 700 : 400}>{f.text}</text>
            </g>
          );
        })}
        <g className="ol-rev-proof">
          <text x={276} y={208} fill="var(--support)" fontSize={23}>proof: unchanged recordings</text>
          {PROOF.map((p, i) => (
            <g key={p}>
              <rect x={276 + i * 290} y={224} width={270} height={46} rx={10} fill="var(--secondary)" stroke={RED} strokeWidth={2} />
              <text x={276 + i * 290 + 135} y={255} textAnchor="middle" fill="var(--foreground)" fontSize={23} fontFamily={MONO}>{p}</text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
