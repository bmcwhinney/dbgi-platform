"use client";

import Link from "next/link";
import { useSaved } from "@/lib/saved";
import { BookmarkIcon } from "./icons";

export function SavedLink() {
  const count = useSaved().length;
  return (
    <Link href="/saved" className="login-text saved-link">
      <BookmarkIcon />
      Saved
      {count > 0 && <span className="saved-count">{count}</span>}
    </Link>
  );
}
