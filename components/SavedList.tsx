"use client";

import Link from "next/link";
import type { StoryCard } from "@/types/content";
import { useSaved } from "@/lib/saved";
import { ListingCard } from "./ArticleCards";

export function SavedList({ stories }: { stories: StoryCard[] }) {
  const saved = useSaved();
  const list = saved
    .map((slug) => stories.find((s) => s.slug === slug))
    .filter((s): s is StoryCard => Boolean(s));

  if (list.length === 0) {
    return (
      <p className="listing-empty">
        Nothing saved yet. Use Save at the top of any story to keep it here.{" "}
        <Link href="/journal">Browse the Journal</Link>
      </p>
    );
  }

  return (
    <div className="listing-grid">
      {list.map((story) => (
        <ListingCard key={story.slug} article={story} />
      ))}
    </div>
  );
}
