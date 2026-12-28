import type { Metadata } from "next";
import Link from "next/link";
import { getArticle } from "@/lib/articles";
import type { ChartId } from "@/lib/charts";
import { Chart } from "@/components/Chart";
import { Contents } from "@/components/Contents";
import { FigureStrip } from "@/components/FigureStrip";

export const metadata: Metadata = {
  title: "Data",
  description:
    "Dominica's economy in charts: growth, public investment, tax, tourism, energy and the new airport. Every chart is sourced and free to download.",
  alternates: { canonical: "/data" },
};

const GROUPS: { id: string; label: string; charts: ChartId[] }[] = [
  { id: "economy", label: "Growth", charts: ["growth"] },
  { id: "public-investment", label: "Public investment", charts: ["capital-budget"] },
  { id: "tax", label: "Tax", charts: ["flat-tax-savings"] },
  { id: "tourism", label: "Tourism", charts: ["visitor-arrivals", "stay-over"] },
  { id: "energy", label: "Energy", charts: ["electricity-mix"] },
  { id: "airport", label: "The airport", charts: ["airport-progress"] },
];

export default function DataPage() {
  const numbers = getArticle("dominica-in-numbers");

  return (
    <main>
      <header className="page-head">
        <h1>Dominica&apos;s economy in charts</h1>
        <p className="page-text">
          Every chart names its source and can be downloaded and reused. For the full set of
          figures, including debt and deficits, read{" "}
          <Link href="/journal/dominica-in-numbers">Dominica in numbers</Link>.
        </p>
      </header>

      <div className="with-contents">
        <Contents items={GROUPS} />
        <div>
          {numbers?.figures && <FigureStrip figures={numbers.figures} />}
          {GROUPS.map((group) => (
            <section key={group.id} id={group.id} className="entry data-entry">
              <span className="eyebrow">{group.label}</span>
              {group.charts.map((id) => (
                <Chart key={id} id={id} link />
              ))}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
