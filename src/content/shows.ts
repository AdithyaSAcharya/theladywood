import type { Show } from "@/types/content";
import bengaluru1 from "@/assets/images/shows/2025-02-bengaluru-1.jpg";
import bengaluru2 from "@/assets/images/shows/2025-02-bengaluru-2.jpg";
import matecia25a from "@/assets/images/shows/2025-08-matecia-1.jpg";
import matecia25b from "@/assets/images/shows/2025-08-matecia-2.jpg";
import matecia26a from "@/assets/images/shows/2026-08-matecia-1.jpg";
import matecia26b from "@/assets/images/shows/2026-08-matecia-2.jpg";
import matecia26c from "@/assets/images/shows/2026-08-matecia-3.jpg";
import matecia26d from "@/assets/images/shows/2026-08-matecia-4.jpg";
import matecia26e from "@/assets/images/shows/2026-08-matecia-5.jpg";
import koppa1 from "@/assets/images/shows/2026-11-koppa-1.jpg";
import koppa2 from "@/assets/images/shows/2026-11-koppa-2.jpg";
import koppa3 from "@/assets/images/shows/2026-11-koppa-3.jpg";

// Some of the shows the band has played, newest first. Add a new one at the
// top: its photos go in src/assets/images/shows/, and the first is the cover.

export const SHOWS: Show[] = [
  {
    slug: "koppa-wedding-reception-2026",
    event: "Wedding reception",
    kind: "Wedding",
    city: "Koppa",
    startDate: "2026-11-29",
    private: true,
    photos: [
      {
        src: koppa3,
        alt: "Six musicians in festive silk on a red stage, holding a hand drum, drumsticks, a bass guitar, a bamboo flute, a keyboard and an electric guitar",
      },
      {
        src: koppa1,
        alt: "Six musicians in festive silk outfits making finger hearts at the reception venue at night",
      },
      {
        src: koppa2,
        alt: "Six musicians in festive silk outfits smiling together at the reception venue",
      },
    ],
  },
  {
    slug: "matecia-2026",
    event: "Matecia 2026",
    kind: "Concert",
    presenter: "Action TESA",
    venue: "Yashobhoomi",
    city: "Delhi",
    startDate: "2026-08-20",
    endDate: "2026-08-23",
    photos: [
      {
        src: matecia26d,
        alt: "The four musicians in printed blazers making finger hearts in front of the Action TESA screen",
      },
      {
        src: matecia26a,
        alt: "The four musicians on stage in front of a dark screen, one of them in a gold dress",
      },
      {
        src: matecia26b,
        alt: "The four musicians on stage flashing peace signs and a thumbs-up",
      },
      {
        src: matecia26c,
        alt: "The four musicians posing playfully on an armchair in front of a gilt-framed mirror",
      },
      {
        src: matecia26e,
        alt: "The four musicians in printed blazers, arms around each other, smiling at one another",
      },
    ],
  },
  {
    slug: "matecia-2025",
    event: "Matecia 2025",
    kind: "Exhibition",
    presenter: "Action TESA",
    venue: "Yashobhoomi",
    city: "Delhi",
    startDate: "2025-08-21",
    endDate: "2025-08-24",
    photos: [
      {
        src: matecia25b,
        alt: "The four musicians in matching red tops beside a stage screen in the exhibition hall",
      },
      {
        src: matecia25a,
        alt: "A selfie of the four musicians in black outfits and sunglasses outside the venue",
      },
    ],
  },
  {
    slug: "action-tesa-bengaluru-2025",
    event: "Action TESA exhibition",
    kind: "Exhibition",
    presenter: "Action TESA",
    city: "Bengaluru",
    startDate: "2025-02-22",
    endUnknown: true,
    photos: [
      {
        src: bengaluru1,
        alt: "The four musicians on an outdoor stage in white tops and black trousers, one holding drumsticks",
      },
      {
        src: bengaluru2,
        alt: "The four musicians in black on stage, posing with drumsticks, a bamboo flute, a bass guitar and a keyboard",
      },
    ],
  },
];
