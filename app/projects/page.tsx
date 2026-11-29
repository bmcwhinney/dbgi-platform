import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, sectorLabel } from "@/types/content";
import { PROJECTS, PROJECTS_CHECKED } from "@/lib/projects";
import { Chart } from "@/components/Chart";
import { StatusChip } from "@/components/ProjectRow";
import { SectorStrip } from "@/components/SectorStrip";

export const metadata: Metadata = {
  title: "Project tracker",
  description:
    "The projects changing how business works in Dominica: status, latest published figures, expected completion and what comes next.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <div className="listing-header">
        <div className="listing-eyebrow">Project tracker</div>
        <h1 className="listing-title serif-text">What&apos;s being built</h1>
        <p className="listing-standfirst">
          The projects changing how business works in Dominica, with the latest published figures
          and what comes next. Last checked {formatDate(PROJECTS_CHECKED)}.
        </p>
      </div>

      {PROJECTS.map((project) => (
        <section key={project.slug} id={project.slug} className="tracker-entry">
          <div className="tracker-lead">
            <StatusChip status={project.status} />
            <h2 className="tracker-name serif-text">{project.name}</h2>
            <div className="tracker-place">
              {project.place} &middot;{" "}
              <Link href={`/sectors/${project.sector}`}>{sectorLabel(project.sector)}</Link>
            </div>
            <p className="spec-text">{project.summary}</p>
            <div className="project-headline">
              <span className="project-value serif-text">{project.headline.value}</span>
              <span className="project-label">{project.headline.label}</span>
            </div>
            {project.chart && <Chart id={project.chart} />}
          </div>
          <div className="tracker-detail">
            <dl className="tracker-facts">
              {project.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
              <div>
                <dt>What comes next</dt>
                <dd>{project.next}</dd>
              </div>
            </dl>
            <div className="tracker-links">
              <Link href={`/journal/${project.story}`} className="fw-link">
                Read the story
              </Link>
              <a href={project.source.url} target="_blank" rel="noopener noreferrer">
                Source: {project.source.label}
              </a>
            </div>
          </div>
        </section>
      ))}

      <SectorStrip />
    </>
  );
}
