export const NAV = [
  { href: "/journal", label: "Journal" },
  { href: "/sectors", label: "Sectors" },
  { href: "/projects", label: "Projects" },
  { href: "/data", label: "Data" },
  { href: "/investing", label: "Investing" },
] as const;

// `label` names a single article; `series` names the collection in the Journal.
export const FORMATS = [
  { slug: "news", label: "News", series: "News" },
  { slug: "analysis", label: "Analysis", series: "Analysis" },
  { slug: "profile", label: "Profile", series: "People" },
  { slug: "briefing", label: "Briefing", series: "Briefings" },
  { slug: "opinion", label: "Opinion", series: "Opinion" },
] as const;

export type FormatSlug = (typeof FORMATS)[number]["slug"];

export const SECTORS = [
  {
    slug: "food-and-agriculture",
    label: "Food and agriculture",
    scope:
      "Crops, fisheries and the products made from them, from fine cocoa and sea moss to rum and bay oil.",
    questions:
      "Who buys, what quality is required, where processing adds value, whether production can meet demand and which policy conditions matter.",
  },
  {
    slug: "tourism-and-hospitality",
    label: "Tourism and hospitality",
    scope: "Operators, attractions and the local suppliers around them.",
    questions:
      "How operators earn revenue, what visitors spend on, which local suppliers participate and what limits growth.",
  },
  {
    slug: "energy",
    label: "Energy",
    scope: "Power generation and supply, led by geothermal.",
    questions:
      "Project status, delivery arrangements and the evidence for any effect on business costs or reliability.",
  },
  {
    slug: "infrastructure-and-connectivity",
    label: "Infrastructure and connectivity",
    scope: "Airports, transport links and the projects that change access to the island.",
    questions:
      "What is funded, being built or operating, and what changes for access, logistics and business activity.",
  },
  {
    slug: "finance-and-investment",
    label: "Finance and investment",
    scope:
      "Banks and credit unions, the public finances and the capital coming into the island, including citizenship by investment.",
    questions:
      "Who is lending and investing, on what terms, what businesses can actually access and what the public accounts show.",
  },
] as const;

export type SectorSlug = (typeof SECTORS)[number]["slug"];

export interface ArticleVideo {
  playbackId: string;
  title?: string;
}

export interface ArticleSource {
  label: string;
  url: string;
}

export interface Figure {
  value: string;
  label: string;
}

export interface ArticleFrontmatter {
  title: string;
  format: FormatSlug;
  sector?: SectorSlug;
  standfirst: string;
  author: string;
  authorRole?: string;
  authorImage?: string;
  date: string;
  updated?: string;
  readTime?: string;
  heroImage?: string;
  heroImageAlt?: string;
  /** Shows the main picture whole on this colour instead of trimming it. Use the colour of the picture's own background. */
  heroBackground?: string;
  /** A version of the main picture framed for the tall share panel (500 by 630), for pictures that lose their idea when trimmed. */
  shareImage?: string;
  imageCredit?: string;
  sources?: ArticleSource[];
  disclosure?: string;
  video?: ArticleVideo;
  featured?: boolean;
  // Headline figures. The first one also becomes the story's artwork when it has no hero image.
  figures?: Figure[];
  // Two or three sentences shown as "In brief" above the body.
  keyPoints?: string[];
  // Open questions shown as "What we are watching" below the body.
  watching?: string[];
}

export interface Article extends ArticleFrontmatter {
  slug: string;
  readTime: string;
  content: string;
}

// What a card needs. Safe to pass to client components (no article body).
export type StoryCard = Pick<
  Article,
  | "slug"
  | "title"
  | "standfirst"
  | "format"
  | "sector"
  | "date"
  | "readTime"
  | "heroImage"
  | "heroImageAlt"
  | "video"
  | "figures"
>;

/** Keeps a number with the word that belongs to it, so a headline never breaks as "1 / January". */
export function typeset(text: string): string {
  return text.replace(
    /(\d) (January|February|March|April|May|June|July|August|September|October|November|December|percent|million|billion|km|kilometres|minutes|MW)\b/g,
    "$1\u00a0$2",
  );
}

export function formatDate(value: string, month: "long" | "short" = "long"): string {
  const date = new Date(value).toLocaleDateString("en-GB", {
    year: "numeric",
    month,
    day: "numeric",
    timeZone: "UTC",
  });
  return date.replace(" ", "\u00a0"); // the day stays with its month
}

export interface ViewpointFrontmatter {
  name: string;
  role: string;
  image: string;
  relatedSlug?: string;
  href?: string;
}

export interface Viewpoint extends ViewpointFrontmatter {
  slug: string;
  quote: string;
}

export function formatLabel(slug: string): string {
  return FORMATS.find((f) => f.slug === slug)?.label ?? slug;
}

export function sectorLabel(slug: string): string {
  return SECTORS.find((s) => s.slug === slug)?.label ?? slug;
}

/** Opinion is always labelled as such; otherwise a card leads with its sector. */
export function articleEyebrow(article: Pick<Article, "format" | "sector">): string {
  if (article.format === "opinion" || !article.sector) return formatLabel(article.format);
  return sectorLabel(article.sector);
}
