import type { Metadata } from "next";
import Link from "next/link";
import { SECTORS } from "@/types/content";
import { getArticlesBySector } from "@/lib/articles";
import { articleHref } from "@/lib/urls";
import { SectorIcon } from "@/components/SectorIcon";

export const metadata: Metadata = {
  title: "Sectors",
  description:
    "The five sectors DBGI covers in Dominica, the business questions pursued in each and the latest reporting.",
  alternates: { canonical: "/sectors" },
};

export default function SectorsPage() {
  return (
    <main>
      <header className="page-head">
        <h1>Sectors</h1>
        <p className="page-text">Five parts of the economy, and the questions that matter in each.</p>
      </header>

      <div className="page-body">
        <div className="grid">
          {SECTORS.map((sector) => {
            const stories = getArticlesBySector(sector.slug).slice(0, 2);
            return (
              <section key={sector.slug} className="start">
                <SectorIcon sector={sector.slug} className="plate-icon" />
                <h2 className="card-title" style={{ marginTop: 12 }}>
                  <Link href={`/sectors/${sector.slug}`} className="sector-name">
                    {sector.label}
                  </Link>
                </h2>
                <p className="card-text">{sector.scope}</p>
                <ul className="start-list">
                  {stories.map((story) => (
                    <li key={story.slug}>
                      <Link href={articleHref(story)}>{story.title}</Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
