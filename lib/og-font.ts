let cached: Promise<ArrayBuffer | null> | null = null;

/** Fetches the headline face for share images at build time. Falls back to a system serif. */
export function loadFont(family: string, weight: number): Promise<ArrayBuffer | null> {
  cached ??= (async () => {
    try {
      const css = await fetch(
        `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}`,
      ).then((r) => r.text());
      const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
      if (!url) return null;
      return await fetch(url).then((r) => r.arrayBuffer());
    } catch {
      return null;
    }
  })();
  return cached;
}
