import type { Metadata } from "next";
import { getReportedArticles } from "@/lib/articles";
import { JournalListing } from "@/components/JournalListing";

export const metadata: Metadata = {
  title: "Journal",
  description: "News, analysis, briefings, profiles and opinion on business and investment in Dominica.",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  return (
    <JournalListing
      title="Journal"
      intro="News, analysis and briefings on business and investment in Dominica."
      articles={getReportedArticles()}
    />
  );
}
