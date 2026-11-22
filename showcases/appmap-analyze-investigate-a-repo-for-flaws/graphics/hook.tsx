/* Why runtime data: one retry loop, drawn as one sequence diagram of the
 * made-up heating app, on the network path the branch adds. Two lifelines,
 * app and thermostat. The app sends one request and gets "busy" back. Under
 * that, a loop frame holds a call the app makes to itself, read_reply(), and a dashed
 * arrow to the thermostat: the loop looks like it asks again. Beside the
 * frame, "EXPECTED ~3×". All of that is on screen from the first frame.
 * When the third caption starts, the dashed arrow is crossed out in red
 * and "ACTUAL 4,309×" comes in: the loop never asked again. The same
 * number comes back on the finding slide. */
const MONO = "ui-monospace, Menlo, monospace";
const RED = "#f87171";
const RUN_AT = 7; // seconds: when the third caption starts
const A = 250; // the service's lifeline
const B = 760; // the thermostat's lifeline

function Arrow({ x1, x2, y, color, dashed }: { x1: number; x2: number; y: number; color: string; dashed?: boolean }) {
  const dir = x2 > x1 ? 1 : -1;
  return (
    <g>
      <line x1={x1} y1={y} x2={x2 - dir * 14} y2={y} stroke={color} strokeWidth={4} strokeDasharray={dashed ? "12 9" : undefined} />
      <path d={`M ${x2} ${y} l ${-dir * 18} -10 v 20 z`} fill={color} />
    </g>
  );
}

function Head({ x, label }: { x: number; label: string }) {
  return (
    <g>
      <rect x={x - 100} y={28} width={200} height={56} rx={14} fill="var(--secondary)" stroke="var(--foreground)" strokeWidth={2.5} />
      <text x={x} y={65} textAnchor="middle" fill="var(--foreground)" fontSize={25} fontWeight={700}>
        {label}
      </text>
      <line x1={x} y1={84} x2={x} y2={530} stroke="var(--border)" strokeWidth={3} />
    </g>
  );
}

export default function Hook() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes aa-hook-in { from { opacity: 0; } to { opacity: 1; } }
        .aa-hook-run { animation: aa-hook-in 0.5s ease-out ${RUN_AT}s both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <Head x={A} label="app" />
        <Head x={B} label="thermostat" />

        <Arrow x1={A} x2={B} y={140} color="var(--foreground)" />
        <text x={(A + B) / 2} y={126} textAnchor="middle" fill="var(--foreground)" fontSize={23} fontFamily={MONO}>
          set 21°
        </text>
        <Arrow x1={B} x2={A} y={200} color="var(--muted-foreground)" />
        <text x={(A + B) / 2} y={186} textAnchor="middle" fill="var(--muted-foreground)" fontSize={23} fontFamily={MONO}>
          busy
        </text>

        <rect x={110} y={244} width={790} height={266} rx={12} fill="rgba(255, 255, 255, 0.03)" stroke="var(--foreground)" strokeWidth={2.5} />
        <path d="M 110 244 h 322 v 26 l -18 18 h -304 z" fill="var(--secondary)" stroke="var(--foreground)" strokeWidth={2.5} strokeLinejoin="round" />
        <text x={128} y={275} fill="var(--foreground)" fontSize={23} fontWeight={700}>
          loop
          <tspan dx={12} fontWeight={400} fontFamily={MONO}>
            while reply.busy
          </tspan>
        </text>

        <path d={`M ${A} 330 h 84 v 50 h -66`} fill="none" stroke="var(--foreground)" strokeWidth={4} strokeLinejoin="round" />
        <path d={`M ${A} 380 l 18 -10 v 20 z`} fill="var(--foreground)" />
        <text x={A + 104} y={364} fill="var(--foreground)" fontSize={25} fontFamily={MONO}>
          read_reply()
        </text>

        <Arrow x1={A} x2={B} y={456} color="var(--muted-foreground)" dashed />
        <g className="aa-hook-run">
          <circle cx={(A + B) / 2} cy={456} r={30} fill="var(--card)" stroke={RED} strokeWidth={4} />
          <path d={`M ${(A + B) / 2 - 13} 443 l 26 26 m 0 -26 l -26 26`} stroke={RED} strokeWidth={6} strokeLinecap="round" />
        </g>

        <text x={940} y={282} fill="var(--muted-foreground)" fontSize={23} fontWeight={700}>
          EXPECTED
        </text>
        <text x={936} y={352} fill="var(--foreground)" fontSize={68} fontWeight={800}>
          ~3×
        </text>
        <g className="aa-hook-run">
          <text x={940} y={418} fill={RED} fontSize={23} fontWeight={700}>
            ACTUAL
          </text>
          <text x={934} y={504} fill={RED} fontSize={88} fontWeight={800}>
            4,309×
          </text>
        </g>
      </svg>
    </div>
  );
}
