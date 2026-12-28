import Link from "next/link";
import { getArticle, getHomepageLayout } from "@/lib/articles";
import { GUIDE } from "@/lib/investing";
import { PROJECTS } from "@/lib/projects";
import { START } from "@/lib/start";
import { DATES_AHEAD } from "@/lib/timelines";
import { getLatestViewpoint } from "@/lib/viewpoints";
import { Card, LeadCard, SideItem } from "@/components/ArticleCards";
import { Chart } from "@/components/Chart";
import { WebsiteJsonLd } from "@/components/JsonLd";
import { KeyFigures } from "@/components/KeyFigures";
import { OpinionBox } from "@/components/OpinionBox";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { SectorNav } from "@/components/SectorNav";
import { TimelineList } from "@/components/Timeline";

// The briefing whose figures appear in the dark column.
const NUMBERS_SLUG = "dominica-in-numbers";

export default function HomePage() {
  const { lead, mid, side, bottom } = getHomepageLayout();
  const viewpoint = getLatestViewpoint();
  const numbers = getArticle(NUMBERS_SLUG);

  return (
    <main>
      <WebsiteJsonLd />

      <div className="front">
        {lead && <LeadCard article={lead} />}

        <div className="front-second">
          {mid && <Card article={mid} priority fullText />}
          {viewpoint && <OpinionBox viewpoint={viewpoint} />}
        </div>

        <aside className="front-side">
          <h2 className="side-label">Also in the Journal</h2>
          {side.map((article) => (
            <SideItem key={article.slug} article={article} />
          ))}
          {numbers?.figures && (
            <KeyFigures
              title="Dominica in numbers"
              figures={numbers.figures}
              href="/data"
              linkLabel="See the charts"
            />
          )}
        </aside>
      </div>

      <SectorNav />

      <section className="section">
        <SectionHeader title="Where to start" />
        <div className="grid">
          {START.map((route) => (
            <div key={route.reader} className="start">
              <h3>{route.reader}</h3>
              <ul className="start-list">
                {route.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {bottom.length > 0 && (
        <section className="section">
          <SectionHeader title="From the Journal" href="/journal" more="All stories" />
          <div className="grid">
            {bottom.map((article) => (
              <Card key={article.slug} article={article} />
            ))}
          </div>
        </section>
      )}

      <section className="section">
        <SectionHeader title="What's being built" href="/projects" more="All projects" />
        <div className="grid grid-4">
          {PROJECTS.slice(0, 4).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHeader title="The economy in charts" href="/data" more="All the data" />
        <div className="grid grid-2">
          <Chart id="capital-budget" link />
          <div className="stack">
            <Chart id="growth" link />
            <Chart id="electricity-mix" link />
          </div>
        </div>
      </section>

      <div className="split">
        <section>
          <SectionHeader title="Investing in Dominica" href="/investing" more="Open the guide" />
          <div className="index-list">
            {GUIDE.map((entry) => (
              <Link key={entry.slug} href={`/investing#${entry.slug}`}>
                {entry.question}
              </Link>
            ))}
          </div>
        </section>
        <section>
          <SectionHeader title="Dates ahead" />
          <TimelineList entries={DATES_AHEAD} />
        </section>
      </div>
    </main>
  );
}
