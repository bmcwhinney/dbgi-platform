import Link from "next/link";
import type { Figure } from "@/types/content";

/** Figures panel for the dark column. */
export function KeyFigures({ title, figures, href, linkLabel }: { title: string; figures: Figure[]; href: string; linkLabel: string }) {
  return (
    <section className="key-figures" aria-label={title}>
      <h2 className="side-label">{title}</h2>
      <dl className="key-figures-grid">
        {figures.slice(0, 4).map((figure) => (
          <div key={figure.label}>
            <dd className="key-figure-value">{figure.value}</dd>
            <dt className="key-figure-label">{figure.label}</dt>
          </div>
        ))}
      </dl>
      <Link href={href} className="text-link">
        {linkLabel}
      </Link>
    </section>
  );
}
