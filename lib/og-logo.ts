import { LOGO } from "./logo";

/** The logo as an image source, for places that cannot draw SVG inline. */
export function logoDataUri(color: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LOGO.width} ${LOGO.height}"><path fill="${color}" d="${LOGO.path}"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
