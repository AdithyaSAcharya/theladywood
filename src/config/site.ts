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
  phoneDisplay: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  /** International format, digits only, no "+" — used for wa.me links. */
  whatsappNumber: "919876543210",
  whatsappMessage: "Hi The Ladywood! I'd like to ask about booking the band.",
  /** Shows a notice that names, dates and quotes are sample content. Turn off before launch. */
  isSampleContent: true,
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

export function whatsappHref(message: string = SITE_CONFIG.whatsappMessage): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function absoluteUrl(path = "/"): string {
  return new URL(path, SITE_CONFIG.url).toString();
}
