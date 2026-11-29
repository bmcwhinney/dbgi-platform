// House charts. Each is defined once and used on the homepage and inside its article
// with <Chart id="..." />. Every chart carries its source.
export interface BarChart {
  kind: "bars";
  title: string;
  subtitle: string;
  max: number;
  // Draws the full length behind each bar, for shares of a whole.
  meter?: boolean;
  rows: { label: string; value: number; display: string; emphasis?: boolean }[];
  source: string;
  story: string;
}

export interface ShareChart {
  kind: "share";
  title: string;
  subtitle: string;
  parts: { label: string; value: number; tone: "coral" | "sea" | "stone" }[];
  source: string;
  story: string;
}

export const CHARTS = {
  "visitor-arrivals": {
    kind: "bars",
    title: "Nearly half a million visitors",
    subtitle: "Total visitor arrivals",
    max: 500000,
    rows: [
      { label: "2024", value: 432989, display: "432,989" },
      { label: "2025", value: 496635, display: "496,635", emphasis: true },
    ],
    source: "Discover Dominica Authority, reported by Caribbean Journal, May 2026",
    story: "visitor-arrivals-2025",
  },
  "electricity-mix": {
    kind: "share",
    title: "Two thirds of the power is renewable",
    subtitle: "Electricity supply by source, June 2026, percent",
    parts: [
      { label: "Geothermal", value: 43, tone: "coral" },
      { label: "Hydropower", value: 25, tone: "sea" },
      { label: "Other sources", value: 32, tone: "stone" },
    ],
    source: "ThinkGeoEnergy, August 2026. Approximate; other sources by subtraction",
    story: "hot-springs-powering-islands-ambitions",
  },
  "airport-progress": {
    kind: "bars",
    title: "How far the airport has come",
    subtitle: "Share of work complete, August 2026, percent",
    max: 100,
    meter: true,
    rows: [
      { label: "Earthworks and culverts", value: 78, display: "About 78", emphasis: true },
      { label: "Runway and taxiway", value: 60, display: "Past 60", emphasis: true },
    ],
    source: "Budget address, 4 August 2026, reported by Dominica News Online",
    story: "dominica-international-airport-runway",
  },
} satisfies Record<string, BarChart | ShareChart>;

export type ChartId = keyof typeof CHARTS;
