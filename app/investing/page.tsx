import type { Metadata } from "next";
import Link from "next/link";
import { formatDate } from "@/types/content";
import { getArticlesBySector } from "@/lib/articles";
import { GUIDE, GUIDE_CHECKED, SEVEN_QUESTIONS } from "@/lib/investing";
import { Card } from "@/components/ArticleCards";
import { Contents } from "@/components/Contents";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Investing in Dominica",
  description:
    "How to set up a company, what tax you pay, how to buy land, what incentives exist and what is changing, with a link to whoever sets each rule.",
  alternates: { canonical: "/investing" },
};

export default function InvestingPage() {
  const stories = getArticlesBySector("finance-and-investment").slice(0, 3);

  return (
    <main>
      <header className="page-head">
        <h1>Investing in Dominica</h1>
        <p className="page-text">
          The practical questions, answered in a few lines each, with a link to whoever sets the
          rule. Last checked {formatDate(GUIDE_CHECKED)}.
        </p>
      </header>

      <div className="with-contents">
        <Contents
          items={[
            ...GUIDE.map((entry) => ({ id: entry.slug, label: entry.topic })),
            { id: "seven-questions", label: "Seven questions to ask" },
          ]}
        />
        <div>
          {GUIDE.map((entry) => (
            <section key={entry.slug} id={entry.slug} className="entry">
              <span className="eyebrow">{entry.topic}</span>
              <h2>{entry.question}</h2>
              <p className="entry-text">{entry.answer}</p>
              <dl className="facts">
                {entry.points.map((point) => (
                  <div key={point.label}>
                    <dt>{point.label}</dt>
                    <dd>{point.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="entry-foot">
                {entry.story ? (
                  <Link href={entry.story.href} className="text-link">
                    {entry.story.label}
                  </Link>
                ) : (
                  <span />
                )}
                <p className="meta">
                  Source:{" "}
                  <a href={entry.source.url} target="_blank" rel="noopener noreferrer">
                    {entry.source.label}
                  </a>
                </p>
              </div>
            </section>
          ))}

          <section id="seven-questions" className="entry">
            <span className="eyebrow">Before you commit</span>
            <h2>Seven questions to ask of any proposition</h2>
            <p className="entry-text">
              DBGI will publish an investment opportunity only when it can answer all seven. They
              work just as well on a pitch someone sends you.
            </p>
            <ol className="questions" style={{ marginTop: 24 }}>
              {SEVEN_QUESTIONS.map((item) => (
                <li key={item.question}>
                  <b>{item.question}</b>
                  <span>{item.detail}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>

      <section className="section">
        <SectionHeader
          title="Finance and investment"
          href="/sectors/finance-and-investment"
          more="All finance stories"
        />
        <div className="grid">
          {stories.map((story) => (
            <Card key={story.slug} article={story} />
          ))}
        </div>
      </section>
    </main>
  );
}
