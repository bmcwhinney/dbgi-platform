import Link from "next/link";
import { TIMELINES, type TimelineEntry } from "@/lib/timelines";

export function TimelineList({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="timeline">
      {entries.map((entry) => (
        <li key={entry.date + entry.text}>
          <div className="timeline-date">{entry.date}</div>
          <div className="timeline-text">
            {entry.href ? <Link href={entry.href}>{entry.text}</Link> : entry.text}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** For use inside articles: <Timeline id="..." /> */
export function Timeline({ id }: { id: string }) {
  const timeline = TIMELINES[id];
  if (!timeline) return null;
  return (
    <aside className="timeline-box" aria-label={timeline.title}>
      <div className="box-label">{timeline.title}</div>
      <TimelineList entries={timeline.entries} />
    </aside>
  );
}
