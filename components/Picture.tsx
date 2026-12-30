import type { CSSProperties } from "react";
import made from "@/lib/pictures.json";

interface Made {
  key: string;
  width: number;
  height: number;
  avif: number[];
  webp: number[];
  blur?: string;
}

const pictures = made as Record<string, Made>;

/**
 * Every picture on the site. Sizes are made in advance by scripts/pictures.mjs, and a blurred copy holds
 * the space until the right one arrives. `sizes` says how wide it is shown; `priority` is for pictures
 * already on screen when the page opens.
 */
export function Picture({
  src,
  alt,
  sizes,
  priority = false,
  whole = false,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Shown uncropped on a plain colour, so the blurred copy would show around it */
  whole?: boolean;
  className?: string;
}) {
  const picture = pictures[src];
  const loading = priority ? "eager" : "lazy";

  if (!picture) {
    // Added since the pictures were last made: show the original until the next build
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} loading={loading} decoding="async" className={className} />;
  }

  const set = (format: "avif" | "webp") =>
    picture[format].map((w) => `/pictures/${picture.key}-${w}.${format} ${w}w`).join(", ");
  const style: CSSProperties | undefined = picture.blur && !whole
    ? { backgroundImage: `url("${picture.blur}")`, backgroundSize: "cover", backgroundPosition: "center" }
    : undefined;

  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/pictures/${picture.key}-${picture.webp[0]}.webp`}
        srcSet={set("webp")}
        sizes={sizes}
        width={picture.width}
        height={picture.height}
        alt={alt}
        loading={loading}
        fetchPriority={priority ? "high" : undefined}
        // Pictures already in the browser appear with the page, not a moment after it
        decoding={priority ? "sync" : "async"}
        className={className}
        style={style}
      />
    </picture>
  );
}
