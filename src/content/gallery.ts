import type { GalleryCategory, GalleryImage } from "@/types/content";
import live1 from "@/assets/images/gallery/live-1.jpg";
import live2 from "@/assets/images/gallery/live-2.jpg";
import live3 from "@/assets/images/gallery/live-3.jpg";
import live4 from "@/assets/images/gallery/live-4.jpg";
import live5 from "@/assets/images/gallery/live-5.jpg";
import live6 from "@/assets/images/gallery/live-6.jpg";
import shoot1 from "@/assets/images/gallery/shoot-1.jpg";
import shoot2 from "@/assets/images/gallery/shoot-2.jpg";
import shoot3 from "@/assets/images/gallery/shoot-3.jpg";
import shoot4 from "@/assets/images/gallery/shoot-4.jpg";
import promo1 from "@/assets/images/gallery/promo-1.jpg";
import promo2 from "@/assets/images/gallery/promo-2.jpg";

// Placeholder artwork: replace with the band's photography. Keep alt text
// descriptive — it is read by screen readers and search engines.

export const GALLERY_CATEGORIES: { value: GalleryCategory; label: string }[] = [
  { value: "live", label: "Live" },
  { value: "photoshoot", label: "Photoshoots" },
  { value: "promo", label: "Promo" },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "live-1",
    src: live1,
    category: "live",
    caption: "The Foundry Hall, Bengaluru",
    alt: "The band on stage under red and violet stage lights in front of a packed crowd",
  },
  {
    id: "shoot-1",
    src: shoot1,
    category: "photoshoot",
    caption: "Quiet Hours album shoot",
    alt: "The four band members standing in a row against a soft grey studio backdrop",
  },
  {
    id: "live-2",
    src: live2,
    category: "live",
    caption: "Acoustic encore, Pune",
    alt: "Lead singer alone at the microphone under violet and blue spotlights",
  },
  {
    id: "promo-1",
    src: promo1,
    category: "promo",
    caption: "Winter tour poster",
    alt: "Tour poster artwork with a red sun rising over a dark pine forest",
  },
  {
    id: "live-3",
    src: live3,
    category: "live",
    caption: "Sunset Grounds, Goa",
    alt: "Two band members playing under teal and orange beams while the crowd raises their hands",
  },
  {
    id: "shoot-2",
    src: shoot2,
    category: "photoshoot",
    caption: "Portrait session",
    alt: "Silhouetted portrait of a band member against a warm orange backdrop",
  },
  {
    id: "live-4",
    src: live4,
    category: "live",
    caption: "Palace Grounds festival",
    alt: "Wide shot of the full band on a festival stage with crossing light beams",
  },
  {
    id: "shoot-3",
    src: shoot3,
    category: "photoshoot",
    caption: "Lanterns EP shoot",
    alt: "The band photographed together against a deep blue backdrop",
  },
  {
    id: "live-5",
    src: live5,
    category: "live",
    caption: "Album launch night",
    alt: "Singer centre stage in a single warm spotlight",
  },
  {
    id: "promo-2",
    src: promo2,
    category: "promo",
    caption: "Quiet Hours release artwork",
    alt: "Release artwork with a pale moon over a black forest on a deep green field",
  },
  {
    id: "shoot-4",
    src: shoot4,
    category: "photoshoot",
    caption: "Press photo",
    alt: "Silhouetted portrait of a band member against a green and cream backdrop",
  },
  {
    id: "live-6",
    src: live6,
    category: "live",
    caption: "Harbour Club, Kolkata",
    alt: "The band performing under purple and pink lights to a full room",
  },
];
