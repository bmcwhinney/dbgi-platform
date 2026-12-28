import Image from "next/image";
import Link from "next/link";
import type { Viewpoint } from "@/types/content";

export function OpinionBox({ viewpoint }: { viewpoint: Viewpoint }) {
  const href =
    viewpoint.href ??
    (viewpoint.relatedSlug ? `/journal/${viewpoint.relatedSlug}` : "/journal/format/opinion");

  return (
    <Link href={href} className="viewpoint">
      <div className="viewpoint-portrait">
        {/* Requested well above its display size so it stays sharp on dense screens and when zoomed */}
        <Image src={viewpoint.image} alt="" width={320} height={320} />
      </div>
      <div>
        <span className="eyebrow">Viewpoint</span>
        <div className="viewpoint-name">{viewpoint.name}</div>
        <div className="meta">{viewpoint.role}</div>
      </div>
      <p className="viewpoint-quote">&ldquo;{viewpoint.quote}&rdquo;</p>
    </Link>
  );
}
