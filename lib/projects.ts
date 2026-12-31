import type { SectorSlug } from "@/types/content";
import type { ChartId } from "./charts";

// The project tracker. Update an entry when an official figure changes, then move CHECKED forward.
export const PROJECTS_CHECKED = "2026-12-28";

export interface Project {
  slug: string;
  name: string;
  place: string;
  sector: SectorSlug;
  status: "Operating" | "Under construction" | "Planned";
  summary: string;
  headline: { value: string; label: string };
  facts: { label: string; value: string }[];
  next: string;
  story?: string;
  chart?: ChartId;
  source: { label: string; url: string };
}

export const PROJECTS: Project[] = [
  {
    slug: "international-airport",
    name: "International airport",
    place: "Wesley",
    sector: "infrastructure-and-connectivity",
    status: "Under construction",
    summary: "A 2,850-metre runway built for long-haul, wide-body aircraft.",
    headline: { value: "Q1 2028", label: "Expected completion" },
    facts: [
      { label: "Runway and taxiway", value: "Past 60 percent, August 2026" },
      { label: "Earthworks and culverts", value: "About 78 percent, August 2026" },
      { label: "Employment", value: "More than 400 Dominicans on site" },
      { label: "Budget 2026/27", value: "EC$250 million allocated" },
    ],
    next: "Airline commitments and progress on the terminal and control tower.",
    story: "dominica-international-airport-runway",
    chart: "airport-progress",
    source: {
      label: "Dominica News Online, reporting the 2026/27 budget address (6 August 2026). Completion date: prime minister's Independence address (3 November 2026). Runway length: Citizenship by Investment Unit",
      url: "https://dominicanewsonline.com/news/homepage/homepage-carousel/international-airport-on-track-for-2028-completion-more-than-400-dominicans-employed/",
    },
  },
  {
    slug: "geothermal-plant",
    name: "Geothermal plant",
    place: "Laudat, Roseau Valley",
    sector: "energy",
    status: "Operating",
    summary: "A 10 MW plant supplying close to half the island's electricity.",
    headline: { value: "43%", label: "Share of electricity, June 2026" },
    facts: [
      { label: "Capacity", value: "10 MW" },
      { label: "Commercial operation", value: "Since the end of July 2026" },
      { label: "Expected output", value: "59.6 GWh in 2026, about half of demand" },
      { label: "Purchase agreement", value: "25 years, with DOMLEC" },
    ],
    next: "The effect on tariffs, and a further 5 megawatts now being planned.",
    story: "hot-springs-powering-islands-ambitions",
    chart: "electricity-mix",
    source: {
      label: "ThinkGeoEnergy (6 August 2026)",
      url: "https://www.thinkgeoenergy.com/dominica-geothermal-power-plant-enters-commercial-operations/",
    },
  },
  {
    slug: "boiling-lake-cable-car",
    name: "Boiling Lake cable car",
    place: "Roseau Valley to the Boiling Lake",
    sector: "tourism-and-hospitality",
    status: "Under construction",
    summary: "A 6.6-kilometre line that turns a six-hour round trip on foot into a 22-minute ride each way.",
    headline: { value: "2027", label: "Launch, per the project website" },
    facts: [
      { label: "Length", value: "6.6 km" },
      { label: "Ride", value: "About 22 minutes one way" },
      { label: "Employment", value: "More than 360, August 2025" },
      { label: "Capacity", value: "Up to 1,000 visitors an hour, planned" },
      { label: "Bookings", value: "Waitlist open" },
    ],
    next: "A confirmed opening date and a ticket price.",
    story: "cable-car-boiling-lake",
    source: {
      label: "Dominica Cable Car: About the project (accessed 30 December 2026)",
      url: "https://dominicacablecar.com/about/",
    },
  },
  {
    slug: "cabrits-marina",
    name: "Cabrits Marina",
    place: "Portsmouth",
    sector: "tourism-and-hospitality",
    status: "Under construction",
    summary: "A 105-berth marina and boatyard for yachts of up to 46 metres.",
    headline: { value: "End of 2027", label: "Expected completion" },
    facts: [
      { label: "Work began", value: "October 2024" },
      { label: "Berths", value: "105, planned" },
      { label: "Employment", value: "At least 300 permanent jobs, projected" },
      { label: "Budget 2026/27", value: "EC$40 million allocated" },
    ],
    next: "Berth bookings, and terms for the shops and restaurants on the waterfront.",
    source: {
      label: "Dominica News (7 December 2026) and the 2026/27 budget address",
      url: "https://www.dominicanews.dm/news/dominicas-cabrits-marina-expected-to-open-by-end-of-2027",
    },
  },
  {
    slug: "roseau-cruise-village",
    name: "Roseau cruise pier and village",
    place: "Roseau and Woodbridge Bay",
    sector: "tourism-and-hospitality",
    status: "Planned",
    summary: "A longer cruise berth and a visitor village, to be paid for by a private partner.",
    headline: { value: "US$75m", label: "Agreement to be signed, per the prime minister" },
    facts: [
      { label: "Structure", value: "Public-private partnership" },
      { label: "Finance", value: "Foreign direct investment only, per the budget" },
      { label: "Agreement", value: "Was expected by October 2026" },
    ],
    next: "Confirmation that the agreement has been signed, and with whom.",
    source: {
      label: "DBS Radio (3 September 2026) and the 2026/27 budget address",
      url: "https://dbcradio.net/a-75-million-us-dollar-agreement-to-be-signed-for-the-construction-of-a-new-cruise-village/",
    },
  },
];

export function getProjectsBySector(sector: SectorSlug): Project[] {
  return PROJECTS.filter((p) => p.sector === sector);
}

export function getProjectByStory(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.story === slug);
}
