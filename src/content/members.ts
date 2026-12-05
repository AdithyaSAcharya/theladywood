import type { Member } from "@/types/content";
import aria from "@/assets/images/members/aria.jpg";
import kabir from "@/assets/images/members/kabir.jpg";
import tara from "@/assets/images/members/tara.jpg";
import nikhil from "@/assets/images/members/nikhil.jpg";

// Sample content: replace names, bios, photos and handles with the real line-up.

export const MEMBERS: Member[] = [
  {
    slug: "aria-fernandes",
    name: "Aria Fernandes",
    role: "Lead vocals",
    instruments: ["Vocals", "Rhythm guitar"],
    image: aria,
    imageAlt: "Portrait of Aria Fernandes, lead vocalist of The Ladywood, lit in warm red light",
    shortBio: "Writes most of the lyrics and leads the room from the first chorus.",
    bio: [
      "Aria grew up singing in a church choir and spent her teens learning every song on her father's folk and classic-rock records. She co-founded The Ladywood in 2019 and writes most of the band's lyrics.",
      "On stage she is the band's conductor — reading the crowd, stretching a chorus when the room wants more and bringing it down to a whisper when it doesn't.",
    ],
    influences: ["Florence Welch", "Joni Mitchell", "Lucky Ali"],
    joined: 2019,
    hometown: "Goa",
    socials: [{ platform: "instagram", label: "Instagram", href: "https://www.instagram.com/" }],
  },
  {
    slug: "kabir-menon",
    name: "Kabir Menon",
    role: "Lead guitar",
    instruments: ["Electric guitar", "Acoustic guitar", "Mandolin"],
    image: kabir,
    imageAlt: "Portrait of Kabir Menon, lead guitarist of The Ladywood, lit in soft green light",
    shortBio: "Builds the band's wall of guitars and most of its hooks.",
    bio: [
      "Kabir taught himself guitar from live bootlegs and still plays with the curiosity of someone who thinks the next great riff is one pedal away. He co-founded the band with Aria and arranges most of its songs.",
      "Away from the stage he produces the band's records and runs a small home studio where most of the demos begin.",
    ],
    influences: ["The Edge", "Johnny Marr", "Prasanna"],
    joined: 2019,
    hometown: "Kochi",
    socials: [
      { platform: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
      { platform: "youtube", label: "YouTube", href: "https://www.youtube.com/" },
    ],
  },
  {
    slug: "tara-dsouza",
    name: "Tara D'Souza",
    role: "Bass and vocals",
    instruments: ["Bass guitar", "Backing vocals", "Keys"],
    image: tara,
    imageAlt: "Portrait of Tara D'Souza, bassist of The Ladywood, lit in violet light",
    shortBio: "Holds down the groove and the high harmony at the same time.",
    bio: [
      "Tara came to The Ladywood from the city's jazz and funk scene, and brought the groove with her. She joined after a jam session that ran three hours past closing time.",
      "She sings the high harmony on almost every chorus and handles keys on the band's slower songs.",
    ],
    influences: ["Carol Kaye", "Esperanza Spalding", "Tal Wilkenfeld"],
    joined: 2019,
    hometown: "Mangaluru",
    socials: [{ platform: "instagram", label: "Instagram", href: "https://www.instagram.com/" }],
  },
  {
    slug: "nikhil-rao",
    name: "Nikhil Rao",
    role: "Drums",
    instruments: ["Drums", "Percussion"],
    image: nikhil,
    imageAlt: "Portrait of Nikhil Rao, drummer of The Ladywood, lit in cool blue light",
    shortBio: "The engine room — part metronome, part thunderstorm.",
    bio: [
      "Nikhil trained in Carnatic percussion before falling for rock drumming, and his playing still carries the rhythmic detail of both. He joined the band in 2020 and has not missed a show since.",
      "He also runs the band's live sound and stage plan, which is why our changeovers are famously quick.",
    ],
    influences: ["Dave Grohl", "Questlove", "Sivamani"],
    joined: 2020,
    hometown: "Bengaluru",
    socials: [{ platform: "instagram", label: "Instagram", href: "https://www.instagram.com/" }],
  },
];

export function getMember(slug: string): Member | undefined {
  return MEMBERS.find((member) => member.slug === slug);
}
