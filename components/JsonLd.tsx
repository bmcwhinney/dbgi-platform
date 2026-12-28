import { sectorLabel, type Article } from "@/types/content";
import { SITE_NAME, SITE_URL, absoluteArticleUrl } from "@/lib/urls";

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    alternateName: "Dominica Business Growth & Innovation",
    url: SITE_URL,
    logo: `${SITE_URL}/brand/dbgi-icon-512.png`,
    description:
      "Business and investment news, data and analysis from Dominica.",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function WebsiteJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ArticleJsonLd({ article }: { article: Article }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.standfirst,
    image: [`${SITE_URL}${article.heroImage ?? `/journal/${article.slug}/opengraph-image`}`],
    datePublished: article.date,
    dateModified: article.updated ?? article.date,
    ...(article.sector && { articleSection: sectorLabel(article.sector) }),
    author: article.author.startsWith("DBGI")
      ? { "@type": "Organization", name: article.author, url: SITE_URL }
      : {
          "@type": "Person",
          name: article.author,
          ...(article.authorRole ? { jobTitle: article.authorRole } : {}),
        },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/brand/dbgi-icon-512.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteArticleUrl(article),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
