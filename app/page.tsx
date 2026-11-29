import { getArticle, getHomepageLayout } from "@/lib/articles";
import { PROJECTS } from "@/lib/projects";
import { LeadCard, MidCard, SideItem, BottomCard } from "@/components/ArticleCards";
import { Chart } from "@/components/Chart";
import { FieldworkFeature } from "@/components/FieldworkFeature";
import { KeyFigures } from "@/components/KeyFigures";
import { OpinionBox } from "@/components/OpinionBox";
import { ProjectRow } from "@/components/ProjectRow";
import { getLatestViewpoint } from "@/lib/viewpoints";
import { SectorStrip } from "@/components/SectorStrip";
import { SectionHeader } from "@/components/SectionHeader";
import { WebsiteJsonLd } from "@/components/JsonLd";

// The briefing whose figures appear in the sidebar.
const NUMBERS_SLUG = "dominica-in-numbers";

export default function HomePage() {
  const { lead, mid, side, bottom } = getHomepageLayout();
  const viewpoint = getLatestViewpoint();
  const numbers = getArticle(NUMBERS_SLUG);

  return (
    <>
      <WebsiteJsonLd />

      <main className="main-grid">
        {lead && <LeadCard article={lead} />}

        <article className="mid-col">
          {mid && <MidCard article={mid} />}
          {mid && viewpoint && <div className="mid-divider" aria-hidden="true" />}
          {viewpoint && <OpinionBox viewpoint={viewpoint} />}
        </article>

        <aside className="side-col">
          <h3 className="side-label">Also in the Journal</h3>
          {side.map((article) => (
            <SideItem key={article.slug} article={article} />
          ))}
          {numbers?.figures && (
            <KeyFigures
              title="Dominica in numbers"
              figures={numbers.figures}
              href={`/journal/${NUMBERS_SLUG}`}
              linkLabel="Sources and more figures"
            />
          )}
        </aside>
      </main>

      <SectorStrip />

      {bottom.length > 0 && (
        <>
          <SectionHeader title="Latest from the Journal" href="/journal" />
          <div className={`bottom-grid bottom-grid-${bottom.length}`}>
            {bottom.map((article) => (
              <BottomCard key={article.slug} article={article} />
            ))}
          </div>
        </>
      )}

      <SectionHeader title="In charts" href={`/journal/${NUMBERS_SLUG}`} more="All the figures" />
      <div className="chart-grid">
        <Chart id="visitor-arrivals" link />
        <Chart id="electricity-mix" link />
      </div>

      <SectionHeader title="What's being built" href="/projects" more="Project tracker" />
      <ProjectRow projects={PROJECTS} />

      <FieldworkFeature />
    </>
  );
}
