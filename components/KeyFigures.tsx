import Link from "next/link";
import type { Figure } from "@/types/content";

/** Figures panel for dark columns. */
export function KeyFigures({
  title,
  figures,
  href,
  linkLabel,
}: {
  title: string;
  figures: Figure[];
  href?: string;
  linkLabel?: string;
}) {
  return (
    <section className="key-figures" aria-label={title}>
      <h3 className="side-label">{title}</h3>
      <dl className="key-figures-grid">
        {figures.slice(0, 4).map((figure) => (
          <div key={figure.label}>
            <dd className="key-figure-value serif-text">{figure.value}</dd>
            <dt className="key-figure-label">{figure.label}</dt>
          </div>
        ))}
      </dl>
      {href && (
        <Link href={href} className="key-figures-link">
          {linkLabel}
        </Link>
      )}
    </section>
  );
}
