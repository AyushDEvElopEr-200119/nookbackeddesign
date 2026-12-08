/* eslint-disable @next/next/no-img-element */
/**
 * The real Nook logo (from the brand artwork), with transparent background.
 * tone="brand": original green + amber, for light backgrounds
 * tone="light": cream + amber, for the dark green panels
 */
export default function Logo({ height = 64, tone = "brand" }: { height?: number; tone?: "brand" | "light" }) {
  return (
    <img
      src={tone === "light" ? "/nook-logo-light.png" : "/nook-logo.png"}
      alt="nook – نوك"
      height={height}
      width={Math.round(height * (735 / 474))}
      style={{ display: "block", height, width: "auto" }}
      draggable={false}
    />
  );
}
