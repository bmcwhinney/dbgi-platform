import Link from "next/link";
import type { Viewpoint } from "@/types/content";
import { Picture } from "./Picture";

export function OpinionBox({ viewpoint }: { viewpoint: Viewpoint }) {
  const href =
    viewpoint.href ??
    (viewpoint.relatedSlug ? `/journal/${viewpoint.relatedSlug}` : "/journal/format/opinion");

  return (
    <Link href={href} className="viewpoint">
      <div className="viewpoint-portrait">
        {/* Requested well above its display size so it stays sharp on dense screens and when zoomed */}
        <Picture src={viewpoint.image} alt="" sizes="160px" />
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
