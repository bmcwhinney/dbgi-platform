import type { Article } from "@/types/content";

// The address every share link, share image, feed entry and canonical tag is built from.
// Change this one line to https://dominicabgi.site when that domain points at this site.
export const SITE_URL = "https://dbgi-platform.vercel.app";

export const SITE_NAME = "DBGI";
export const SITE_DESCRIPTION =
  "Dominica Business Growth & Innovation. Weekly business news from the nature isle.";

export function articleHref(article: Pick<Article, "slug">): string {
  return `/journal/${article.slug}`;
}

export function absoluteArticleUrl(article: Pick<Article, "slug">): string {
  return `${SITE_URL}${articleHref(article)}`;
}
