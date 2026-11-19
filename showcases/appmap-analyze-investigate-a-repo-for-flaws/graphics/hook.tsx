/* Why runtime data: the same loop, read and then run. Left: three lines of
 * source from the made-up thermostat service, a retry loop that looks fine.
 * Right, at 2 s: what a trace of it shows, 4,309 requests in five seconds.
 * The source panel is on screen from the first frame. The same number comes
 * back on the finding slide. */
const MONO = "ui-monospace, Menlo, monospace";
const RED = "#f87171";

export default function Hook() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes aa-hook-in { from { opacity: 0; transform: translateX(-16px); } to { opacity: 1; transform: none; } }
        .aa-hook-run { animation: aa-hook-in 0.6s ease-out 2s both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <text x={70} y={62} fill="var(--muted-foreground)" fontSize={24} fontWeight={700}>
          WHEN YOU READ IT
        </text>
        <rect x={70} y={88} width={540} height={400} rx={18} fill="var(--secondary)" stroke="var(--border)" strokeWidth={1.5} />
        {["while reply.busy:", "    reply = send(command)", "return reply"].map((l, i) => (
          <text key={l} x={104} y={170 + i * 58} fill="var(--foreground)" fontSize={30} fontFamily={MONO} style={{ whiteSpace: "pre" }}>
            {l}
          </text>
        ))}
        <text x={104} y={420} fill="var(--muted-foreground)" fontSize={27}>
          A retry loop. It looks fine.
        </text>
        <g className="aa-hook-run">
          <line x1={622} y1={288} x2={648} y2={288} stroke={RED} strokeWidth={4} />
          <path d="M 660 288 l -16 -11 v 22 z" fill={RED} />
          <text x={670} y={62} fill="var(--muted-foreground)" fontSize={24} fontWeight={700}>
            WHEN YOU RUN IT
          </text>
          <rect x={670} y={88} width={540} height={400} rx={18} fill="var(--secondary)" stroke={RED} strokeWidth={3} />
          <text x={940} y={270} textAnchor="middle" fill={RED} fontSize={132} fontWeight={800}>
            4,309
          </text>
          <text x={940} y={346} textAnchor="middle" fill="var(--foreground)" fontSize={31} fontWeight={700}>
            requests to one busy thermostat
          </text>
          <text x={940} y={420} textAnchor="middle" fill="var(--muted-foreground)" fontSize={27}>
            in 5 seconds, with no wait
          </text>
        </g>
      </svg>
    </div>
  );
}
