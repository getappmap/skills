/* The title card: the AppMap logo over the skill's name. It is a graphic,
 * not a statement slide, because a statement slide draws its spoken lines
 * under the title in the 4:3 view, and this video's captions are heard, not
 * read. Nothing animates. */
const DISC =
  "M20.0035 40C31.0511 40 40.007 31.0457 40.007 20C40.007 8.95431 31.0511 0 20.0035 0C8.95587 0 0 8.95431 0 20C0 31.0457 8.95587 40 20.0035 40Z";
const LETTER =
  "M27.0945 22.884L21.0476 10.1077L19.9991 8.0338L19.0019 10.1077L10.0491 28.9251H12.3643L13.4792 26.4466L14.6111 23.9853L17.5833 17.2477L19.9991 12.2121L25.3208 23.9853L25.8771 25.1843L27.6188 28.9251H29.9491L27.0945 22.884Z";

export default function Title() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <svg viewBox="0 0 1280 760" style={{ width: "100%", height: "100%", fontFamily: "var(--font-display)" }} preserveAspectRatio="xMidYMid meet">
        <g transform="translate(540 120) scale(5)">
          <path d={DISC} fill="#FF07AA" />
          <path d={LETTER} fill="#ffffff" stroke="#ffffff" />
        </g>
        <text x={640} y={456} textAnchor="middle" fill="var(--foreground)" fontSize={104} fontWeight={800} letterSpacing={-2}>
          /appmap-analyze
        </text>
        <text x={640} y={556} textAnchor="middle" fill="var(--muted-foreground)" fontSize={60} fontWeight={800} letterSpacing={-1}>
          Investigate a repo for flaws
        </text>
      </svg>
    </div>
  );
}
