/* How the agent decides which tests are missing. The question is not how
 * often a function is called, but whether your tests run what this branch
 * changed. Left, from the first frame: the four functions the network-thermostats
 * branch changed in the made-up thermostat service, each with a tick (ran in
 * a test) or a cross (never ran), and the total, "1 of 4". The three rows
 * with a cross get a red outline when the second caption starts. Right, when
 * the third caption starts: the two tests the agent adds, each named for the behavior it
 * drives. One test reaches two of the functions. Then the total with the
 * new tests, "4 of 4". */
const MONO = "ui-monospace, Menlo, monospace";
const RED = "#f87171";
const GREEN = "#4ade80";
const GAP_AT = 5.2; // seconds: when the second caption starts
const ADD_AT = 9.6; // seconds: when the third caption starts

const FUNCS = [
  { name: "Transport.send", ran: true },
  { name: "Transport.handle_busy", ran: false },
  { name: "Transport.retry", ran: false },
  { name: "Transport.on_timeout", ran: false },
];
const ROW_Y = (i: number) => 92 + i * 90;
const MID = (i: number) => ROW_Y(i) + 38;

function Mark({ x, y, ran }: { x: number; y: number; ran: boolean }) {
  const color = ran ? GREEN : RED;
  return (
    <g>
      <circle cx={x} cy={y} r={18} fill="none" stroke={color} strokeWidth={3.5} />
      {ran ? (
        <path d={`M ${x - 9} ${y} l 6 7 l 11 -13`} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d={`M ${x - 7} ${y - 7} l 14 14 m 0 -14 l -14 14`} stroke={color} strokeWidth={4} strokeLinecap="round" />
      )}
    </g>
  );
}

function Test({ y, name, what }: { y: number; name: string; what: string }) {
  return (
    <g>
      <rect x={820} y={y} width={390} height={76} rx={16} fill="var(--secondary)" stroke={GREEN} strokeWidth={2.5} />
      <text x={846} y={y + 33} fill="var(--foreground)" fontSize={23} fontFamily={MONO} fontWeight={700}>
        {name}
      </text>
      <text x={846} y={y + 61} fill="var(--muted-foreground)" fontSize={20}>
        {what}
      </text>
    </g>
  );
}

function Head({ y }: { y: number }) {
  return <path d={`M 664 ${y} l 16 -10 v 20 z`} fill={GREEN} />;
}

export default function Gaps() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <style>{`
        @keyframes aa-gaps-fade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes aa-gaps-in { from { opacity: 0; transform: translateX(16px); } to { opacity: 1; transform: none; } }
        .aa-gaps-mark { animation: aa-gaps-fade 0.5s ease-out ${GAP_AT}s both; }
        .aa-gaps-new { animation: aa-gaps-in 0.5s ease-out both; }
      `}</style>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <text x={70} y={62} fill="var(--muted-foreground)" fontSize={24} fontWeight={700}>
          CHANGED ON THIS BRANCH
        </text>
        <text x={650} y={62} textAnchor="end" fill="var(--muted-foreground)" fontSize={24} fontWeight={700}>
          RAN IN A TEST?
        </text>
        {FUNCS.map((f, i) => (
          <g key={f.name}>
            <rect x={70} y={ROW_Y(i)} width={580} height={76} rx={16} fill="var(--secondary)" stroke="var(--border)" strokeWidth={1.5} />
            {f.ran ? null : <rect x={70} y={ROW_Y(i)} width={580} height={76} rx={16} fill="none" stroke={RED} strokeWidth={3} className="aa-gaps-mark" />}
            <text x={98} y={MID(i) + 9} fill="var(--foreground)" fontSize={25} fontFamily={MONO}>
              {f.name}
            </text>
            <Mark x={606} y={MID(i)} ran={f.ran} />
          </g>
        ))}
        <text x={70} y={500} fill="var(--foreground)" fontSize={26}>
          <tspan fill={RED} fontWeight={800}>
            1 of 4
          </tspan>
          <tspan dx={10}>ran in your tests</tspan>
        </text>

        <g className="aa-gaps-new" style={{ animationDelay: `${ADD_AT}s` }}>
          <text x={820} y={62} fill="var(--muted-foreground)" fontSize={24} fontWeight={700}>
            TESTS THE AGENT ADDS
          </text>
          <Test y={227} name="test_busy_thermostat" what="a busy thermostat" />
          <path d={`M 820 265 H 742 M 742 ${MID(1)} V ${MID(2)} M 742 ${MID(1)} H 676 M 742 ${MID(2)} H 676`} fill="none" stroke={GREEN} strokeWidth={3.5} />
          <Head y={MID(1)} />
          <Head y={MID(2)} />
        </g>
        <g className="aa-gaps-new" style={{ animationDelay: `${ADD_AT + 0.6}s` }}>
          <Test y={ROW_Y(3)} name="test_slow_reply" what="a slow reply" />
          <path d={`M 820 ${MID(3)} H 676`} fill="none" stroke={GREEN} strokeWidth={3.5} />
          <Head y={MID(3)} />
        </g>
        <text x={820} y={500} fill="var(--foreground)" fontSize={26} className="aa-gaps-new" style={{ animationDelay: `${ADD_AT + 1.3}s` }}>
          <tspan fill={GREEN} fontWeight={800}>
            4 of 4
          </tspan>
          <tspan dx={10}>with the new tests</tspan>
        </text>
      </svg>
    </div>
  );
}
