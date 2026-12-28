import Link from "next/link";
import { articleEyebrow, formatDate, type Article, type StoryCard } from "@/types/content";
import { articleHref } from "@/lib/urls";
import { StoryArt } from "./StoryArt";

function Meta({ article }: { article: StoryCard }) {
  return (
    <p className="meta">
      {formatDate(article.date, "short")} &middot; {article.readTime} read
    </p>
  );
}

/** The front page lead. */
export function LeadCard({ article }: { article: Article }) {
  return (
    <article className="lead">
      <StoryArt story={article} sizes="(max-width: 720px) 100vw, 45vw" priority large />
      <span className="eyebrow">{articleEyebrow(article)}</span>
      <h1>
        <Link href={articleHref(article)}>{article.title}</Link>
      </h1>
      <p className="lead-text">{article.standfirst}</p>
      {article.keyPoints && (
        <ul className="lead-points">
          {article.keyPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
      <Meta article={article} />
    </article>
  );
}

/** Wide opening story for the Journal and sector pages. */
export function FeatureCard({ article }: { article: StoryCard }) {
  return (
    <article className="feature">
      <StoryArt story={article} sizes="(max-width: 720px) 100vw, 60vw" priority large />
      <div>
        <span className="eyebrow">{articleEyebrow(article)}</span>
        <h2>
          <Link href={articleHref(article)}>{article.title}</Link>
        </h2>
        <p>{article.standfirst}</p>
        <Meta article={article} />
      </div>
    </article>
  );
}

/** The standard card, used in every grid. */
export function Card({
  article,
  priority = false,
  fullText = false,
}: {
  article: StoryCard;
  priority?: boolean;
  fullText?: boolean;
}) {
  return (
    <article className="card">
      <StoryArt story={article} priority={priority} />
      <span className="eyebrow">{articleEyebrow(article)}</span>
      <h3 className="card-title">
        <Link href={articleHref(article)}>{article.title}</Link>
      </h3>
      <p className={fullText ? "card-text" : "card-text clamp"}>{article.standfirst}</p>
      <Meta article={article} />
    </article>
  );
}

export function SideItem({ article }: { article: StoryCard }) {
  return (
    <Link href={articleHref(article)} className="side-item">
      <div className="side-title">{article.title}</div>
      <div className="side-sub">{articleEyebrow(article)}</div>
    </Link>
  );
}
