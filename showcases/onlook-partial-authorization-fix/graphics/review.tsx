/* Viewer-facing summary of the case review, not a screenshot. */
export default function Review() {
  return (
    <div className="h-full w-full" style={{ background: "var(--card)" }}>
      <svg viewBox="0 0 1280 560" style={{ width: "100%", height: "82%", fontFamily: "var(--font-body)" }} role="img" aria-label="AppMap review finding summary">
        <rect x={75} y={65} width={1130} height={390} rx={24} fill="var(--secondary)" stroke="var(--border)" strokeWidth={2} />
        <text x={125} y={143} fill="var(--support)" fontSize={28} fontWeight={700}>APPMAP REVIEW · FINDING SUMMARY</text>
        <text x={125} y={230} fill="#f87171" fontSize={46} fontWeight={800}>Authorization fix is incomplete</text>
        <text x={125} y={314} fill="var(--foreground)" fontSize={35}>One tested path still did not check membership.</text>
        <text x={125} y={375} fill="var(--foreground)" fontSize={35}>It behaved the same before and after the patch.</text>
      </svg>
    </div>
  );
}
