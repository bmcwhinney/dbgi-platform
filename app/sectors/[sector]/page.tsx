import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SECTORS } from "@/types/content";
import { getArticlesBySector, getSectorFigures } from "@/lib/articles";
import { getProjectsBySector } from "@/lib/projects";
import { FeatureCard, ListingCard } from "@/components/ArticleCards";
import { FigureStrip } from "@/components/FigureStrip";
import { ProjectRow } from "@/components/ProjectRow";
import { SectionHeader } from "@/components/SectionHeader";
import { SectorStrip } from "@/components/SectorStrip";

export function generateStaticParams() {
  return SECTORS.map((s) => ({ sector: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ sector: string }>;
}): Promise<Metadata> {
  const { sector: slug } = await params;
  const sector = SECTORS.find((s) => s.slug === slug);
  if (!sector) return {};

  return {
    title: sector.label,
    description: `${sector.scope} ${sector.questions}`,
    alternates: { canonical: `/sectors/${sector.slug}` },
    openGraph: { title: `${sector.label} | DBGI`, description: sector.scope },
  };
}

export default async function SectorPage({ params }: { params: Promise<{ sector: string }> }) {
  const { sector: slug } = await params;
  const sector = SECTORS.find((s) => s.slug === slug);
  if (!sector) notFound();

  const [first, ...rest] = getArticlesBySector(sector.slug);
  const figures = getSectorFigures(sector.slug);
  const projects = getProjectsBySector(sector.slug);

  return (
    <>
      <div className="listing-header">
        <div className="listing-eyebrow">Sector</div>
        <h1 className="listing-title serif-text">{sector.label}</h1>
        <p className="listing-standfirst">{sector.scope}</p>
      </div>

      {figures.length > 1 && (
        <div className="sector-figures">
          <FigureStrip figures={figures} />
        </div>
      )}

      {first ? (
        <FeatureCard article={first} />
      ) : (
        <p className="listing-empty">No reporting published in this sector yet.</p>
      )}

      <section className="spec-section">
        <div className="spec-label">The questions we pursue</div>
        <p className="spec-lede serif-text">{sector.questions}</p>
      </section>

      {rest.length > 0 && (
        <div className="listing-grid">
          {rest.map((article) => (
            <ListingCard key={article.slug} article={article} />
          ))}
        </div>
      )}

      {projects.length > 0 && (
        <>
          <SectionHeader title="What's being built" href="/projects" more="Project tracker" />
          <ProjectRow projects={projects} />
        </>
      )}

      <SectorStrip active={sector.slug} />
    </>
  );
}
