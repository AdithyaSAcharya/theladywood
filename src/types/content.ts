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
  /** What she is called on stage, shown large in the line-up, e.g. "Flautist". */
  roleTitle: string;
  /** Her part in the band's sound, from the band profile, e.g. "The Virtuoso". */
  nickname: string;
  /** The feel she brings, e.g. "Ethereal & Melodic". */
  vibe: string;
  instruments: string[];
  image: StaticImageData;
  imageAlt: string;
  /** Photographer to credit under the portrait, when the photo carries one. */
  photoCredit?: string;
  shortBio: string;
  bio: string[];
  /** One number worth leading with, e.g. 1000+ concerts. */
  keyFact?: Stat;
  /** Her three strongest credits, shown in the homepage line-up. Short: one line each. */
  headlines: string[];
  /** The sections of her profile: film credits, artists, stages, awards and so on. */
  highlights: MemberHighlight[];
  socials: SocialLink[];
}

/** One section of a member's profile. Shown as its own tab on the member page. */
export interface MemberHighlight {
  /** Short tab label, e.g. "Film". */
  label: string;
  /** Full heading, e.g. "Film credits". */
  title: string;
  /** Sentences, shown as a list. */
  points?: string[];
  /** Names of artists, shows or stages, shown as a wall of names. */
  names?: string[];
}

export interface ShowPhoto {
  src: StaticImageData;
  /** Describes the photo for screen readers and search engines. */
  alt: string;
}

/** A show the band has played, with photos from it. */
export interface Show {
  /** Also the anchor on the shows page: /shows#slug. */
  slug: string;
  /** The event's name, e.g. "Matecia 2025". */
  event: string;
  /** What kind of booking it was, e.g. "Exhibition" or "Wedding reception". */
  kind: string;
  presenter?: string;
  venue?: string;
  city: string;
  /** First day, YYYY-MM-DD. */
  startDate: string;
  /** Last day of a multi-day event, YYYY-MM-DD. */
  endDate?: string;
  /** Only the first day is known: printed as "From 22 Feb 2025". */
  endUnknown?: boolean;
  /** Private events are left out of search-engine event listings. */
  private?: boolean;
  /** The first photo is the cover. */
  photos: ShowPhoto[];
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

export interface Stat {
  value: string;
  label: string;
  /** Count up from zero when it scrolls into view. Leave off for years. */
  countUp?: boolean;
}
