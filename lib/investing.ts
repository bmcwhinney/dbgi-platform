// The investing guide. Each entry answers one practical question and links to whoever sets the rule.
export const GUIDE_CHECKED = "2026-12-28";

export interface GuideEntry {
  slug: string;
  topic: string;
  question: string;
  answer: string;
  points: { label: string; value: string }[];
  source: { label: string; url: string };
  story?: { label: string; href: string };
}

const IDA = "Invest Dominica Authority";

export const GUIDE: GuideEntry[] = [
  {
    slug: "set-up",
    topic: "Setting up a company",
    question: "How do you set up a company?",
    answer:
      "Check the name, register with the Companies and Intellectual Property Office, then register for tax. The Invest Dominica Authority helps investors through each step.",
    points: [
      { label: "Company registration", value: "EC$750 (US$277)" },
      { label: "Business name only", value: "EC$90 (US$34)" },
      { label: "Tax", value: "Every business registers with the Inland Revenue Division" },
      { label: "Annual return", value: "Due by 2 April" },
    ],
    source: { label: IDA, url: "https://investdominica.com/doing-business/start-a-business/" },
  },
  {
    slug: "tax",
    topic: "Tax",
    question: "What tax will you pay?",
    answer:
      "Personal income tax becomes a single 10 percent rate on 1 January 2027, and the government says only income earned in Dominica will be taxed.",
    points: [
      { label: "Personal income tax", value: "10 percent from 2027" },
      { label: "Tax-free allowance", value: "EC$30,000 a year" },
      { label: "Capital gains", value: "Not taxed" },
      { label: "Double taxation treaty", value: "With CARICOM states" },
    ],
    source: {
      label: "Office of the Prime Minister",
      url: "https://pressroomopm.gov.dm/historic-tax-relief-income-tax-falls-to-10-percent-flat-rate/",
    },
    story: { label: "What changes on 1 January", href: "/journal/what-changes-1-january-2027" },
  },
  {
    slug: "incentives",
    topic: "Incentives",
    question: "What incentives can you apply for?",
    answer:
      "Qualifying businesses of any size, local or foreign, can apply for tax holidays and duty relief. Applications go through the Invest Dominica Authority and the Cabinet decides.",
    points: [
      { label: "Tax holiday", value: "Up to 100 percent, for up to 15 or 20 years" },
      { label: "Profits", value: "Full repatriation allowed" },
      { label: "Value added tax", value: "Exemption on capital imports before trading starts" },
      { label: "Tourism property", value: "Policy for approved projects above EC$3 million" },
    ],
    source: { label: IDA, url: "https://investdominica.com/doing-business/incentives/" },
  },
  {
    slug: "land",
    topic: "Buying land",
    question: "Can a foreigner buy land?",
    answer:
      "Yes. Smaller plots do not need a licence, but the landholding fee still applies. Larger plots need an Alien Land Holding Licence first. The Act treats citizens of its member states differently, so check your position with a lawyer.",
    points: [
      { label: "Without a licence, homes", value: "Less than 1 acre" },
      { label: "Without a licence, business", value: "Less than 3 acres" },
      { label: "Landholding fee", value: "10 percent of the value" },
      { label: "Usual deposit", value: "10 percent of the price" },
    ],
    source: { label: IDA, url: "https://investdominica.com/doing-business/purchase-of-land/" },
  },
  {
    slug: "money",
    topic: "Banking and currency",
    question: "How do you bank and move money?",
    answer:
      "Dominica uses the Eastern Caribbean dollar, which is fixed to the US dollar. A foreign-currency account needs permission from the Ministry of Finance.",
    points: [
      { label: "Exchange rate", value: "US$1 to EC$2.70, fixed" },
      { label: "Commercial banks", value: "National Bank of Dominica, Republic Bank" },
      { label: "Development bank", value: "Agricultural, Industrial and Development Bank" },
    ],
    source: { label: IDA, url: "https://investdominica.com/doing-business/banking-insurance/" },
  },
  {
    slug: "borrow",
    topic: "Small-business loans",
    question: "What can a small business borrow?",
    answer:
      "The prime minister has promised loans at 3 percent through the AID Bank from 1 January 2027. The full terms had not been published when this page was last checked.",
    points: [
      { label: "Interest", value: "3 percent, announced 21 December 2026" },
      { label: "Before repayments start", value: "Six months" },
      { label: "Size of the facility", value: "EC$19 million, in the August budget" },
      { label: "Last facility", value: "554 businesses helped" },
    ],
    source: {
      label: "WIC News, 22 December 2026",
      url: "https://wicnews.com/dominica/dominica-four-ministers-sworn-into-cabinet-pm-skerrit-urges-greater-accountability-and-efficiency",
    },
    story: { label: "What changes on 1 January", href: "/journal/what-changes-1-january-2027" },
  },
  {
    slug: "citizenship",
    topic: "Citizenship by investment",
    question: "Is citizenship by investment still open?",
    answer:
      "Yes, but it has an end date. New applications stop by 1 February 2029 and the programme closes on 1 January 2030.",
    points: [
      { label: "New applications", value: "Until 1 February 2029" },
      { label: "Last decisions", value: "31 December 2029" },
      { label: "Time in Dominica", value: "30 days within the first five years" },
    ],
    source: {
      label: "NOW Grenada, 30 November 2026",
      url: "https://nowgrenada.com/2026/11/eu-agrees-to-extend-timeline-for-ending-dominicas-cbi-programme/",
    },
    story: { label: "What the end date means", href: "/journal/citizenship-programme-end-date" },
  },
  {
    slug: "live",
    topic: "Moving or returning",
    question: "What if you want to live here?",
    answer:
      "The August budget set out a free two-year visa for remote workers, retirees and people of independent means, a one-stop service for returning Dominicans, and citizenship for people with a Dominican-born grandparent.",
    points: [
      { label: "Live in Dominica visa", value: "Two years, free, planned" },
      { label: "Grandparent route", value: "Planned from 1 January 2027" },
      { label: "Entrepreneurs", value: "Fast-track residence permit, planned" },
    ],
    source: {
      label: "Dom767 summary of the 2026/27 budget address",
      url: "https://www.dom767.com/dompedia/national-budget-2026-2027-of-dominica/",
    },
  },
];

// The standard DBGI holds an opportunity brief to, put as questions a reader can use.
export const SEVEN_QUESTIONS = [
  { question: "What is it, and who is it for?", detail: "What would be built, supplied or expanded, and who is suited to take part." },
  { question: "Who will buy?", detail: "The customer, the route to them, and the evidence that they will pay." },
  { question: "Why Dominica?", detail: "The resource, place or skill it depends on, and why that matters commercially." },
  { question: "What exists today?", detail: "Who controls the asset, and where permissions and relationships stand." },
  { question: "What will it cost, and what limits it?", detail: "Costs, supply, freight and competition, with the unknowns marked." },
  { question: "What stage is it at?", detail: "An idea, a project in development, or an owner seeking a partner." },
  { question: "Where is the evidence?", detail: "Dated sources, a named contact, and anyone with an interest declared." },
];
