"use client";

import { toggleSaved, useSaved } from "@/lib/saved";
import { BookmarkIcon } from "./icons";

export function SaveButton({ slug }: { slug: string }) {
  const saved = useSaved().includes(slug);
  return (
    <button
      type="button"
      className={saved ? "save-button is-saved" : "save-button"}
      aria-pressed={saved}
      onClick={() => toggleSaved(slug)}
    >
      <BookmarkIcon />
      {saved ? "Saved" : "Save"}
    </button>
  );
}
