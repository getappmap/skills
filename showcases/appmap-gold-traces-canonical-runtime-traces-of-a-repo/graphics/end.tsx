/* The end card: where to get the skill. GitHub's mark and the repository's
 * name, getappmap/skills, drawn large so a viewer of the video file can read
 * it and type it. Under it, one line: the skill works with any AI agent.
 * It doesn't say "beta", because the video will outlive that. Nothing
 * animates. */
const GITHUB_MARK =
  "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z";

export default function End() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "74%", fontFamily: "var(--font-body)" }} preserveAspectRatio="xMidYMid meet">
        <rect x={230} y={150} width={820} height={150} rx={75} fill="#0b0b12" stroke="#ffffff" strokeWidth={3} />
        <g transform="translate(288 181) scale(5.5)">
          <path d={GITHUB_MARK} fill="#ffffff" fillRule="evenodd" />
        </g>
        <text x={410} y={247} fill="#ffffff" fontSize={66} fontWeight={700}>
          getappmap/skills
        </text>
        <text x={640} y={388} textAnchor="middle" fill="var(--muted-foreground)" fontSize={30}>
          Works with any AI agent that runs skills.
        </text>
      </svg>
    </div>
  );
}
