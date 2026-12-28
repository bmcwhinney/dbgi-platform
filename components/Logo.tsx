import { LOGO } from "@/lib/logo";

/** The DBGI logo. Takes its size from font-size and its colour from color. */
export function Logo() {
  return (
    <svg
      className="logo"
      viewBox={`0 0 ${LOGO.width} ${LOGO.height}`}
      width={LOGO.width}
      height={LOGO.height}
      role="img"
      aria-label="DBGI"
    >
      <path fill="currentColor" d={LOGO.path} />
    </svg>
  );
}
