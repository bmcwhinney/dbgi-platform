// "Where to start" on the homepage: three readers, three short routes in.
export const START = [
  {
    reader: "Investing from abroad",
    links: [
      { label: "The investing guide", href: "/investing" },
      { label: "What the end of the citizenship programme means", href: "/journal/citizenship-programme-end-date" },
      { label: "The projects being built", href: "/projects" },
    ],
  },
  {
    reader: "Running a business here",
    links: [
      { label: "What changes on 1 January", href: "/journal/what-changes-1-january-2027" },
      { label: "Loans for small businesses", href: "/investing#borrow" },
      { label: "The economy in charts", href: "/data" },
    ],
  },
  {
    reader: "Dominican and overseas",
    links: [
      { label: "Moving or returning home", href: "/investing#live" },
      { label: "Buying land", href: "/investing#land" },
      { label: "Dominica in numbers", href: "/journal/dominica-in-numbers" },
    ],
  },
] as const;
