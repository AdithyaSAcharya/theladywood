import { SITE_CONFIG, SOCIAL_LINKS, absoluteUrl } from "@/config/site";
import { utcOffset } from "@/lib/dates";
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

export function musicEventsJsonLd(shows: Show[]): JsonLd[] {
  return shows
    .filter((show) => show.status !== "private")
    .map((show) => ({
      "@context": "https://schema.org",
      "@type": "MusicEvent",
      name: `${SITE_CONFIG.name} at ${show.venue}`,
      description: show.description,
      startDate: `${show.date}T${show.startTime}:00${utcOffset(SITE_CONFIG.timeZone, show.date)}`,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: {
        "@type": "Place",
        name: show.venue,
        address: {
          "@type": "PostalAddress",
          streetAddress: show.address,
          addressLocality: show.city,
          addressCountry: SITE_CONFIG.country,
        },
      },
      performer: { "@type": "MusicGroup", name: SITE_CONFIG.name, url: SITE_CONFIG.url },
      ...(show.ticketUrl && {
        offers: {
          "@type": "Offer",
          url: show.ticketUrl,
          availability: show.status === "sold-out" ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
        },
      }),
    }));
}
