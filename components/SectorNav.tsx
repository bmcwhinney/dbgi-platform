import Link from "next/link";
import { SECTORS } from "@/types/content";

export function SectorNav({ active }: { active?: string }) {
  return (
    <nav className="sector-nav" aria-label="Sectors">
      <span className="sector-nav-label">Sectors</span>
      {SECTORS.map((sector) => (
        <Link
          key={sector.slug}
          href={`/sectors/${sector.slug}`}
          className={sector.slug === active ? "active" : undefined}
          aria-current={sector.slug === active ? "page" : undefined}
        >
          {sector.label}
        </Link>
      ))}
    </nav>
  );
}
