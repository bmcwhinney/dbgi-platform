// Links shared before the current site structure.
const LEGACY_SECTIONS = "news|founders|island-life|ideation-hub";
const LEGACY_SECTORS = {
  "clean-energy": "/sectors/energy",
  agribusiness: "/sectors/food-and-agriculture",
  tourism: "/sectors/tourism-and-hospitality",
  "tech-digital": "/sectors",
  "blue-economy": "/sectors",
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: import.meta.dirname,
  },
  agentRules: false,
  async headers() {
    // Each picture's name changes when the picture does, so browsers can keep them for good
    return [
      { source: "/pictures/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
  async redirects() {
    return [
      { source: `/:section(${LEGACY_SECTIONS})`, destination: "/journal", permanent: true },
      { source: `/:section(${LEGACY_SECTIONS})/:slug`, destination: "/journal/:slug", permanent: true },
      ...Object.entries(LEGACY_SECTORS).map(([slug, destination]) => ({
        source: `/sector/${slug}`,
        destination,
        permanent: true,
      })),
      // Natural ingredients was folded into Food and agriculture.
      {
        source: "/sectors/natural-ingredients",
        destination: "/sectors/food-and-agriculture",
        permanent: true,
      },
      // Opportunities became the investing guide.
      { source: "/opportunities", destination: "/investing", permanent: true },
      // Fieldwork is parked until it launches, so these stay temporary.
      { source: "/fieldwork", destination: "/", permanent: false },
      { source: "/fieldwork/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
