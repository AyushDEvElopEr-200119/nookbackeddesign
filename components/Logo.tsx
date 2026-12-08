/**
 * Nook logo, drawn as SVG so it can sit on light or dark backgrounds.
 * tone="brand": green letters (light backgrounds) · tone="light": cream letters (dark backgrounds)
 */
export default function Logo({
  height = 40,
  tone = "brand",
  arabic = false,
}: { height?: number; tone?: "brand" | "light"; arabic?: boolean }) {
  const ink = tone === "brand" ? "var(--green-800)" : "#f7f3ea";
  const vbH = arabic ? 160 : 108;
  return (
    <svg height={height} viewBox={`0 0 312 ${vbH}`} role="img" aria-label="nook – نوك" style={{ display: "block" }}>
      <g fill="none" stroke={ink} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round">
        {/* n */}
        <path d="M18 95V68a27 27 0 0 1 54 0v27" />
        {/* o */}
        <circle cx="128" cy="68" r="27" />
        {/* o (with dot) */}
        <circle cx="204" cy="68" r="27" />
        {/* k */}
        <path d="M256 11v84" />
        <path d="M296 44l-34 27 34 24" />
      </g>
      <circle cx="210" cy="62" r="8" fill="var(--amber)" />
      {arabic && (
        <text x="156" y="150" textAnchor="middle" fill="var(--amber)" fontSize="44" fontWeight="700" style={{ fontFamily: "var(--font-ar), sans-serif" }}>
          نوك
        </text>
      )}
    </svg>
  );
}
