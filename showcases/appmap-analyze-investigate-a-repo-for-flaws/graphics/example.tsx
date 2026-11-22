/* The example, before the bug: a made-up app that controls a building's
 * heating. On screen from the first frame: the app, and the way it has
 * always reached a thermostat, by cable. When the voice says "A new branch",
 * the new way comes in, in the theme's main color: over the network, marked
 * "NEW ON THIS BRANCH". The next slide (hook.tsx) shows the retry loop that
 * the new way reuses. */
const MONO = "ui-monospace, Menlo, monospace";
const NEW_AT = 8; // seconds: when the voice says "A new branch", partway through the second caption

function Box({ x, y, w, label, sub }: { x: number; y: number; w: number; label: string; sub?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={sub ? 120 : 84} rx={16} fill="var(--secondary)" stroke="var(--foreground)" strokeWidth={2.5} />
      <text x={x + w / 2} y={y + (sub ? 54 : 52)} textAnchor="middle" fill="var(--foreground)" fontSize={30} fontWeight={700}>
        {label}
      </text>
      {sub ? (
        <text x={x + w / 2} y={y + 90} textAnchor="middle" fill="var(--muted-foreground)" fontSize={22}>
          {sub}
        </text>
      ) : null}
    </g>
  );
}

function Path({ y, color, label }: { y: number; color: string; label: string }) {
  return (
    <g>
      <path d={`M 370 280 C 520 280, 520 ${y}, 660 ${y} H 886`} fill="none" stroke={color} strokeWidth={5} />
      <path d={`M 906 ${y} l -22 -12 v 24 z`} fill={color} />
      <rect x={610} y={y - 26} width={190} height={52} rx={26} fill="var(--card)" stroke={color} strokeWidth={3} />
      <text x={705} y={y + 9} textAnchor="middle" fill={color} fontSize={25} fontWeight={700} fontFamily={MONO}>
        {label}
      </text>
    </g>
  );
}

export default function Example() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes aa-ex-in { from { opacity: 0; } to { opacity: 1; } }
        .aa-ex-new { animation: aa-ex-in 0.5s ease-out ${NEW_AT}s both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <Path y={150} color="var(--muted-foreground)" label="cable" />
        <Box x={906} y={108} w={270} label="thermostat" />

        <g className="aa-ex-new">
          <Path y={410} color="var(--primary)" label="network" />
          <Box x={906} y={368} w={270} label="thermostat" />
          <text x={705} y={482} textAnchor="middle" fill="var(--primary)" fontSize={24} fontWeight={800}>
            NEW ON THIS BRANCH
          </text>
        </g>

        <Box x={100} y={220} w={270} label="heating app" sub="one building" />
      </svg>
    </div>
  );
}
