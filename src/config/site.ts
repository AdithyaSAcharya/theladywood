import type { NavItem, SocialLink } from "@/types/content";

/**
 * Site-wide settings. Only real details go here: a contact detail that is not
 * known yet stays empty, and everything that uses it stays hidden.
 */
const VERCEL_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/**
 * The band's booking email, kept in the code so it works without any hosting
 * settings. The enquiry form writes to it, and it shows on the contact page and
 * in the footer. While it is empty, the form and every email link stay hidden.
 */
const BOOKING_EMAIL = "varshaacharya.flute@gmail.com";
export const SITE_CONFIG = {
  name: "The Ladywood",
  title: "The Ladywood · High-energy filmi hits with a modern fusion twist",
  /** The band's own line. */
  tagline: "An all-female powerhouse delivering high-energy filmi hits with a modern fusion twist.",
  description:
    "The Ladywood is an all-female powerhouse delivering high-energy filmi hits with a modern fusion twist. See some of our shows, meet the band and book us for your festival, venue, wedding or private event.",
  instagramHandle: "the_ladywood",
  /** The site's public address. Set NEXT_PUBLIC_SITE_URL once the band has its own domain. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (VERCEL_URL ? `https://${VERCEL_URL}` : "https://theladywood.vercel.app"),
  locale: "en_IN",
  country: "IN",
  /** The booking email: NEXT_PUBLIC_CONTACT_EMAIL if set, otherwise BOOKING_EMAIL. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || BOOKING_EMAIL,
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
