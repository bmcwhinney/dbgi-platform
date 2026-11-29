"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { SECTORS, articleEyebrow } from "@/types/content";
import type { SearchableStory } from "@/lib/articles";
import { ListingCard } from "./ArticleCards";
import { SearchIcon } from "./icons";

export function SearchClient({ stories }: { stories: SearchableStory[] }) {
  const [query, setQuery] = useState("");

  // Supports links such as /search?q=airport
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) setQuery(q);
  }, []);

  // Matches in the headline rank above matches in the summary or the body.
  const results = useMemo(() => {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length === 0) return [];

    return stories
      .map((story) => {
        const title = story.title.toLowerCase();
        const summary = `${story.standfirst} ${articleEyebrow(story)}`.toLowerCase();
        const body = story.text.toLowerCase();
        let score = 0;
        for (const word of words) {
          if (title.includes(word)) score += 4;
          else if (summary.includes(word)) score += 2;
          else if (body.includes(word)) score += 1;
          else return { story, score: 0 };
        }
        return { story, score: story.placeholder ? score - 0.5 : score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((r) => r.story);
  }, [stories, query]);

  const searching = query.trim().length > 0;
  const shown = searching ? results : stories.filter((s) => !s.placeholder).slice(0, 6);

  return (
    <>
      <div className="search-header">
        <div className="listing-eyebrow">Search</div>
        <h1 className="listing-title serif-text">Find a story</h1>
        <div className="search-input-wrap">
          <SearchIcon />
          <input
            type="search"
            className="search-input"
            placeholder="Search the Journal"
            aria-label="Search the Journal"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>
        {!searching && (
          <nav className="pill-row" aria-label="Sectors">
            {SECTORS.map((sector) => (
              <Link key={sector.slug} href={`/sectors/${sector.slug}`} className="sector-pill">
                {sector.label}
              </Link>
            ))}
          </nav>
        )}
      </div>

      <p className="search-count" role="status">
        {searching
          ? `${results.length} ${results.length === 1 ? "result" : "results"} for “${query}”`
          : "Latest stories"}
      </p>

      {shown.length > 0 ? (
        <div className="listing-grid">
          {shown.map((story) => (
            <ListingCard key={story.slug} article={story} />
          ))}
        </div>
      ) : (
        <p className="listing-empty">No stories match &ldquo;{query}&rdquo; yet.</p>
      )}
    </>
  );
}
