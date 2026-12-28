// House charts. Each is defined once and used on the homepage, the data page and inside its
// article with <Chart id="..." />. Every chart carries its source and can be downloaded as CSV.
export interface BarChart {
  kind: "bars";
  title: string;
  subtitle: string;
  unit: string;
  max: number;
  // Draws the full length behind each bar, for shares of a whole.
  meter?: boolean;
  rows: {
    label: string;
    value: number;
    display: string;
    tone?: "main" | "context" | "projection";
  }[];
  source: string;
  story?: string;
}

export interface ShareChart {
  kind: "share";
  title: string;
  subtitle: string;
  unit: string;
  parts: { label: string; value: number; tone: "coral" | "sea" | "stone" }[];
  source: string;
  story?: string;
}

const BUDGET = "Budget address, 4 August 2026, as summarised by Dom767";

export const CHARTS = {
  growth: {
    kind: "bars",
    title: "The economy grew 4.5 percent in 2025",
    subtitle: "Real growth in GDP, percent",
    unit: "percent",
    max: 5,
    rows: [
      { label: "2024", value: 3.5, display: "3.5", tone: "context" },
      { label: "2025", value: 4.5, display: "4.5", tone: "main" },
      { label: "2026", value: 3.1, display: "3.1 projected", tone: "projection" },
    ],
    source: "International Monetary Fund, 2026",
    story: "dominica-in-numbers",
  },
  "capital-budget": {
    kind: "bars",
    title: "The airport takes the largest share of public investment",
    subtitle: "Capital budget 2026/27, EC$ million",
    unit: "EC$ million",
    max: 260,
    rows: [
      { label: "International airport", value: 250, display: "250.0", tone: "main" },
      { label: "Roads, water and digital", value: 70.7, display: "70.7", tone: "context" },
      { label: "Environment and rural works", value: 57.1, display: "57.1", tone: "context" },
      { label: "Power transmission", value: 51.2, display: "51.2", tone: "context" },
      { label: "Marina", value: 40, display: "40.0", tone: "context" },
      { label: "Agriculture and fisheries", value: 25.4, display: "25.4", tone: "context" },
      { label: "Housing", value: 19.8, display: "19.8", tone: "context" },
      { label: "Everything else", value: 52.7, display: "52.7", tone: "projection" },
    ],
    source: `${BUDGET}. "Everything else" is the remainder of EC$566.9 million`,
    story: "dominica-in-numbers",
  },
  "flat-tax-savings": {
    kind: "bars",
    title: "What the flat rate leaves in the pay packet",
    subtitle: "Income tax saved a year from 2027, by annual income, EC$",
    unit: "EC$ a year",
    max: 7000,
    rows: [
      { label: "EC$48,000", value: 900, display: "900", tone: "main" },
      { label: "EC$60,000", value: 2500, display: "2,500", tone: "main" },
      { label: "EC$84,000", value: 6500, display: "6,500", tone: "main" },
    ],
    source: `${BUDGET}. Personal allowance only`,
    story: "what-changes-1-january-2027",
  },
  "visitor-arrivals": {
    kind: "bars",
    title: "Nearly half a million visitors",
    subtitle: "Total visitor arrivals",
    unit: "visitors",
    max: 500000,
    rows: [
      { label: "2024", value: 432989, display: "432,989", tone: "context" },
      { label: "2025", value: 496635, display: "496,635", tone: "main" },
    ],
    source: "Discover Dominica Authority, reported by Caribbean Journal, May 2026",
    story: "visitor-arrivals-2025",
  },
  "stay-over": {
    kind: "bars",
    title: "Visitors who stay the night are up by a fifth",
    subtitle: "Stay-over arrivals",
    unit: "visitors",
    max: 105000,
    rows: [
      { label: "2024", value: 83976, display: "83,976", tone: "context" },
      { label: "2025", value: 99846, display: "99,846", tone: "main" },
    ],
    source: "Budget address, August 2026 (2024); Discover Dominica Authority, May 2026 (2025)",
    story: "visitor-arrivals-2025",
  },
  "electricity-mix": {
    kind: "share",
    title: "Two thirds of the power is renewable",
    subtitle: "Electricity supply by source, June 2026, percent",
    unit: "percent",
    parts: [
      { label: "Geothermal", value: 43, tone: "coral" },
      { label: "Hydropower", value: 25, tone: "sea" },
      { label: "Other sources", value: 32, tone: "stone" },
    ],
    source: "Budget address, August 2026, and ThinkGeoEnergy. Other sources by subtraction",
    story: "hot-springs-powering-islands-ambitions",
  },
  "airport-progress": {
    kind: "bars",
    title: "How far the airport has come",
    subtitle: "Share of work complete, August 2026, percent",
    unit: "percent",
    max: 100,
    meter: true,
    rows: [
      { label: "Earthworks and culverts", value: 78, display: "About 78", tone: "main" },
      { label: "Runway and taxiway", value: 60, display: "Past 60", tone: "main" },
    ],
    source: "Budget address, 4 August 2026, reported by Dominica News Online",
    story: "dominica-international-airport-runway",
  },
} satisfies Record<string, BarChart | ShareChart>;

export type ChartId = keyof typeof CHARTS;

export function getChart(id: string): BarChart | ShareChart | undefined {
  return (CHARTS as Record<string, BarChart | ShareChart>)[id];
}

export function chartRows(chart: BarChart | ShareChart): { label: string; value: number }[] {
  return chart.kind === "bars" ? chart.rows : chart.parts;
}
