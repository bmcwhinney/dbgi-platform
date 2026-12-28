"use client";

import Link from "next/link";
import type { StoryCard } from "@/types/content";
import { useSaved } from "@/lib/saved";
import { Card } from "./ArticleCards";

export function SavedList({ stories }: { stories: StoryCard[] }) {
  const saved = useSaved();
  const list = saved
    .map((slug) => stories.find((s) => s.slug === slug))
    .filter((s): s is StoryCard => Boolean(s));

  if (list.length === 0) {
    return (
      <p className="empty">
        Nothing saved yet. Press Save at the top of any story to keep it here.{" "}
        <Link href="/journal">Browse the Journal</Link>
      </p>
    );
  }

  return (
    <div className="grid">
      {list.map((story) => (
        <Card key={story.slug} article={story} />
      ))}
    </div>
  );
}
