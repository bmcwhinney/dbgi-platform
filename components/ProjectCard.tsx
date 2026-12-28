import Link from "next/link";
import type { Project } from "@/lib/projects";

export function Status({ status }: { status: Project["status"] }) {
  return <span className={`status status-${status.split(" ")[0].toLowerCase()}`}>{status}</span>;
}

export function ProjectFigure({ project }: { project: Project }) {
  return (
    <div className="project-figure">
      <span className="project-value">{project.headline.value}</span>
      <span className="project-label">{project.headline.label}</span>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects#${project.slug}`} className="project">
      <Status status={project.status} />
      <h3>{project.name}</h3>
      <p>{project.summary}</p>
      <ProjectFigure project={project} />
    </Link>
  );
}
