import Link from "next/link";
import { FIELDWORK_SERVICES } from "@/lib/fieldwork";
import { SectionHeader } from "./SectionHeader";
import { ServiceArt } from "./ServiceArt";

export function FieldworkFeature() {
  return (
    <section aria-label="Fieldwork Dominica">
      <SectionHeader title="From Fieldwork" href="/fieldwork" more="About Fieldwork" />
      <div className="bottom-grid bottom-grid-3">
        {FIELDWORK_SERVICES.map((service) => (
          <Link key={service.name} href="/fieldwork" className="bottom-col card-link-target fw-cell">
            <ServiceArt name={service.name} />
            <h3 className="bottom-headline serif-text">{service.name}</h3>
            <p className="bottom-snip">{service.question}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
