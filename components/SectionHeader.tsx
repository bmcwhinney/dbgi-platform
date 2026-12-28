import Link from "next/link";

/** The ridge line, a title and one way onwards. */
export function SectionHeader({ title, href, more }: { title: string; href?: string; more?: string }) {
  return (
    <>
      <div className="ridge" aria-hidden="true" />
      <div className="section-head">
        <h2 className="section-title">{title}</h2>
        {href && more && (
          <Link href={href} className="text-link">
            {more}
          </Link>
        )}
      </div>
    </>
  );
}
