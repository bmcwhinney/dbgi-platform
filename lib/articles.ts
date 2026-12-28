import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type {
  Article,
  ArticleFrontmatter,
  Figure,
  FormatSlug,
  SectorSlug,
  StoryCard,
} from "@/types/content";

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");
// Set only on a local machine, to preview unpublished drafts kept outside this repository.
const DRAFTS_DIR = process.env.DBGI_DRAFTS;

let cache: Article[] | null = null;

function loadArticles(): Article[] {
  if (cache) return cache;

  const files = [ARTICLES_DIR, DRAFTS_DIR].flatMap((dir) =>
    dir
      ? fs.readdirSync(dir).filter((f) => f.endsWith(".mdx")).map((f) => path.join(dir, f))
      : [],
  );

  const articles = files.map((file) => {
    const slug = path.basename(file, ".mdx");
    const raw = fs.readFileSync(file, "utf8");
    const { data, content } = matter(raw);
    const frontmatter = data as ArticleFrontmatter;

    return {
      ...frontmatter,
      slug,
      readTime: frontmatter.readTime ?? readingTime(content).text.replace("read", "").trim(),
      content,
    } satisfies Article;
  });

  articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  cache = articles;
  return articles;
}

export function getAllArticles(): Article[] {
  return loadArticles();
}

export function getArticlesByFormat(format: FormatSlug): Article[] {
  return getAllArticles().filter((a) => a.format === format);
}

export function getArticlesBySector(sector: SectorSlug): Article[] {
  return getAllArticles().filter((a) => a.sector === sector);
}

export function getArticle(slug: string): Article | undefined {
  return loadArticles().find((a) => a.slug === slug);
}

/**
 * Headline figures for a sector, one from each of its stories in turn. The lead story is
 * skipped when its figures already show as its artwork.
 */
export function getSectorFigures(sector: SectorSlug, limit = 4): Figure[] {
  const perStory = getArticlesBySector(sector)
    .filter((a, index) => a.figures?.length && (index > 0 || a.heroImage))
    .map((a) => a.figures ?? []);

  const picked: Figure[] = [];
  for (let i = 0; picked.length < limit && perStory.some((f) => f[i]); i++) {
    for (const figures of perStory) {
      if (figures[i] && picked.length < limit) picked.push(figures[i]);
    }
  }
  return picked;
}

export interface HomepageLayout {
  lead?: Article;
  mid?: Article;
  side: Article[];
  bottom: Article[];
}

/**
 * Featured articles are pinned to the lead/mid slots ahead of recency.
 * The bottom row is image-led: the newest remaining articles that have a hero image.
 * The side list takes the newest of whatever is left.
 */
export function getHomepageLayout(): HomepageLayout {
  const sorted = getAllArticles();

  const lead = sorted.find((a) => a.featured) ?? sorted[0];
  const afterLead = sorted.filter((a) => a.slug !== lead?.slug);

  const mid = afterLead.find((a) => a.featured) ?? afterLead[0];
  const rest = afterLead.filter((a) => a.slug !== mid?.slug);

  const bottom = rest.filter((a) => a.heroImage).slice(0, 3);

  return {
    lead,
    mid,
    side: rest.filter((a) => !bottom.includes(a)).slice(0, 4),
    bottom,
  };
}

/** Same sector, then same format, then the newest of the rest. Placeholders are never offered. */
export function getRelatedArticles(article: Article, limit = 3): Article[] {
  const all = getAllArticles().filter((a) => a.slug !== article.slug);

  const bySector = article.sector ? all.filter((a) => a.sector === article.sector) : [];
  const byFormat = all.filter((a) => a.format === article.format && !bySector.includes(a));
  const rest = all.filter((a) => !bySector.includes(a) && !byFormat.includes(a));

  return [...bySector, ...byFormat, ...rest].slice(0, limit);
}

export function toStoryCard(a: Article): StoryCard {
  return {
    slug: a.slug,
    title: a.title,
    standfirst: a.standfirst,
    format: a.format,
    sector: a.sector,
    date: a.date,
    readTime: a.readTime,
    heroImage: a.heroImage,
    heroImageAlt: a.heroImageAlt,
    video: a.video,
    figures: a.figures,
  };
}

export interface SearchableStory extends StoryCard {
  text: string;
}

export function getSearchIndex(): SearchableStory[] {
  return getAllArticles().map((a) => ({
    ...toStoryCard(a),
    text: a.content
      .replace(/<[^>]+>/g, " ")
      .replace(/\]\([^)]*\)/g, "]")
      .replace(/[#*_>![\]]/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  }));
}
