import type { Metadata } from "next";
import { getAllArticles, toStoryCard } from "@/lib/articles";
import { SavedList } from "@/components/SavedList";

export const metadata: Metadata = {
  title: "Saved stories",
  description: "Your DBGI reading list.",
  alternates: { canonical: "/saved" },
  robots: { index: false },
};

export default function SavedPage() {
  return (
    <>
      <div className="listing-header">
        <div className="listing-eyebrow">Reading list</div>
        <h1 className="listing-title serif-text">Saved stories</h1>
        <p className="listing-standfirst">
          Kept on this device, with no account needed.
        </p>
      </div>
      <SavedList stories={getAllArticles().map(toStoryCard)} />
    </>
  );
}
