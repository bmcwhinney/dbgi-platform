import Link from "next/link";
import { articleEyebrow, formatDate, type StoryCard } from "@/types/content";
import { articleHref } from "@/lib/urls";
import { ClockIcon } from "./icons";
import { SectorIcon } from "./SectorIcon";
import { StoryArt } from "./StoryArt";

function ReadMeta({ article, date = false }: { article: StoryCard; date?: boolean }) {
  return (
    <div className="read-meta">
      <ClockIcon />
      <span>
        {date && `${formatDate(article.date, "short")} · `}
        {article.readTime} read
      </span>
    </div>
  );
}

export function LeadCard({ article }: { article: StoryCard }) {
  return (
    <article className="lead-col card-link-target">
      <StoryArt story={article} sizes="(max-width: 768px) 100vw, 45vw" priority />
      <span className="eyebrow">{articleEyebrow(article)}</span>
      <h1 className="lead-headline">
        <Link href={articleHref(article)} className="stretched-link">
          {article.title}
        </Link>
      </h1>
      <p className="lead-standfirst">{article.standfirst}</p>
      <ReadMeta article={article} />
    </article>
  );
}

export function MidCard({ article }: { article: StoryCard }) {
  return (
    <div className="mid-story-block card-link-target">
      <StoryArt story={article} sizes="(max-width: 768px) 100vw, 35vw" priority />
      <span className="eyebrow">{articleEyebrow(article)}</span>
      <h2 className="mid-headline serif-text">
        <Link href={articleHref(article)} className="stretched-link">
          {article.title}
        </Link>
      </h2>
      <p className="mid-standfirst">{article.standfirst}</p>
      <ReadMeta article={article} />
    </div>
  );
}

export function SideItem({ article }: { article: StoryCard }) {
  return (
    <Link href={articleHref(article)} className="side-item">
      <div className="side-icon-badge">
        <SectorIcon sector={article.sector} />
      </div>
      <div className="side-content-block">
        <div className="side-title">{article.title}</div>
        <div className="side-sub">{articleEyebrow(article)}</div>
      </div>
    </Link>
  );
}

export function BottomCard({ article }: { article: StoryCard }) {
  return (
    <article className="bottom-col card-link-target">
      <StoryArt story={article} sizes="(max-width: 768px) 100vw, 50vw" />
      <span className="eyebrow">{articleEyebrow(article)}</span>
      <h3 className="bottom-headline serif-text">
        <Link href={articleHref(article)} className="stretched-link">
          {article.title}
        </Link>
      </h3>
      <p className="bottom-snip">{article.standfirst}</p>
    </article>
  );
}

/** Wide opening story for the Journal and sector pages. */
export function FeatureCard({ article }: { article: StoryCard }) {
  return (
    <article className="feature-card card-link-target">
      <StoryArt story={article} sizes="(max-width: 768px) 100vw, 60vw" priority large />
      <div className="feature-copy">
        <span className="eyebrow">{articleEyebrow(article)}</span>
        <h2 className="feature-headline serif-text">
          <Link href={articleHref(article)} className="stretched-link">
            {article.title}
          </Link>
        </h2>
        <p className="mid-standfirst">{article.standfirst}</p>
        <ReadMeta article={article} date />
      </div>
    </article>
  );
}

export function ListingCard({ article }: { article: StoryCard }) {
  return (
    <Link href={articleHref(article)} className="listing-card">
      <StoryArt story={article} />
      <span className="eyebrow">{articleEyebrow(article)}</span>
      <h3 className="listing-card-headline serif-text">{article.title}</h3>
      <p className="listing-card-standfirst">{article.standfirst}</p>
      <ReadMeta article={article} date />
    </Link>
  );
}
