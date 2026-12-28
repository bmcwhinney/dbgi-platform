import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "DBGI, Dominica Business Growth & Innovation, covers business and investment in Dominica: news, analysis, data and a guide for investors.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main>
      <header className="page-head">
        <h1>Business and investment, from Dominica</h1>
        <p className="page-text">
          DBGI stands for Dominica Business Growth &amp; Innovation. We report on what is changing in
          the island&apos;s economy, what it means commercially, and where the money is going.
        </p>
      </header>

      <div className="page-body">
        <div className="prose">
          <h2>Who it is for</h2>
          <p>
            People running businesses in Dominica, Dominicans overseas, and anyone abroad deciding
            whether to invest, buy or build here. Regional and international news enters the coverage
            when it affects business on the island.
          </p>

          <h2>What you will find</h2>
          <p>
            The <Link href="/journal">Journal</Link> carries news, analysis, briefings and opinion.{" "}
            <Link href="/sectors">Sectors</Link> gathers it by industry.{" "}
            <Link href="/projects">Projects</Link> tracks what is being built.{" "}
            <Link href="/data">Data</Link> puts the economy in charts that you can download.{" "}
            <Link href="/investing">Investing</Link> answers the practical questions, from setting up
            a company to buying land.
          </p>

          <h2>How we work</h2>
          <p>
            Articles list their sources, so you can check them. Figures carry a date. When a claim
            comes from one side, we say whose it is. When we have not been able to confirm something,
            we say that too, and a positive story still explains what limits it.
          </p>
          <p>
            Opinion and sponsored work are labelled. Payment does not buy favourable coverage, and any
            interest DBGI has in a subject is disclosed in the article.
          </p>
        </div>
      </div>
    </main>
  );
}
