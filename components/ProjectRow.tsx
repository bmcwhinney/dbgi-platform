import Link from "next/link";
import type { Project } from "@/lib/projects";

export function StatusChip({ status }: { status: Project["status"] }) {
  return (
    <span className={status === "Operating" ? "status-chip is-operating" : "status-chip"}>
      {status}
    </span>
  );
}

/** The tracker in card form, for the homepage and sector pages. */
export function ProjectRow({ projects }: { projects: Project[] }) {
  return (
    <div className={`project-row project-row-${projects.length}`}>
      {projects.map((project) => (
        <Link key={project.slug} href={`/projects#${project.slug}`} className="project-cell">
          <StatusChip status={project.status} />
          <h3 className="project-name serif-text">{project.name}</h3>
          <p className="project-summary">{project.summary}</p>
          <div className="project-headline">
            <span className="project-value serif-text">{project.headline.value}</span>
            <span className="project-label">{project.headline.label}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
