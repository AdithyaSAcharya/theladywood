import type { NavItem, SocialLink } from "@/types/content";

/**
 * Site-wide settings. Every contact detail, handle and URL here is a
 * placeholder: replace them with the band's real details before launch.
 */
export const SITE_CONFIG = {
  name: "The Ladywood",
  title: "The Ladywood · Live band and original music",
  description:
    "The Ladywood is a live band playing original indie rock and folk-tinged anthems. See upcoming shows, listen to our music, meet the band and book us for your festival, venue, wedding or private event.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://theladywood.com",
  locale: "en_IN",
  /** Show dates are stored and displayed in this time zone. */
  timeZone: "Asia/Kolkata",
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
  { label: "Music", href: "/music" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: "instagram", label: "Instagram", href: "https://www.instagram.com/theladywood" },
  { platform: "facebook", label: "Facebook", href: "https://www.facebook.com/theladywood" },
  { platform: "youtube", label: "YouTube", href: "https://www.youtube.com/@theladywood" },
  { platform: "spotify", label: "Spotify", href: "https://open.spotify.com/artist/REPLACE_ME" },
  { platform: "soundcloud", label: "SoundCloud", href: "https://soundcloud.com/theladywood" },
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
