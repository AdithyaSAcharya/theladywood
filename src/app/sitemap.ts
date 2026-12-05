import type { MetadataRoute } from "next";
import { MAIN_NAV, absoluteUrl } from "@/config/site";
import { MEMBERS } from "@/content/members";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    ...MAIN_NAV.map((item) => ({
      url: absoluteUrl(item.href),
      changeFrequency: item.href === "/shows" ? ("weekly" as const) : ("monthly" as const),
      priority: item.href === "/shows" || item.href === "/contact" ? 0.9 : 0.7,
    })),
    ...MEMBERS.map((member) => ({
      url: absoluteUrl(`/band/${member.slug}`),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
  return pages;
}
