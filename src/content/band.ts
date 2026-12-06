import type { Milestone, Stat } from "@/types/content";

// Sample content: replace with the band's real story before launch.

export const BAND_INTRO =
  "The Ladywood is a four-piece from Bengaluru that writes big-hearted indie rock with folk roots — songs built for late nights, open fields and rooms full of people singing back.";

export const BAND_STATS: Stat[] = [
  { value: "180+", label: "Shows played", countUp: true },
  { value: "24", label: "Cities", countUp: true },
  { value: "3", label: "Releases", countUp: true },
  { value: "2019", label: "Formed" },
];

export const BAND_STORY: string[] = [
  "The Ladywood started in a rented practice room above a bakery, with two acoustic guitars, a borrowed kick drum and a notebook of half-finished songs. Aria and Kabir had been playing covers in cafés for years; what they wanted was a band that sounded like the music they grew up on — warm, loud and honest.",
  "Tara joined on bass after a jam that ran three hours past closing time, and Nikhil completed the line-up the following spring. By the end of 2019 the four of them had a forty-minute set, a name borrowed from the woods behind Aria's grandmother's house, and a first sold-out night at a 200-capacity club.",
  "Since then the band has played festivals, city venues, college fests, weddings and corporate stages across the country, released three records and built a reputation as one of the most dependable live acts on the circuit: a band that reads the room, plays every show like it's the big one, and finishes on time.",
];

export const BAND_SOUND = {
  genres: ["Indie rock", "Folk rock", "Alt-pop", "Acoustic sets"],
  text: "Layered guitars, a rhythm section that leans into the groove, and three-part harmonies on every chorus. On our own nights we play our originals at full volume; for private events we also bring a curated set of rock, pop and Bollywood reworks, arranged in our sound and paced to the evening.",
};

export const BAND_VISION =
  "We want every show to feel like the best night of somebody's year. That means writing songs worth remembering, treating every stage — a festival main stage or a garden wedding — with the same care, and building a community of people who come back, bring friends and sing louder each time.";

export const BAND_MILESTONES: Milestone[] = [
  { year: "2019", title: "First rehearsal", text: "Four friends, one small room, and the first version of “Ember”." },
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
