import { SITE_CONFIG, SOCIAL_LINKS, absoluteUrl } from "@/config/site";
import type { Member, Show } from "@/types/content";

type JsonLd = Record<string, unknown>;

export function musicGroupJsonLd(members: Member[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.email,
    genre: ["Indian classical fusion", "Contemporary rock"],
    foundingLocation: { "@type": "Place", name: SITE_CONFIG.homeCity },
    sameAs: SOCIAL_LINKS.map((link) => link.href),
    member: members.map((member) => ({
      "@type": "OrganizationRole",
      roleName: member.role,
      member: { "@type": "Person", name: member.name, url: absoluteUrl(`/band/${member.slug}`) },
    })),
  };
}

export function personJsonLd(member: Member): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: member.name,
    jobTitle: member.role,
    url: absoluteUrl(`/band/${member.slug}`),
    memberOf: { "@type": "MusicGroup", name: SITE_CONFIG.name, url: SITE_CONFIG.url },
    sameAs: member.socials.map((link) => link.href),
  };
}

/** Past shows as schema.org events. Private events, such as weddings, are left out. */
export function musicEventsJsonLd(shows: Show[]): JsonLd[] {
  return shows
    .filter((show) => !show.private)
    .map((show) => ({
      "@context": "https://schema.org",
      "@type": "MusicEvent",
      name: `${SITE_CONFIG.name} at ${show.event}`,
      startDate: show.startDate,
      ...(show.endDate && { endDate: show.endDate }),
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      image: show.photos.map((photo) => absoluteUrl(photo.src.src)),
      location: {
        "@type": "Place",
        name: show.venue ?? show.city,
        address: { "@type": "PostalAddress", addressLocality: show.city, addressCountry: SITE_CONFIG.country },
      },
      performer: { "@type": "MusicGroup", name: SITE_CONFIG.name, url: SITE_CONFIG.url },
      ...(show.presenter && { organizer: { "@type": "Organization", name: show.presenter } }),
    }));
}
