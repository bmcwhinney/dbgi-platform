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
    <main>
      <header className="page-head">
        <h1>Saved stories</h1>
        <p className="page-text">Your reading list, kept on this device. No account needed.</p>
      </header>
      <div className="page-body">
        <SavedList stories={getAllArticles().map(toStoryCard)} />
      </div>
    </main>
  );
}
