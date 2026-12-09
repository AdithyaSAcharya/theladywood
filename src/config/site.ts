import type { NavItem, SocialLink } from "@/types/content";

/**
 * Site-wide settings. Every contact detail, handle and URL here is a
 * placeholder: replace them with the band's real details before launch.
 */
export const SITE_CONFIG = {
  name: "The Ladywood",
  title: "The Ladywood · Indian Classical meets Contemporary Rock",
  /** The band's own line. */
  tagline:
    "An all-female powerhouse delivering a seamless blend of Indian Classical soul and Contemporary Rock energy.",
  description:
    "The Ladywood is an all-female powerhouse delivering a seamless blend of Indian Classical soul and Contemporary Rock energy. See some of our shows, meet the band and book us for your festival, venue, wedding or private event.",
  instagramHandle: "the_ladywood",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://theladywood.com",
  locale: "en_IN",
  homeCity: "Bengaluru",
  country: "IN",
  email: "bookings@theladywood.com",
  /**
   * The band's number with country code, e.g. "+91 98123 45678", used for the
   * phone link and every WhatsApp button. While it is empty, both stay hidden.
   */
  contactNumber: process.env.NEXT_PUBLIC_CONTACT_NUMBER?.trim() ?? "",
  whatsappMessage: "Hi The Ladywood! I'd like to ask about booking the band.",
} as const;

export const MAIN_NAV: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Band", href: "/band" },
  { label: "Shows", href: "/shows" },
  { label: "Contact", href: "/contact" },
];

// The band is on Instagram and YouTube only. Add the YouTube channel here once its link is known:
// { platform: "youtube", label: "YouTube", href: "https://www.youtube.com/@…" },
export const SOCIAL_LINKS: SocialLink[] = [
  { platform: "instagram", label: "Instagram", href: "https://www.instagram.com/the_ladywood/" },
];

const CONTACT_DIGITS = SITE_CONFIG.contactNumber.replace(/\D/g, "");

/** `tel:` link for the contact number, or null when none is set. */
export const PHONE_HREF: string | null = CONTACT_DIGITS ? `tel:+${CONTACT_DIGITS}` : null;

/** WhatsApp chat link with a prefilled message, or null when no number is set. */
export function whatsappHref(message: string = SITE_CONFIG.whatsappMessage): string | null {
  return CONTACT_DIGITS ? `https://wa.me/${CONTACT_DIGITS}?text=${encodeURIComponent(message)}` : null;
}

export function absoluteUrl(path = "/"): string {
  return new URL(path, SITE_CONFIG.url).toString();
}
