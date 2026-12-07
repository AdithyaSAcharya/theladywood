import type { StaticImageData } from "next/image";

export type SocialPlatform = "instagram" | "facebook" | "youtube" | "spotify" | "soundcloud" | "apple-music";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Member {
  slug: string;
  name: string;
  /** What fans call them, e.g. "Priya" for "Dr. Priya Andrew". */
  shortName: string;
  role: string;
  /** What she is called on stage, shown large in the line-up, e.g. "Flutist". */
  roleTitle: string;
  instruments: string[];
  image: StaticImageData;
  imageAlt: string;
  /** Photographer to credit under the portrait, when the photo carries one. */
  photoCredit?: string;
  shortBio: string;
  bio: string[];
  /** Optional facts: the profile only shows the ones that are filled in. */
  influences?: string[];
  joined?: number;
  hometown?: string;
  socials: SocialLink[];
}

export type ShowStatus = "on-sale" | "few-left" | "sold-out" | "free-entry" | "private";
export type ShowType = "Headline" | "Festival" | "Support" | "Private event";

export interface Show {
  id: string;
  /** Local calendar date in the band's time zone, YYYY-MM-DD. */
  date: string;
  /** 24-hour local time, HH:MM. */
  startTime: string;
  doorsTime?: string;
  venue: string;
  city: string;
  address: string;
  type: ShowType;
  status: ShowStatus;
  ticketUrl?: string;
  mapUrl?: string;
  lineup?: string[];
  description: string;
}

export interface ShowSchedule {
  upcoming: Show[];
  past: Show[];
}

export type GalleryCategory = "live" | "photoshoot" | "promo";

export interface GalleryImage {
  id: string;
  src: StaticImageData;
  alt: string;
  category: GalleryCategory;
  caption: string;
}

export type EmbedSource =
  | { provider: "spotify"; kind: "album" | "track" | "artist" | "playlist"; id: string }
  | { provider: "soundcloud"; url: string }
  | { provider: "youtube"; id: string };

export interface Release {
  slug: string;
  title: string;
  type: "Single" | "EP" | "Album";
  year: number;
  cover: StaticImageData;
  coverAlt: string;
  description: string;
  tracks: string[];
  embed: EmbedSource;
  links: SocialLink[];
}

export interface Video {
  id: string;
  title: string;
  description: string;
  poster: StaticImageData;
  posterAlt: string;
  embed: Extract<EmbedSource, { provider: "youtube" }>;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  event: string;
}

export interface Milestone {
  year: string;
  title: string;
  text: string;
}

export interface Stat {
  value: string;
  label: string;
  /** Count up from zero when it scrolls into view. Leave off for years. */
  countUp?: boolean;
}
