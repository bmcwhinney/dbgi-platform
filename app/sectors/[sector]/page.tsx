import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SECTORS } from "@/types/content";
import { getArticlesBySector, getSectorFigures } from "@/lib/articles";
import { getProjectsBySector } from "@/lib/projects";
import { Card, FeatureCard } from "@/components/ArticleCards";
import { FigureStrip } from "@/components/FigureStrip";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { SectorNav } from "@/components/SectorNav";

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
    <main>
      <SectorNav active={sector.slug} />

      <header className="page-head">
        <h1>{sector.label}</h1>
        <p className="page-text">{sector.scope}</p>
      </header>

      <div className="page-body">
        {first ? (
          <FeatureCard article={first} />
        ) : (
          <p className="empty">No reporting published in this sector yet.</p>
        )}
        {figures.length > 1 && <FigureStrip figures={figures} />}
      </div>

      {rest.length > 0 && (
        <section className="section">
          <SectionHeader title="More stories" />
          <div className="grid">
            {rest.map((article) => (
              <Card key={article.slug} article={article} />
            ))}
          </div>
        </section>
      )}

      {projects.length > 0 && (
        <section className="section">
          <SectionHeader title="What's being built" href="/projects" more="All projects" />
          <div className="grid">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}

      <section className="section">
        <SectionHeader title="The questions we pursue" />
        <p className="page-text" style={{ marginTop: 0 }}>
          {sector.questions}
        </p>
      </section>
    </main>
  );
}
