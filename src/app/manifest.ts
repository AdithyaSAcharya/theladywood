import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";

/** Name, colours and logo for when the site is added to a phone's home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.name,
    short_name: SITE_CONFIG.name,
    description: SITE_CONFIG.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#0e1f17",
    theme_color: "#0e1f17",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon", type: "image/png", sizes: "180x180" },
    ],
  };
}
