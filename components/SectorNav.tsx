import Link from "next/link";
import { SECTORS } from "@/types/content";
import { ScrollNav } from "./ScrollNav";

export function SectorNav({ active }: { active?: string }) {
  return (
    <ScrollNav className="sector-nav" label="Sectors">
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
    </ScrollNav>
  );
}
