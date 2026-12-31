export interface TimelineEntry {
  date: string;
  text: string;
  href?: string;
}

// Upcoming dates, shown on the homepage. Remove an entry once it has passed.
export const DATES_AHEAD: TimelineEntry[] = [
  {
    date: "1 January 2027",
    text: "Flat 10 percent rate of personal income tax begins",
    href: "/journal/what-changes-1-january-2027",
  },
  {
    date: "During 2027",
    text: "Boiling Lake cable car due to launch",
    href: "/projects#boiling-lake-cable-car",
  },
  {
    date: "End of 2027",
    text: "Cabrits Marina due to be completed",
    href: "/projects#cabrits-marina",
  },
  {
    date: "First quarter of 2028",
    text: "International airport due to be completed",
    href: "/projects#international-airport",
  },
  {
    date: "1 February 2029",
    text: "Citizenship by investment closes to new applicants",
    href: "/journal/citizenship-programme-end-date",
  },
];

export const TIMELINES: Record<string, { title: string; entries: TimelineEntry[] }> = {
  citizenship: {
    title: "The road to closure",
    entries: [
      { date: "June 2026", text: "The European Commission asks five Caribbean states to end investor citizenship by 1 June 2028" },
      { date: "29 November 2026", text: "Dominica announces that a later timetable has been agreed" },
      { date: "23 December 2026", text: "The European Commission publishes the same dates, for all five countries" },
      { date: "First quarter of 2028", text: "International airport due to be completed" },
      { date: "1 February 2029", text: "New applications have stopped" },
      { date: "31 December 2029", text: "Processing of existing applications ends" },
      { date: "1 January 2030", text: "The programme is closed" },
    ],
  },
};
