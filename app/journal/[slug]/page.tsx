import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllArticles, getArticle, getRelatedArticles } from "@/lib/articles";
import { formatDate, formatLabel, sectorLabel, typeset } from "@/types/content";
import { getProjectByStory } from "@/lib/projects";
import { FigureStrip } from "@/components/FigureStrip";
import { ReadingProgress } from "@/components/ReadingProgress";
import { SaveButton } from "@/components/SaveButton";
import { SectionHeader } from "@/components/SectionHeader";
import { Picture } from "@/components/Picture";
import { VideoEmbed } from "@/components/VideoEmbed";
import { mdxComponents } from "@/lib/mdx-components";
import { Card } from "@/components/ArticleCards";
import { ArticleJsonLd } from "@/components/JsonLd";
import { ShareBar } from "@/components/ShareBar";
import { articleHref, absoluteArticleUrl } from "@/lib/urls";

const HERO_SIZES =
  "(min-width: 2400px) 1280px, (min-width: 1800px) 1125px, (min-width: 1064px) 1000px, calc(100vw - 32px)";

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.standfirst,
    alternates: { canonical: articleHref(article) },
    authors: [{ name: article.author }],
    openGraph: {
      title: article.title,
      description: article.standfirst,
      type: "article",
      publishedTime: article.date,
      modifiedTime: article.updated,
      authors: [article.author],
      section: formatLabel(article.format),
      tags: article.sector ? [sectorLabel(article.sector)] : undefined,
      url: articleHref(article),
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.standfirst,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = getRelatedArticles(article);
  const project = getProjectByStory(article.slug);
  const hero = article.heroImage;

  return (
    <main>
      <article>
        <ArticleJsonLd article={article} />
        <ReadingProgress targetId="story-body" />

        <header className="article-head">
          <span className="eyebrow">
            {article.sector && (
              <>
                <Link href={`/sectors/${article.sector}`}>{sectorLabel(article.sector)}</Link>
                {" "}&middot;{" "}
              </>
            )}
            {formatLabel(article.format)}
          </span>
          <h1>{typeset(article.title)}</h1>
          <p className="article-standfirst">{typeset(article.standfirst)}</p>

          <div className="article-bar">
            <div>
              <div className="article-author">{article.author}</div>
              <div className="meta">
                {article.authorRole ? `${article.authorRole} · ` : ""}
                {formatDate(article.date)}
                {article.updated ? ` · Updated ${formatDate(article.updated)}` : ""}
                {` · ${article.readTime} read`}
              </div>
            </div>
            <div className="article-tools">
              <ShareBar url={absoluteArticleUrl(article)} title={article.title} />
              <SaveButton slug={article.slug} />
            </div>
          </div>

          {article.video ? (
            <div className="article-media">
              <VideoEmbed playbackId={article.video.playbackId} title={article.video.title ?? article.title}>
                {hero && <Picture src={hero} alt={article.heroImageAlt ?? ""} sizes={HERO_SIZES} priority />}
              </VideoEmbed>
            </div>
          ) : (
            hero && (
              <div className="article-media" style={{ background: article.heroBackground }}>
                <Picture
                  className={article.heroBackground ? "is-whole" : undefined}
                  src={hero}
                  alt={article.heroImageAlt ?? ""}
                  sizes={HERO_SIZES}
                  whole={Boolean(article.heroBackground)}
                  priority
                />
              </div>
            )
          )}
          {article.imageCredit && <p className="article-credit">{article.imageCredit}</p>}

          {article.figures && article.figures.length > 1 && <FigureStrip figures={article.figures} />}
        </header>

        <div className="article-body" id="story-body">
          {article.keyPoints && (
            <aside className="in-brief" aria-label="In brief">
              <div className="box-label">In brief</div>
              <ul>
                {article.keyPoints.map((point) => (
                  <li key={point}>{typeset(point)}</li>
                ))}
              </ul>
            </aside>
          )}

          <MDXRemote source={article.content} components={mdxComponents} />

          {article.watching && (
            <aside className="article-note" aria-label="What we are watching">
              <div className="box-label">What we are watching</div>
              <ul>
                {article.watching.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {project && (
                <Link href={`/projects#${project.slug}`} className="text-link">
                  Follow it on the project tracker
                </Link>
              )}
            </aside>
          )}

          {article.sources && article.sources.length > 0 && (
            <aside className="article-note" aria-label="Sources">
              <div className="box-label">Sources</div>
              <ul>
                {article.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} rel="noopener noreferrer" target="_blank">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {article.disclosure && (
            <aside className="article-note" aria-label="Disclosure">
              <div className="box-label">Disclosure</div>
              <p>{article.disclosure}</p>
            </aside>
          )}
        </div>
      </article>

      {related.length > 0 && (
        <section className="section" style={{ marginTop: 0 }}>
          <SectionHeader
            title="Read next"
            href={article.sector ? `/sectors/${article.sector}` : "/journal"}
            more={article.sector ? `More on ${sectorLabel(article.sector).toLowerCase()}` : "All stories"}
          />
          <div className="grid">
            {related.map((r) => (
              <Card key={r.slug} article={r} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
