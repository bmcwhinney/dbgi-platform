import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/urls";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DBGI: Dominica Business Growth & Innovation",
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "browser",
    background_color: "#FCFBFA",
    theme_color: "#FCFBFA",
    icons: [192, 512].map((px) => ({ src: `/brand/dbgi-icon-${px}.png`, sizes: `${px}x${px}`, type: "image/png" })),
  };
}
