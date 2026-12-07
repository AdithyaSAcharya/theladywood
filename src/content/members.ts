import type { Member } from "@/types/content";
import bhuvana from "@/assets/images/members/bhuvana.jpg";
import prarthana from "@/assets/images/members/prarthana.jpg";
import priya from "@/assets/images/members/priya.jpg";
import varsha from "@/assets/images/members/varsha.jpg";

// Names, roles, handles, bios and photos come from the band's own Instagram introductions.

export const MEMBERS: Member[] = [
  {
    slug: "prarthana",
    name: "Prarthana",
    shortName: "Prarthana",
    role: "Bass",
    roleTitle: "Bassist",
    instruments: ["Bass guitar"],
    image: prarthana,
    imageAlt: "Prarthana smiling on stage with her bass guitar under blue stage lights",
    photoCredit: "Rakshith Chinnu's Photography",
    shortBio: "From tight grooves to walking bass, the foundation of our sound.",
    bio: [
      "From tight grooves to walking bass lines, Prarthana holds down the low end of The Ladywood.",
      "With her on bass, the foundation of our sound got stronger.",
    ],
    socials: [{ platform: "instagram", label: "Instagram", href: "https://www.instagram.com/prarthanamelody/" }],
  },
  {
    slug: "priya-andrew",
    name: "Dr. Priya Andrew",
    shortName: "Priya",
    role: "Drums",
    roleTitle: "Drummer",
    instruments: ["Drums"],
    image: priya,
    imageAlt: "Dr. Priya Andrew smiling behind her drum kit, framed by cymbals",
    photoCredit: "Sachin Sacz Photography",
    shortBio: "The powerhouse behind the kit.",
    bio: ["Dr. Priya Andrew is the powerhouse behind the kit.", "Get ready for some serious rhythm."],
    socials: [{ platform: "instagram", label: "Instagram", href: "https://www.instagram.com/dr_priya_drums/" }],
  },
  {
    slug: "bhuvana",
    name: "Bhuvana",
    shortName: "Bhuvana",
    role: "Keys",
    roleTitle: "Keyboardist",
    instruments: ["Piano", "Synths"],
    image: bhuvana,
    imageAlt: "Bhuvana seated at a piano, smiling",
    shortBio: "Our “key” to success, from soulful melodies to epic synths.",
    bio: [
      "Bhuvana is our “key” to success.",
      "From soulful melodies to epic synths, she brings both ends of the keyboard to every set.",
    ],
    socials: [{ platform: "instagram", label: "Instagram", href: "https://www.instagram.com/bhuvi_piano7/" }],
  },
  {
    slug: "varsha",
    name: "Varsha",
    shortName: "Varsha",
    role: "Flute",
    roleTitle: "Flutist",
    instruments: ["Flute"],
    image: varsha,
    imageAlt: "Varsha playing a bamboo flute against a grey studio backdrop",
    shortBio: "An incredibly talented flute player, from classical grace to modern flair.",
    bio: [
      "Varsha is an incredibly talented flute player.",
      "From classical grace to modern flair, her flute carries the Indian Classical soul of The Ladywood's sound.",
    ],
    socials: [{ platform: "instagram", label: "Instagram", href: "https://www.instagram.com/varsha.b.acharya/" }],
  },
];

export function getMember(slug: string): Member | undefined {
  return MEMBERS.find((member) => member.slug === slug);
}
