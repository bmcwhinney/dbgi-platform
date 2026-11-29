import Image from "next/image";
import type { FIELDWORK_SERVICES } from "@/lib/fieldwork";

const SERVICE_ART = {
  "Commercial research": "/images/fieldwork-research.webp",
  "Site and partner assessment": "/images/fieldwork-assessment.webp",
  "Brand and venture development": "/images/fieldwork-venture.webp",
} as const;

export function ServiceArt({ name }: { name: (typeof FIELDWORK_SERVICES)[number]["name"] }) {
  return (
    <div className="fw-visual fw-tile">
      <Image
        src={SERVICE_ART[name]}
        alt=""
        width={1254}
        height={1254}
        sizes="(max-width: 768px) 96px, 33vw"
      />
    </div>
  );
}
