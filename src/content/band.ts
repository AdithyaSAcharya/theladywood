import type { Stat } from "@/types/content";

// From the band's own profile (The Ladywood Profile). The figures below count
// what the members have done between them, as their profiles describe it.

export const BAND_INTRO =
  "The Ladywood is an all-female collective of elite instrumentalists, redefining the landscape of contemporary folk and fusion.";

export const BAND_STATS: Stat[] = [
  { value: "1000+", label: "Concerts between us", countUp: true },
  { value: "5", label: "Countries performed in", countUp: true },
  { value: "5+", label: "Film credits", countUp: true },
  { value: "4", label: "Genres, one stage", countUp: true },
];

export const BAND_STORY: string[] = [
  "The Ladywood is an all-female collective of elite instrumentalists redefining the landscape of contemporary folk and fusion.",
  "By weaving together the delicate breath of the flute with the complex percussive language of the tabla, and grounding it in modern rock and jazz foundations, the band creates a multilingual tapestry of sound.",
  "Each member is a master of her craft, resulting in a performance that is as technically breathtaking as it is culturally profound.",
];

export const BAND_SOUND = {
  genres: ["Filmy", "Classical", "Folk", "Rock"],
  text: "From the soul-stirring depth of classical roots to the nostalgic charm of Filmy hits, the raw earthiness of Folk to the electric pulse of modern rock.",
};

export const BAND_VISION =
  "We refuse to be boxed into a single genre. We believe music is a shared language, and our setlist is always evolving to ensure that every person in the room is moving, singing and feeling the magic along with us.";

export const BAND_ACHIEVEMENTS: string[] = [
  "Film work on KGF: Chapter 2 and Salaar",
  "Shared the stage with S. P. Balasubrahmanyam, S. Janaki, K. S. Chithra, Hamsalekha and many more",
  "Hampi Utsava, Yuva Dasara, Alva's Jamboree and Bangalore Ganeshotsava",
  "Performances in the USA, Dubai, Abu Dhabi, South Africa, Singapore and Malaysia",
  "Sa Re Ga Ma Pa, Kannada Kogile and India's Got Talent on television",
  "A place in the Golden Book of World Records",
];
