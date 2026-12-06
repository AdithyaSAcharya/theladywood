import type { Milestone, Stat } from "@/types/content";

// Sample content: replace with the band's real story before launch.

export const BAND_INTRO =
  "The Ladywood is an all-female band that puts the soul of Indian Classical music and the energy of Contemporary Rock on one stage — and lets neither hold back.";

export const BAND_STATS: Stat[] = [
  { value: "180+", label: "Shows played", countUp: true },
  { value: "24", label: "Cities", countUp: true },
  { value: "3", label: "Releases", countUp: true },
  { value: "2019", label: "Formed" },
];

export const BAND_STORY: string[] = [
  "The Ladywood began with one idea: that the depth of Indian Classical music and the drive of Contemporary Rock belong on the same stage. Four women, each with her own training and her own record collection, set out to build a band where neither tradition has to give way.",
  "In the rehearsal room that became the sound: classical melody and phrasing carried by a full rock band, arrangements where a raga can open into a riff and a rhythm cycle can lock into a backbeat.",
  "Since then the band has played festivals, city venues, college fests, weddings and corporate stages across the country, released three records and built a reputation as one of the most dependable live acts on the circuit: a band that reads the room, plays every show like it's the big one, and finishes on time.",
];

export const BAND_SOUND = {
  genres: ["Indian Classical", "Contemporary Rock", "Fusion", "Live sets"],
  text: "Indian Classical soul, Contemporary Rock energy: melodies rooted in raga and classical phrasing, carried by bass, drums, keys and flute. On our own nights we play our originals at full volume; for private events we also bring a curated set, arranged in our sound and paced to the evening.",
};

export const BAND_VISION =
  "We want every show to feel like the best night of somebody's year. That means writing songs worth remembering, treating every stage — a festival main stage or a garden wedding — with the same care, and building a community of people who come back, bring friends and sing louder each time.";

export const BAND_MILESTONES: Milestone[] = [
  { year: "2019", title: "First rehearsal", text: "Four musicians, one small room, and the first version of “Ember”." },
  {
    year: "2020",
    title: "Debut single",
    text: "“Ember” is released and picked up by independent radio and editorial playlists.",
  },
  { year: "2022", title: "Lanterns EP", text: "Our first EP, recorded live to tape over one long weekend." },
  { year: "2023", title: "Festival season", text: "Main-stage slots at three national festivals and a 14-city tour." },
  { year: "2025", title: "Quiet Hours", text: "Our debut album and a sold-out album launch at home in Bengaluru." },
];

export const BAND_ACHIEVEMENTS: string[] = [
  "Debut album “Quiet Hours” streamed over 2 million times",
  "Main-stage performances at three national music festivals",
  "Headline tours across 24 cities",
  "Featured on independent radio and editorial streaming playlists",
  "Trusted live act for 60+ weddings, corporate and private events",
];
