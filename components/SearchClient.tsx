"use client";

import { useEffect, useMemo, useState } from "react";
import { articleEyebrow } from "@/types/content";
import type { SearchableStory } from "@/lib/articles";
import { Card } from "./ArticleCards";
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
        return { story, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((r) => r.story);
  }, [stories, query]);

  const searching = query.trim().length > 0;
  const shown = searching ? results : stories.slice(0, 6);

  return (
    <>
      <header className="page-head">
        <h1>Search</h1>
        <div className="search-box">
          <SearchIcon />
          <input
            type="search"
            placeholder="Airport, tax, sea moss"
            aria-label="Search DBGI"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>
      </header>

      <p className="search-count" role="status">
        {searching
          ? `${results.length} ${results.length === 1 ? "story" : "stories"} for “${query}”`
          : "Latest stories"}
      </p>

      <div className="page-body">
        {shown.length > 0 ? (
          <div className="grid">
            {shown.map((story) => (
              <Card key={story.slug} article={story} />
            ))}
          </div>
        ) : (
          <p className="empty">Nothing matches &ldquo;{query}&rdquo;. Try a shorter word.</p>
        )}
      </div>
    </>
  );
}
