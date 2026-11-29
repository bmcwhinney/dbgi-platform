import type { Metadata } from "next";
import { getSearchIndex } from "@/lib/articles";
import { SearchClient } from "@/components/SearchClient";

export const metadata: Metadata = {
  title: "Search",
  description: "Search DBGI's coverage of business in Dominica.",
  alternates: { canonical: "/search" },
};

export default function SearchPage() {
  return <SearchClient stories={getSearchIndex()} />;
}
