import type { Member } from "@/types/content";
import bhuvaneshwari from "@/assets/images/members/bhuvana.jpg";
import prarthana from "@/assets/images/members/prarthana.jpg";
import priya from "@/assets/images/members/priya.jpg";
import varsha from "@/assets/images/members/varsha.jpg";

// Names, roles, bios and credits come from the band's own profile (The Ladywood Profile),
// in the order it introduces them, with later corrections from the members themselves
// (Prarthana's from her own profile, "Prarthana Melody"). Handles come from the band's
// Instagram; photos from Instagram and the members.

export const MEMBERS: Member[] = [
  {
    slug: "varsha",
    name: "Varsha Acharya",
    shortName: "Varsha",
    role: "Flute",
    roleTitle: "Flautist",
    nickname: "The Virtuoso",
    vibe: "Ethereal & Melodic",
    instruments: ["Flute", "Vocals"],
    image: varsha,
    imageAlt: "Varsha seated with her bamboo flute against a grey studio backdrop",
    shortBio: "A classically trained flautist and playback singer, from classical grace to modern flair.",
    bio: [
      "Varsha Acharya is a classically trained flautist whose journey with the flute began ten years ago, with dedicated training under her guru, Pt. Sameer Rao.",
      "Since then she has created captivating melodies through her flute, on film soundtracks and on some of Karnataka's biggest stages.",
    ],
    keyFact: { value: "28", label: "Hours straight, a record singing marathon in 28 languages", countUp: true },
    headlines: [
      "Sang “Toofan” for KGF: Chapter 2",
      "Played flute for Salaar, starring Prabhas",
      "In the Golden Book of World Records",
    ],
    highlights: [
      {
        label: "Film",
        title: "Film credits",
        points: [
          "Sang the famous “Toofan” song for the movie KGF: Chapter 2.",
          "Played flute for the movie Salaar, starring Prabhas.",
          "Lent her voice to films like Kabzaa, Kisi Ka Bhai Kisi Ki Jaan, Bhairathi Ranagal and many more.",
        ],
      },
      {
        label: "Legends",
        title: "Shared the stage with",
        names: [
          "Rajesh Krishnan",
          "Shamitha Malnad",
          "Anuradha Bhat",
          "Archana Udupa",
          "M. D. Pallavi",
          "B. R. Chaya",
          "Jogi Sunitha",
        ],
      },
      {
        label: "Stage",
        title: "Stage performances",
        names: [
          "Ravi Basrur Live in Concert",
          "Yuva Dasara",
          "Srirangapatna Dasara",
          "Hampi Utsava",
          "Karavali Utsava",
          "Alva's Jamboree",
        ],
        points: [
          "Performed at “Sankranthi Sambhrama”, a Malnad Sisters live concert in Dubai.",
          "Toured the USA with Shamitha Malnad's live tour across different states.",
        ],
      },
      {
        label: "Record",
        title: "World records",
        points: [
          "Entered the Golden Book of World Records by performing SPB hits continuously for 24 hours, non-stop.",
          "Breaking her first record, she played for 28 hours straight for Yashwanth M. G.'s Vande Bharatha Mataram: a singing marathon in 28 different languages from the 28 states of India.",
        ],
      },
    ],
    socials: [{ platform: "instagram", label: "Instagram", href: "https://www.instagram.com/varsha.b.acharya/" }],
  },
  {
    slug: "prarthana",
    name: "Prarthana Holla",
    shortName: "Prarthana",
    role: "Bass",
    roleTitle: "Bassist",
    nickname: "The Anchor",
    vibe: "Deep & Groovy",
    instruments: ["Bass guitar", "Vocals"],
    image: prarthana,
    imageAlt: "Prarthana smiling as she plays her five-string bass on stage",
    headlines: [
      "Performed with S. P. Balasubrahmanyam",
      "Collaborated with Arjun Janya, Gurukiran and V. Harikrishna",
      "On TV in Kannada Kogile and Udaya Singer Juniors",
    ],
    shortBio: "A singer and bass guitarist from a rich musical lineage, holding down the low end.",
    bio: [
      "A passionate singer and bass guitarist from a rich musical lineage, Prarthana was inspired and mentored by her mother, Rama Arvind.",
      "Following in the footsteps of her father, cine artist Arvind M. A. (Shankhanada Arvind), she has carved a unique path in the music industry, with a journey that blends classical traditions with contemporary styles.",
    ],
    highlights: [
      {
        label: "TV",
        title: "Television performances",
        names: ["Kannada Kogile", "Udaya Singer Juniors", "Gaana Bajaana", "Haadu Karnataka", "Ede Tumbi Haaduvenu"],
      },
      {
        label: "Training",
        title: "Mentorship and training",
        points: [
          "The devoted protégé of the legendary musician Sri Praveen Duth Stephen, under whose guidance she mastered the bass guitar.",
          "Trained in vocals under Sri Venkatesh Alkod and Smt. Veena.",
        ],
      },
      {
        label: "Legends",
        title: "Performed with",
        names: ["S. P. Balasubrahmanyam", "Rajesh Krishnan", "Tippu", "Mano", "Arjun Janya", "V. Harikrishna"],
      },
      {
        label: "Directors",
        title: "Collaborated with music directors",
        names: [
          "V. Harikrishna",
          "V. Manohar",
          "Arjun Janya",
          "Gurukiran",
          "Manikanth Kadri",
          "Sadhu Kokila",
          "Sridhar V. Sambram",
        ],
      },
      {
        label: "Stage",
        title: "Stage performances",
        names: [
          "Hampi Utsava",
          "Kittur Utsava",
          "Mysuru Yuva Dasara",
          "Karavali Utsava",
          "Bengaluru Festival",
          "Bangalore Ganeshotsava",
          "Alva's Nudisiri",
        ],
        points: [
          "Graced the Dubai Kannada Sangha, and left her mark at the Delhi Kannada Sangha and the Mumbai Karnataka Sangha.",
          "Took part in a cultural event from Karnataka in North Africa.",
        ],
      },
    ],
    socials: [{ platform: "instagram", label: "Instagram", href: "https://www.instagram.com/prarthanamelody/" }],
  },
  {
    slug: "priya-andrew",
    name: "Dr. Priya Andrew",
    shortName: "Priya",
    role: "Drums",
    roleTitle: "Lady Drummer & Percussionist",
    roleWord: "Drummer",
    nickname: "The Heartbeat",
    vibe: "Modern & Driving",
    instruments: ["Drums", "Percussion", "Rhythm pad"],
    image: priya,
    imageAlt: "Dr. Priya Andrew smiling on stage at her red drum kit, drumsticks in hand",
    shortBio: "A lady drummer and percussionist who learnt from her father, the powerhouse behind the kit.",
    bio: [
      "Dr. Priya Andrew learnt drums from her father, Phillips Andrew. Today she is an established female drummer and percussionist, and the one and only female drummer in Karnataka.",
      "Beyond the kit, she is a versatile rhythm pad player who can play any genre of music. She started her career at a very young age and has grown into an exceptional artist.",
    ],
    keyFact: { value: "1000+", label: "Concerts, across five countries", countUp: true },
    headlines: [
      "Karnataka's first female drummer",
      "Performed with Dr. Sivamani and S. P. Balasubrahmanyam",
      "On TV in Sa Re Ga Ma Pa and India's Got Talent",
    ],
    highlights: [
      {
        label: "Legends",
        title: "Performed with legends like",
        names: [
          "Dr. Sivamani",
          "Rajesh Krishnan",
          "Gurukiran",
          "Arjun Janya",
          "S. Janaki",
          "K. S. Chithra",
          "S. P. Balasubrahmanyam",
          "L. R. Eswari",
          "Srinivas",
          "Malgudi Shubha",
          "Vijay Prakash",
          "M. D. Pallavi",
          "Anuradha Bhat",
          "Ratnamala Prakash",
          "B. K. Sumitra",
          "Supriya Acharya",
        ],
      },
      {
        label: "Directors",
        title: "Worked and shared the stage with music directors",
        names: ["Hamsalekha", "Arjun Janya", "V. Harikrishna"],
      },
      {
        label: "TV",
        title: "Television performances",
        names: ["Kannada Kogile", "Sa Re Ga Ma Pa", "India's Got Talent", "Super Queen"],
      },
      {
        label: "Awards",
        title: "Awards and recognition",
        points: [
          "Awarded as Karnataka's first female drummer.",
          "Doctorate award.",
          "Padmabhushan award, and many more.",
        ],
      },
      {
        label: "Stage",
        title: "Stage performances",
        points: [
          "Over 1,000 concerts.",
          "Performed in the USA, Dubai, Abu Dhabi, South Africa, Singapore and Malaysia.",
          "Performed at Hampi Utsava and Bangalore Ganeshotsava.",
        ],
      },
    ],
    socials: [{ platform: "instagram", label: "Instagram", href: "https://www.instagram.com/dr_priya_drums/" }],
  },
  {
    slug: "bhuvaneshwari",
    name: "Bhuvaneshwari",
    shortName: "Bhuvaneshwari",
    role: "Piano",
    roleTitle: "Pianist",
    nickname: "The Architect",
    vibe: "Sophisticated & Harmonic",
    instruments: ["Piano", "Keyboards"],
    image: bhuvaneshwari,
    imageAlt: "Bhuvaneshwari on stage at her keyboard rig with a laptop",
    shortBio: "A pianist and programmer at home in film, folk, Western classical and light music.",
    bio: [
      "Bhuvaneshwari Balaram is the only female keyboardist in Karnataka skilled to play film, folk, Western classical and light music alike.",
      "From a very young age she has worked as an assistant programmer for movies and albums, and she has more than ten years of experience teaching piano.",
    ],
    keyFact: { value: "10+", label: "Years teaching piano", countUp: true },
    headlines: [
      "Performed with S. Janaki and L. R. Eswari",
      "Assistant programmer for movies and albums",
      "Toured the USA and South Africa",
    ],
    highlights: [
      {
        label: "Legends",
        title: "Performed with legendary artists like",
        names: [
          "S. Janaki",
          "L. R. Eswari",
          "Gurukiran",
          "Sadhu Kokila",
          "Rajesh Krishnan",
          "Archana Udupa",
          "Remo",
          "Jogi Sunitha",
          "Shamitha Malnad",
          "B. R. Chaya",
        ],
      },
      {
        label: "Stage",
        title: "Stage performances",
        names: ["Hampi Utsava", "Alva's Jamboree", "Bangalore Ganeshotsava"],
        points: ["Travelled to South Africa to perform.", "Toured the USA for Shamitha Malnad's live concerts."],
      },
    ],
    socials: [{ platform: "instagram", label: "Instagram", href: "https://www.instagram.com/bhuvi_piano7/" }],
  },
];

export function getMember(slug: string): Member | undefined {
  return MEMBERS.find((member) => member.slug === slug);
}
