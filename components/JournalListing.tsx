import Link from "next/link";
import { FORMATS, type FormatSlug, type StoryCard } from "@/types/content";
import { Card, FeatureCard } from "./ArticleCards";

export function JournalListing({
  title,
  intro,
  articles,
  active,
}: {
  title: string;
  intro?: string;
  articles: StoryCard[];
  active?: FormatSlug;
}) {
  const [first, ...rest] = articles;

  return (
    <main>
      <header className="page-head">
        {active && (
          <span className="eyebrow">
            <Link href="/journal">Journal</Link>
          </span>
        )}
        <h1>{title}</h1>
        {intro && <p className="page-text">{intro}</p>}
        <nav className="tabs" aria-label="Journal formats">
          <Link href="/journal" className={active ? undefined : "active"}>
            All
          </Link>
          {FORMATS.map((format) => (
            <Link
              key={format.slug}
              href={`/journal/format/${format.slug}`}
              className={format.slug === active ? "active" : undefined}
            >
              {format.series}
            </Link>
          ))}
        </nav>
      </header>

      <div className="page-body">
        {first ? (
          <>
            <FeatureCard article={first} />
            {rest.length > 0 && (
              <div className="grid">
                {rest.map((article) => (
                  <Card key={article.slug} article={article} />
                ))}
              </div>
            )}
          </>
        ) : (
          <p className="empty">Nothing published in this series yet.</p>
        )}
      </div>
    </main>
  );
}
