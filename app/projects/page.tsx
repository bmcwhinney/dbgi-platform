import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, sectorLabel } from "@/types/content";
import { PROJECTS, PROJECTS_CHECKED } from "@/lib/projects";
import { Chart } from "@/components/Chart";
import { Contents } from "@/components/Contents";
import { ProjectFigure, Status } from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "The projects changing how business works in Dominica: status, latest published figures, expected completion and what comes next.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <main>
      <header className="page-head">
        <h1>What&apos;s being built</h1>
        <p className="page-text">
          The projects changing how business works in Dominica, with the latest published figures
          and what comes next. Last checked {formatDate(PROJECTS_CHECKED)}.
        </p>
      </header>

      <div className="with-contents">
        <Contents items={PROJECTS.map((p) => ({ id: p.slug, label: p.name }))} />
        <div>
          {PROJECTS.map((project) => (
            <section key={project.slug} id={project.slug} className="entry">
              <div className="entry-status">
                <Status status={project.status} />
                <span className="meta">
                  {project.place} &middot;{" "}
                  <Link href={`/sectors/${project.sector}`}>{sectorLabel(project.sector)}</Link>
                </span>
              </div>
              <h2>{project.name}</h2>
              <p className="entry-text">{project.summary}</p>
              <ProjectFigure project={project} />
              {project.chart && <Chart id={project.chart} />}
              <dl className="facts">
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
              <div className="entry-foot">
                {project.story ? (
                  <Link href={`/journal/${project.story}`} className="text-link">
                    Read the story
                  </Link>
                ) : (
                  <span />
                )}
                <p className="meta">
                  Source:{" "}
                  <a href={project.source.url} target="_blank" rel="noopener noreferrer">
                    {project.source.label}
                  </a>
                </p>
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
