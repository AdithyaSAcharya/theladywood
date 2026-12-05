import type { Testimonial } from "@/types/content";

// Sample quotes that show the layout only. Replace them with real feedback,
// shared with each person's permission, before the site goes live.

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "festival",
    quote:
      "They turned a sunset slot into the moment everyone talked about on the way home. Easy to work with, on time to the minute, and a crowd favourite.",
    name: "Sample: Festival programmer",
    role: "Music festival",
    event: "Festival main stage",
  },
  {
    id: "wedding",
    quote:
      "From the first call they understood the evening we wanted. The dance floor never emptied, and our families are still asking for the band's name.",
    name: "Sample: Wedding couple",
    role: "Private client",
    event: "Wedding reception",
  },
  {
    id: "corporate",
    quote:
      "Professional from enquiry to encore. They tailored the set to a mixed audience and their sound team made our job simple.",
    name: "Sample: Events manager",
    role: "Corporate events",
    event: "Annual company celebration",
  },
];
