import type { Metadata } from "next";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
}

/** Title, description, canonical URL and social cards for one page. */
export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path },
    twitter: { title, description },
  };
}
